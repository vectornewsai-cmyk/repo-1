# PHASE 9 — ROUND 215 — P4 LIMITS (parity harness + N2a + N11b + luật cụm drift, đợt thử 2/3)

- Đợt 215 (mở lượt cron 21:35 +07 29/11/2026 = 14:35:51Z, run 226), luồng P4 — Editing Core, đợt thứ 25 theo hướng mới (Audio Mixer tiếp).
- Boot: **#152** (`e8612c45-b147-4f22-9ee3-f426cbdfb785`, btime 14:30:32Z — xác minh độc lập qua `/proc/stat` btime 1795962632 + windows.md T4-215).
- Nguồn quyết: aggregate-214 `docs/PHASE9_ROUND214_LIMITS.md`. Tôi tự xác minh trực tiếp 15:13Z: **73.859 B, md5 `de6942e7` (đầy đủ `de6942e718f4528b7ab92fa8464c63b5`), mtime 15:04:16Z, §14.2 đủ** — khớp brief điều phối. **§14.2-214 SẠCH — lần sạch thứ 16; tổng điền sẵn GIỮ 23; parent-214 = 215; T10-215 trước 216 → sau 217; điều phối-215 = 218; parent-215 trước 218 → sau 219.**
- Verdict: **CHẤP NHẬN CÓ ĐIỀU KIỆN** — điều kiện duy nhất: bộ dữ liệu hỗn hợp long + a-chạy-lại + b/c/d-bản-gốc được T10/parent chấp nhận (xem §4/§15.1); nếu không, P3-216 chạy lại b/c/d và T10 cập nhật số. FULL PASS KHÔNG CÓ (xem §11).

## 1. Parity harness — 55/56 ×3, chỉ N2a

- Runner mới `scripts/parity215-run.mjs` + `scripts/parity215-run-test.mjs` (kế thừa bản 214, tái chạy `apps/web/src/lib/parityHarness209.ts`).
- Lần 1: 15:14:12–15:14:55Z; lần 2: 15:15:08–15:15:53Z; lần 3: **lần đầu CRASH 16:11:45–16:12:50Z do ENOSPC** — ffmpeg `yadif+hqdn3d motion truth` lỗi "No space left on device"; `/tmp` (tmpfs 512M) đầy 100% vì 6 profile Chrome của P3 (69M mỗi cái = 414M) + temp harness 79M; **chạy lại 16:15:27–16:16:00Z với `TMPDIR=scratch/tmp` THÀNH CÔNG**. (Đã dọn temp crash của chính mình `/tmp/parity209-hpsFPl` 79M + các bundle dir `parity215-run-*`; KHÔNG đụng profile của P3 vì driver-215b của P3 đang chạy.)
- **Cả ba lần: 55/56 ĐẠT; chỉ N2a-pitch-artifact-440 CHƯA ĐẠT; GHI NHẬN (không verdict): 11.**
- Reports: `parity215-report-run1.json` md5 `74dd2c52ac46d974b64e645a45d48488` (101.918 B, generatedAt 15:14:55Z); `parity215-report-run2.json` md5 `8ceb60559ca7c398fb19fd1a7cabbcd4` (101.917 B, 15:15:53Z); `parity215-report-run3.json` md5 `b4b92857e3ef9226ff61c9046ace8eb6` (101.918 B, 16:16:00Z).
- Diff verdict = 0 cả 3 lần. Số khác nhau duy nhất: 4 giá trị `ffmpeg_audio_only_decode_s` (jitter đo ffmpeg; run3: 0.166/0.594/0.521/0.516 s vs run1: 0.216/1.177/0.876/0.715 s). Exit 1 của runner là kỳ vọng khi có case CHƯA ĐẠT (N2a), không phải lỗi chạy.

## 2. N2a — lần thứ 19, y nguyên (bit-identical)

- worstErr **0,39800236722239146 st** (bar ≤0,5 — ĐẠT), worstAM **0,533859756390392** (bar ≤0,35 — RỚT), worstSB **0,16009137668798298** (bar ≤0,25 — ĐẠT); +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525.
- Số N2a giống hệt đợt 206–214 (lần 19 liên tiếp cùng một điểm rớt AM) — chẩn đoán P4-205 vẫn đứng: AM rớt là giới hạn cấu trúc của 2-delay (triệt tiêu chồng lấn tại crossfade 50/50), không sửa được bằng tham số. Quyết (A) của parent: **GIỮ N2a CHƯA** ((a4)-205/(r)-208).
- N12a-wide: **20/20** (wide-rederive-215.mjs, nguồn JSON headed của P1-206 `chrome-2026-11-28T11-49-11-642Z.json` — P1-215 chưa publish chrome-*.json mới lúc chạy; cùng file nguồn và cùng kết quả như đợt 213/214).
- J trong code nguồn: `reverseAudioWiring.ts` md5 `4ef19ee74757f9c18fbc2b0cd6172ef2` (KHÔNG ĐỔI so với 214), `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15`, công thức `min(25, max(15, 3×decode + 1))` — sàn J 15 s của P3-214 theo quyết (o2)-213 VẪN TRONG code.

## 3. Build / tsc / suite

- **tsc sạch cả hai cách gọi, lúc đầu và lúc cuối:** từ gốc `--project apps/web/tsconfig.json` 15:16:12–15:16:43Z EXIT 0 và chạy lại cuối 16:16:31–16:16:55Z EXIT 0; từ `apps/web` ~15:17:21–15:18:14Z EXIT 0 (giờ bắt đầu suy từ duration + giờ kết thúc).
- **vite build PASS cả hai lần, bundle byte-identical:** 15:16:48–15:16:59Z PASS 9,27 s và cuối ~16:17:03–16:17:11Z PASS 7,36 s → bundle **`index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`** (1.777,70 kB, gzip 526,85 kB — Y HỆT đợt 214). Giờ bắt đầu các lần build/suite cuối suy từ duration + giờ kết thúc đã xác minh.
- **Parity suite 40/40 PASS** (~15:17:03–15:17:07Z và chạy lại cuối ~16:17:18–16:17:20Z, EXIT 0 cả hai lần).
- **Suite P3-215 (đếm trực tiếp từ log `round215-p3/suite215.log`, mtime 16:19:46Z): 139/139 PASS, 17 file, 0 bad** — bằng số đợt 214 (139/139, 17 file), không có test mới 215P3.
- Quét cây repo sau build cuối: **KHÔNG file nguồn nào đổi sau 16:17:11Z** (quét `apps/ packages/ scripts/ server/ mcp-server/ cli/`, trừ node_modules/dist, 16:24Z) — cây đã yên đúng như đã kiểm.

## 4. Phân tích độc lập các pass P3-215 (dive + analyze của P3)

- Script: `longA215-dive-p4.mjs` (bản sao P3-215, chỉ đổi out path + hậu tố `-p4`) + `analyze215-p4.py` / `r2p215-p4.py` (bản sao P3-215; md5 kiểm lại trước mỗi pass đều khớp — P3 KHÔNG cập nhật script giữa đợt).
- **Đối chiếu với P3: analyze long/b/c/d/a-chạy-lại đều BYTE-IDENTICAL với `analyze215-{long,b,c,d,a}.log` của P3; clusters long/b/c/d IDENTICAL với P3** (`longA215-normal-{long,b,c,d}-clusters.json`). P3 chưa publish clusters-a/dive-a lúc P4 đóng (chỉ có `analyze215-a.log`) — T10 đối chiếu sau.
- **PASS A GỐC MẤT, ĐÃ CÓ BẢN CHẠY LẠI:** pass a gốc launch 15:39:15Z, W1a mở 15:39:20Z (5 s sau — xem §9); probe tự dừng ghi (`abortedW1=true`, chỉ 4 records, sounding 0), KHÔNG ghi JSON (kết luận 15:43:11Z; driver ghi "normal-a xong exit=0" 15:43:13Z rồi chuyển sang b — script w1safe KHÔNG chạy lại pass trong cùng lần gọi). **P3 đã mở driver-215b lúc 16:11:10 để chạy lại a/b/c/d; bản chạy lại của a XONG 16:15:45Z** (`audio-probe-215-longA-300s-gop300-720p-normal-a.json`, 6.762.540 B, mtime 16:14:46Z, 5.737 records). **Driver-215b DỪNG sau a: xác minh 16:20Z — KHÔNG còn tiến trình driver nào, KHÔNG có dòng log "normal-a xong", b/c/d chưa được chạy lại.** Bộ dữ liệu cuối của P4 = long + a-chạy-lại + b/c/d-bản-gốc (mỗi pass đo thành công một lần trên boot #152, cùng bundle B1Jbdgz2). T10/parent quyết có chấp nhận bộ hỗn hợp này hay giao P3-216 chạy lại b/c/d.
- **F-215-P3-1:** pass a gốc mất do W1 — không phải lỗi P4 (P4 không chạy gì trong 15:39–15:43Z).

| Pass | Boot | Records (pha1+pha2; cắt đuôi pha1) | inPass | kept | stale | lag | overBar | Cụm | Rebuild | Trượt | Decode đầu | loadPreClick | holdMax | RMS=0 (A)/(B) | PFR |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| long | #152 | 6.218 (4.535+1.683; cắt 0) | 4.301 | 4.210 | 58 | 91 | 125 | **32** | 9 | 0 | 6.092 s | 5,65 | 4,159 s | 0/0 | 0 |
| a (chạy lại) | #152 | 5.737 (3.453+2.284; cắt 0) | 3.295 | 3.273 | 14 | 22 | 57 | **13** | 5 | 0 | 2.493 s | 2,97 | 3,059 s | 0/0 | 0 |
| b | #152 | 5.571 (3.632+1.939; cắt 0) | 3.390 | 3.375 | 7 | 15 | 41 | **7** | 5 | 0 | 4.779 s | 5,88 | 2,238 s | 0/0 | 0 |
| c | #152 | 6.553 (4.362+2.191; cắt 0) | 4.219 | 4.212 | 3 | 7 | 111 | **9** | 5 | 0 | 3.731 s | 1,33 | 1,849 s | 0/0 | 0 |
| d | #152 | 6.883 (4.594+2.289; cắt 0) | 4.406 | 4.396 | 6 | 10 | 106 | **15** | 5 | 0 | 2.626 s | 2,19 | 2,209 s | 0/0 | 0 |

- **Tổng đợt 215 (5 pass): 32.862 records; 29/29 rebuild đủ, 0 trượt live, 0 leo thang, 0 fallback, 0 partialFail.** Tất cả decode đều partial (đầu + rebuild; cached = 0, full = 0). preloadR2Triggers: long 9, a 6 (lưu ý: 6 trigger vs 5 rebuild — 1 trigger thừa, ghi nhận không phán), b 5, c 5, d 5; preloadFallback = 0; preloadEsc = 0. playFalse = 0 mọi pass.
- Decode rebuild (s) — long: 5,161/4,714/4,209/4,885/4,131/9,796/9,982/7,495/5,388 (preload dùng 19,276/16,483/15,142/15/15,655/15/25/25/23,485); a: 7,937/8,801/3,178/4,906/1,707 (preload 15/25/25/15/15,718); b: 3,614/1,687/6,669/5,141/3,580 (preload 15,337/15/15/21,007/16,423); c: 2,797/3,529/3,568/4,388/2,294 (preload đều 15); d: 3,047/1,824/2,883/2,164/2,055 (preload đều 15).
- Tỉ lệ vọt từng pass (decode sau/trước): long max 2,37× (#5→#6: 4,131→9,796 s); a max 3,18× (#0→#1: 2,493→7,937 s); b max 3,95× (#2→#3: 1,687→6,669 s); c max 1,26×; d max 1,58×.
- RE-DECODE (cùng trang [270,300], lần 1 vs lần 2): long 6,092 (flush 5,285) vs 11,394 (flush 10,302): **+5,017 ms flush — pass DUY NHẤT lần 2 CHẬM hơn lần 1**; a 2,493 (flush 1,821) vs 1,674 (flush 1,210): −611 ms flush; b 4,779 (flush 4,174) vs 2,823 (flush 2,418): −1,756 ms; c 3,731 (flush 2,892) vs 2,174 (flush 1,743): −1,149 ms; d 2,626 (flush 2,216) vs 2,421 (flush 1,869): −347 ms.
- holdMaxSec: long 4,159 s (dài nhất đợt; kỷ lục mọi đợt vẫn 213-a 5,779 s); a 3,059; b 2,238; c 1,849; d 2,209.
- Drift THÔ med/p90/max (P4, trên in-pass): long 0,133/0,404/1,881; a 0,107/0,396/0,659; b 0,111/0,367/0,637; c 0,104/0,381/0,859; d 0,122/0,322/0,626. FROZEN med/p90/max (vượt bar): long 0,207/0,448/0,604 (120); a 0,156/0,419/0,659 (55); b 0,156/0,396/0,570 (39); c 0,419 p90 (107); d (102). MOVING med/p90/max (vượt bar): long 0,063/0,152/1,881 (11); a 0,070/0,137/0,648 (4); b 0,070/0,137/0,637 (3); c (5, max 0,711); d (4, max 0,563). **Drift lớn nhất đợt: +1,881 s ở pass long (idx 3455, ph 215,30 đang CHẠY, ctxT 84,283, peakHz 2239) — kỷ lục drift MOVING mới, vượt +1,615 s đợt 214.**
- Cụm dài nhất mỗi pass: long n=14 (idx 1112..1125, drift −0,585..−0,504, t 64113,2..64301,1); a n=13 (idx 27..39, drift −0,659..−0,578, t 20608,0..21091,8); b n=11 (idx 1774..1784, drift −0,537 phẳng, t 72996,4..73098,0); c n=70 (idx 6..75, t 16494,4..17907,7, ph 300,43/300,37, drift −0,859..−0,537 — cụm đầu pass); d n=17 (idx 402..418, drift −0,596..−0,515, t 24097,5..24371,2).
- Tải lúc decode (DECODE-END, load1@end pha 1): long 6,24–9,76 (tải cao kéo dài cả pass); a 2,97→7,85 (tăng dần trong pass); b 5,88→4,39 (giảm dần); c 1,22→0,40 (giảm); d 3,05–4,38. Decode long (4,1–10,0 s) chậm hơn b (1,7–6,7 s) trong khi tải long cao hơn — phù hợp tương quan tải~flush, nhưng 214-c (tải 3,79 mà decode 9,28 s) vẫn là phản ví dụ đứng — P4 không kết luận nhân quả.

## 5. R2/J offline — 137 rebuild (208–215), bộ dữ liệu cuối (gồm a-chạy-lại)

- Chạy `r2p215-p4.py` (bản sao P3-215, md5 khớp): **A-R2-gốc 9/137** (trượt mới: a-chạy-lại #1 decode 7,937 s vs preload-A 5,986 s — chỉ trượt A, B/C/H cũng trượt cùng rebuild này, I không); **B 4/137; C 7/137; D-sàn12 0/137 biên 0,391 s; E 9/137; F 4/137; G 4/137; H 6/137; I 3/137; J 0/137 biên 1,016 s; J15 0/137 biên 3,391 s (không đổi — ca biên vẫn là 211-c #2).**
- Vọt (toàn bộ 137 cặp kề, kiểm chứng độc lập bằng phương pháp records-based — khớp từng cặp): **max 6,61× không đổi; >2×: 11 cặp** (6,61; 3,98; **3,95 MỚI 215-b #3**; 3,42; **3,18 MỚI 215-a #1**; 3,00; 2,63; 2,54; 2,41; **2,37 MỚI 215-long #6**; 2,03); **>3×: 5; >4×: 1; >7,5×: 0** (vạch cảnh báo (o2)-213 chưa chạm).
- **J15 >15 s: 58 rebuild (was 45, +13 từ 215: long 7, a 3, b 3); 4 trường hợp phân biệt thật (đều 209-long, không đổi). J12: 75 rebuild >12 s; 7 phân biệt thật.**
- **J15 live 215: 29/29 rebuild pha 1 được bao phủ; biên hẹp nhất 5,204 s** (long #6: decode 9,796 s vs preload 15 s; 214 là 6,372 s). 0 trường hợp phân biệt thật trong 215 (decode-sau lớn nhất 9,982 s < 15 s). J15: long sàn 2 hệ số 7; a sàn 2 hệ số 3; b sàn 2 hệ số 3; c sàn 5 hệ số 0; d sàn 5 hệ số 0.

## 6. Luật cụm drift — ĐỢT THỬ 2/3 (214–216), ngưỡng ≤15 cụm/pass = ĐẠT

- **Luật cũ (≥1 cụm = CHƯA — giữ làm dự phòng): CHƯA — 0/5** (long 32, a 13, b 7, c 9, d 15; tổng 76).
- **Ngưỡng thử ≤15 cụm/pass = ĐẠT (quyết (j3)-214, đợt thử 2/3): long 32 RỚT, a 13 ĐẠT, b 7 ĐẠT, c 9 ĐẠT, d 15 ĐẠT (đúng ngưỡng) → 4/5 ĐẠT.** Đợt thử 1/3 (214) cho 1/5; đường cơ sở 213 là 3/5. **4/5 là kết quả thử tốt nhất từ trước** — nhưng lưu ý: pass a ở đây là bản chạy lại (bản gốc mất), và d = 15 đúng ngưỡng (sát biên).
- Bối cảnh nhiều đợt (số cụm/pass): 208: long 35; 211: long 35; 212: long 10, a 15, b 11, d 7; 213: long 20, a 10, b 11, c 10, d 35; 214: long 30, a 13, b 16, c 17, d 27; 215: long 32, a 13, b 7, c 9, d 15.
- Nhận xét: ngưỡng ≤15 đang phân biệt đúng hướng (212: 4/4, 213: 3/5, 214: 1/5, 215: 4/5) — long là pass duy nhất rớt cả 4 đợt thử/cơ sở gần nhất (20/30/32 cụm); b/c/d đều ≤15 đợt này. **Đợt thử TIẾP TỤC 3/3 (đợt 216) theo (j3)-214, xem lại sau đó.**

## 7. N11b — KHÔNG có điểm mới; phân phối GIỮ n=9

- Cổng loadPreClick < 1,2: long 5,65 KHÔNG đủ (long cũng không tính điểm theo quy ước); a 2,97 KHÔNG đủ; b 5,88 KHÔNG đủ; c 1,33 KHÔNG đủ (sát nút nhất, hơn cổng 0,13); d 2,19 KHÔNG đủ.
- N11b từng pass (thuoc1 click→loaded / thuoc2 decode / lag / dư): long 8.677,5 / 6.092 / 393,8 / ~2.192 ms (không tính); a 4.070,7 / 2.493 / 349,8 / ~1.228 ms; b 6.464,5 / 4.779 / 215,9 / ~1.470 ms; c 4.689,3 / 3.731 / 292,2 / ~666 ms; d 3.085,8 / 2.626 / 119,2 / ~341 ms.
- Phân phối N11b **GIỮ n=9: 1.296 / 2.193 / 2.473 / 2.475 / 2.592 / 2.610 / 4.621 / 6.734 / 8.874 (đơn vị GIÂY — nhãn "ms" sai từ đợt 212 đã đính chính); ĐẠT (≤5 s) 7/9; median 2,592; mean 3,763** (mean 3,430 của P3 đợt 214 đã đính chính là SAI).
- Kết luận (o1)-209 ĐỨNG: tải không bảo đảm decode nhanh — bằng chứng 215: d decode 1,8–3,0 s ở load1@end 3–4,4 NHANH HƠN c decode 2,3–4,4 s ở load 0,4–1,2; long chậm nhất ở tải cao nhất; phản ví dụ 214-c vẫn đứng.

## 8. Im lặng / PFR — ngưỡng RMS=0 nêu rõ (theo quyết (j3)-213)

- **Ngưỡng P4 dùng (ghi rõ, không còn ngưỡng ngầm):**
  - **(A) — thước CHÍNH: bất kỳ mẫu nào có rms==0** sau tiếng đầu (sau khi tiếng đã bắt đầu; đã cắt đuôi pha 1 theo cùng cách của analyze215.py — cả 5 pass đều cắt 0 mẫu).
  - **(B) — thước cũ P3-213 giữ để đối chiếu: chuỗi ≥3 mẫu rms==0 liên tiếp** (theo thứ tự record, không theo thời gian wall).
- **Kết quả đợt 215: (A) = 0, (B) = 0 mọi pass** (long/a/b/c/d).
- **PFR: 0 rec mọi pass → cộng dồn 0 rec / 84 lần load** (0/79 sau đợt 214 + 5 lần load đợt 215). Smoke không tính (quy ước đứng).

## 9. W1 — 0 vi phạm của P4 (khai báo 1 lần chạy chỉ-đọc trùng cửa)

- Cửa T4-215 (theo windows.md): **W1a 15:39:22–15:43:12Z** (attempt1, 3m50s); **W1b 15:45:53–15:49:28Z** (attempt2, 3m35s); **W1c 15:57:14–16:00:39Z** (attempt3, 3m25s). T4 đã dùng hết ngân sách 3/3; không còn cửa nào sau W1c. P4 kiểm marker tươi (cả hai đường `repo-1/W1-ACTIVE` + `hidden_files/round215-t4/W1-ACTIVE`) trước MỌI lần chạy nặng.
- Timeline chạy nặng của P4 so với cửa: harness 1 (15:14:12–15:14:55), harness 2 (15:15:08–15:15:53), tsc gốc (15:16:12–15:16:43), vite (15:16:48–15:16:59), suite (~15:17:03–15:17:07), tsc apps/web (~15:17:21–15:18:14), dive/analyze long (15:32:36–15:32:43) — đều TRƯỚC W1a (mở 15:39:22). Dive/analyze b (15:53:08–15:53:25) — SAU W1b đóng (15:49:28). Dive/analyze c (16:05:08), d (16:09:11), r2p (16:09:42) — SAU W1c đóng (16:00:39). Harness 3 lần 1 (16:11:45–16:12:50, crash ENOSPC), harness 3 lần 2 (16:15:27–16:16:00), tsc cuối (16:16:31–16:16:55), vite cuối (~16:17:03–16:17:11), suite cuối (~16:17:18–16:17:20), dive/analyze a-chạy-lại (16:18:25), r2p cuối (16:22) — đều SAU W1c, ngân sách T4 đã hết.
- **Khai báo 1 lần chạy trùng cửa (chỉ đọc, không ghi):** lệnh `find ~/workspace -name '*215*normal-a*'` chạy ~15:47:10–15:48:30, trùng W1b (15:45:53–15:49:28) — quét tên file toàn cây workspace, chỉ đọc, KHÔNG ghi file nào; P4 kill ngay khi phát hiện (~15:48:30). Các lần poll chờ (ls/stat) chỉ đọc, không ghi. **T4 quét mtime khi LIMITS T4-215 publish sẽ xác minh độc lập 0 file P4 bị sửa trong cửa.**
- **F-215-P3-1** (pass a gốc mất do W1) ghi ở §4 — không phải lỗi P4.

## 10. Reboot giữa đợt — KHÔNG CÓ

- Boot vẫn **#152** khi kiểm 16:17Z và 16:24Z (btime 1795962632, boot_id `e8612c45-...`, uptime -s 14:30:32Z). Cơ chế bước nhảy đồng hồ (o2)-214 KHÔNG tái diễn. Tất cả 5 pass chạy trên cùng một boot #152.

## 11. FULL PASS — KHÔNG CÓ (chuỗi GIỮ 0)

- Theo định nghĩa 5 chân đợt 195 (chuẩn theo (b)-212): chân P4 parity 55/56 ✗ (N2a); chân harness T8, chân yên #83, chân O8, chân live-check — **T4/T7/T8/T9-215 LIMITS CHƯA publish lúc P4 đóng (16:24Z)** — T10 điền sau.
- **FULL PASS KHÔNG CÓ — chuỗi GIỮ 0.** (Đã chắc chắn dù T8/T9 có xanh hết: chân parity đã ✗.)

## 12. Đối chiếu các luồng khác (đọc LIMITS đã publish ngày 29/11/2026)

- **P1-215:** solo render tiếp 15/15 render + dry-run 19/19; gap voicefx 2,73 dB KHÔNG ĐỔI; nợ đuôi 8/24 PSOLA ĐÃ CHẨN ĐOÁN SÂU BẰNG 4 THÍ NGHIỆM — KHÔNG có cách sửa an toàn (single-stage lock 238/243, split06 lock 52/243, split085 lock 174/243 — so với ship chỉ 6/243); KHÔNG sửa code ship, KHÔNG đổi split, KHÔNG kẹp depth; nợ GIỮ sang 216. Verdict: CHẤP NHẬN. Đóng ~15:36Z.
- **P2-215:** parity preview↔render bằng media thật ĐẠT mọi media, đo HAI lần độc lập: stereo |Δ| ≤ 0,049/0,045 dB; mono ≤ 0,067/0,068 dB; video thật ≤ 0,149/0,066 dB (0,149 dB lần 1 KHÔNG tái hiện — nhiễu đo 1 cửa sổ); transient mono vọt tối đa +1,84 dB (1 bin), khóa xong ~250–400 ms; MỚI: khóa mono KHÔNG phụ thuộc pan (pan −0,5 khóa đúng 0,6530/0,2705). Kênh câm pan ±1 ≤ −92 dBFS. Sweep liên tục 0 dropout cả hai lần. Verdict: CHẤP NHẬN. Đóng ~15:30Z.
- **T01-215:** đề xuất XÁC NHẬN boot #151; boot #152 ĐỦ ĐIỀU KIỆN XÁC NHẬN theo tiền lệ #150; GAP §142 (đợt 214) ĐÃ VIẾT THẬT. Đóng ~15:21Z.
- **T2-215:** (m) FINAL #151 = 0 (robust STRONG, envelope trần kết luận, KHÔNG cần hiệu chuẩn tươi); n 71/81 → 71/82 ĐIỀU KIỆN; (m) #56 attempt 57: +0, tổng GIỮ 222 ĐIỀU KIỆN; mù #58: 0 REAL (156 jump witness đều là quote); EPERM #134: sóng TẮT. Đóng ~16:0xZ.
- **T5-215:** fold HÒA GIẢI ĐỨNG YÊN — repair #146 mang 106 (đếm lại từ apt log), ledger sau fold mang 173 (đếm trực tiếp lại từ đầu); cả hai số đều đúng, khác đối tượng đo. REPLAY #151 ĐÃ CHẠY THẬT (boot replay thứ tư liên tiếp sau #147/#149/#150): reseed 12:28:24Z (btime+59s), cài 12:28:54–12:32:25Z (~3m31s).
- **P3/T4/T7/T8/T9-215:** LIMITS CHƯA publish lúc P4 đóng (16:24Z) — T10 đối chiếu. P3 đã publish dữ liệu thô: suite215.log (139/139, §3), analyze215-{long,b,c,d,a}.log, clusters long/b/c/d — P4 đối chiếu KHỚP HỆT (§4).

## 13. File đã đổi (cho paths file)

- `scripts/parity215-run.mjs` (mới)
- `scripts/parity215-run-test.mjs` (mới)
- `docs/PHASE9_ROUND215_P4_LIMITS.md` (mới — tài liệu này)
- `docs/PHASE9_ROUND215_P4_LIMITS.md.done` (mới — viết SAU KHI LIMITS đóng băng)
- KHÔNG stage dist (`apps/web/dist/**`); KHÔNG stage JSON report (nằm trong hidden_files, không phải file repo).

## 14. Evidence / log

- `~/workspace/goals/capcut-clone-video-editor/hidden_files/round215-p4/`:
  - `parity215-report-run1.json` (md5 `74dd2c52ac46d974b64e645a45d48488`), `parity215-report-run2.json` (md5 `8ceb60559ca7c398fb19fd1a7cabbcd4`), `parity215-report-run3.json` (md5 `b4b92857e3ef9226ff61c9046ace8eb6`), `parity209-report.json` (bản JSON gốc do harness ghi, lần 3)
  - `scratch/`: `tsc215-fromroot.log`, `tsc215-appsweb.log`, `tsc215-final-fromroot.log`, `vite215.log`, `vite215-final.log`, `parity215-test.log`, `parity215-test-final.log`, `parity215-run1-stdout.log`, `parity215-run2-stdout.log`, `parity215-run3-stdout.log`, `wide-rederive-215.mjs/.log`, `longA215-dive-p4.mjs`, `analyze215-p4.py`, `r2p215-p4.py`, `r2p215-p4-full.log`, `analyze215-normal-{long,a,b,c,d}-p4.log`, `longA215-normal-{long,a,b,c,d}-clusters-p4.json`, `longA215-dive-{long,a,b,c,d}-p4.log`, `limits-draft.md`
- Dữ liệu P3-215: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round215-p3/audio-probe-215-longA-300s-gop300-720p-normal-{long,a,b,c,d}.json` + `probe-215-longA-normal-*.log` + `driver-215.log` + `driver-215b.log` + `analyze215-{long,b,c,d,a}.log` + `longA215-normal-{long,b,c,d}-clusters.json` + `suite215.log` + `run-suite215.sh`.
- W1: windows.md T4-215 + LIMITS T4-215 (chưa publish lúc P4 đóng — T10 đối chiếu quét mtime).

## 15. HOLD / đề xuất cho parent (T10 tổng hợp)

1. **Bộ dữ liệu hỗn hợp (§4):** long + a-chạy-lại + b/c/d-bản-gốc. Driver-215b dừng sau a (không chạy lại b/c/d — xác minh 16:20Z). **T10/parent quyết: chấp nhận bộ hỗn hợp này, hay giao P3-216 chạy lại b/c/d.** Nếu chạy lại, drift thử 2/3 (4/5) và r2p (137 rebuild) cần tính lại trên bộ mới.
2. **Luật cụm drift (§6):** đợt thử 2/3 cho **4/5 ĐẠT** — tốt nhất từ trước (214: 1/5; 213: 3/5). **TIẾP TỤC đợt thử 3/3 (đợt 216)** theo (j3)-214; xem lại sau đợt 216. Long vẫn rớt (32); d = 15 đúng ngưỡng.
3. **J15 (§5):** 0/137, biên 3,391 s không đổi; J15 live 215: 29/29 rebuild bao phủ, biên hẹp nhất 5,204 s. Sàn J 15 s VẪN ĐỨNG.
4. **N11b (§7):** 0 điểm mới (c 1,33 sát cổng nhất); phân phối GIỮ n=9.
5. **Drift MOVING kỷ lục (§4):** +1,881 s ở pass long (idx 3455) — vượt kỷ lục 214 (+1,615 s). Ghi nhận, không phán thêm.
6. **FULL PASS (§11):** KHÔNG CÓ — chuỗi GIỮ 0.
7. **W1 (§9):** P4 0 vi phạm; vụ find-scan chỉ-đọc trùng W1b đã khai báo, chờ quét mtime T4 xác minh.

## Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN — điều kiện duy nhất là T10/parent chấp nhận bộ dữ liệu hỗn hợp long + a-chạy-lại + b/c/d-bản-gốc (§4/§15.1). Harness 55/56 ×3 (chỉ N2a, lần 19); drift thử 2/3: 4/5 ĐẠT; N11b GIỮ n=9; J15 0/137; FULL PASS KHÔNG CÓ.
