# PHASE 9 — ROUND 214 — P4 LIMITS (parity harness + N2a + N11b + luật cụm drift, đợt thử 1/3)

- Đợt 214 (mở lượt cron 18:35 +07 29/11/2026 = 11:35:51Z, run 225), luồng P4 — Editing Core, đợt thứ 24 theo hướng mới.
- Boot: **#150** (`73d18d5a-5c7c-4352-81da-7b7c6dcfaa17`, btime 10:33:17Z) cho đầu đợt; **REBOOT giữa đợt 12:27:25Z → boot #151** (`24427582-62ec-4be4-8cdb-7c208897f4f9`, btime 12:27:25Z, epoch 1795955245) — xem §10. Harness lần 1–2 + tsc/vite/suite đầu chạy trên #150, KHÔNG bị reboot cắt ngang (xem §10); harness lần 3 + tsc/vite/suite cuối chạy trên #151.
- Nguồn quyết: aggregate-213 `docs/PHASE9_ROUND213_LIMITS.md`. Tôi tự xác minh trực tiếp 11:43:38Z: **59.278 B, md5 `c938be81` (đầy đủ `c938be8135f3eacb07d30637ecbfaa06`), mtime 11:21:16Z, §14.2 đủ 24 bullet (a)–(r)** — khớp brief điều phối. **§14.2-213 SẠCH — lần sạch thứ 15; tổng điền sẵn GIỮ 23; parent-213 = 211.**
- Verdict đề xuất: **CHẤP NHẬN CÓ ĐIỀU KIỆN** (điều kiện: luật cụm drift đợt thử 1/3 chỉ 1/5 ĐẠT theo ngưỡng thử — xem §6; FULL PASS KHÔNG CÓ — xem §11; P3-214 LIMITS bị cắt cụt ở §10 — xem §12; reboot giữa đợt — xem §10).

## 1. Parity harness — 55/56 ×3, chỉ N2a

- Runner mới `scripts/parity214-run.mjs` + `scripts/parity214-run-test.mjs` (kế thừa bản 213, tái chạy `apps/web/src/lib/parityHarness209.ts`).
- Lần 1: 11:38:46–11:39:28Z (boot #150); lần 2: 11:39:32–11:40:36Z (boot #150); lần 3 (cây cuối, sau mọi sửa của P2/P3): 12:52:53–12:53:47Z (boot #151). **Cả ba: 55/56 ĐẠT; chỉ N2a-pitch-artifact-440 CHƯA ĐẠT; GHI NHẬN (không verdict): 11.**
- Reports: `parity214-report-run1.json` md5 `a35f3c28481020ab2891dbce4fe45476`, `parity214-report-run2.json` md5 `8e1b5045748dcde31a790ce5fb4d9c15`, `parity214-report-run3.json` md5 `d4112187c95d81d9e3adeb32824bd428` (đều 101.918 B).
- Diff verdict = 0 giữa 3 lần. Diff timing (ffmpeg decode) = 0 giữa 3 lần (khác đợt 213 có 4 case timing lệch nhau). Exit code 1 của runner là kỳ vọng khi có case CHƯA ĐẠT (N2a), không phải lỗi chạy.
- Reboot KHÔNG ảnh hưởng harness: lần 1–2 xong trước reboot 12:27:25Z gần 47 phút; report còn nguyên trên đĩa, md5 kiểm lại sau reboot 12:47Z KHÔNG ĐỔI (xem §10) — KHÔNG chạy lại.

## 2. N2a — lần thứ 18, y nguyên (bit-identical ×3)

- worstErr **0,39800236722239146 st** (bar ≤0,5 — ĐẠT), worstAM **0,533859756390392** (bar ≤0,35 — RỚT), worstSB **0,16009137668798298** (bar ≤0,25 — ĐẠT); +12 domFreq 889 Hz err +0,176 st AM 0,453; −12 domFreq 215 Hz err −0,398 st AM 0,525.
- Số N2a giống hệt đợt 206–213 (lần 18 liên tiếp cùng một điểm rớt AM) — chẩn đoán P4-205 vẫn đứng: AM rớt là giới hạn cấu trúc của 2-delay (triệt tiêu chồng lấn tại crossfade 50/50), không sửa được bằng tham số. Quyết (A) của parent: **GIỮ N2a CHƯA** ((a4)-205/(r)-208).
- N12a-wide: **20/20** (wide-rederive-214.mjs, nguồn JSON headed của P1-206 — P1-214 chưa publish chrome-*.json mới lúc chạy; cùng file nguồn và cùng kết quả như đợt 213).
- J trong code nguồn: `reverseAudioWiring.ts` md5 `4ef19ee74757f9c18fbc2b0cd6172ef2`, `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15`, công thức `min(25, max(15, 3×decode + 1))` — sàn J 15 s của P3-214 theo quyết (o2)-213 ĐÃ CÓ trong code.

## 3. Build / tsc / suite (số cuối, cây đã yên từ 12:46:54Z)

- **tsc sạch cả hai cách gọi, lúc đầu và lúc cuối:** từ gốc `--project apps/web/tsconfig.json` 11:40:51–11:42:10Z EXIT 0 (boot #150) và chạy lại cuối 12:54:58–12:55:34Z EXIT 0 (boot #151); từ `apps/web` 11:43:38–11:44:10Z EXIT 0. Đợt này KHÔNG có lỗi tsc giữa chừng (khác đợt 213 — code P2/P3 đã yên khi tôi chạy).
- **vite build PASS cả hai lần, bundle byte-identical:** 11:42:13–11:42:35Z PASS 19,70 s → bundle **`index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41`** (1.777,70 kB, gzip 526,85 kB); build cuối 12:55:35–12:55:47Z PASS 10,74 s → tái tạo B1Jbdgz2 byte-identical (md5 khớp). File duy nhất đổi sau build 11:42Z là `apps/web/vite.m4.config.mjs` (12:46:54Z, config riêng của harness T8 — không ảnh hưởng build mặc định).
- **Parity suite 40/40 PASS** (11:42:39–11:42:46Z và chạy lại lúc cuối 12:55:57–12:56:00Z, EXIT 0 cả hai lần).
- Suite P3-214 (đối chiếu, đếm trực tiếp từ log `round214-p3/suite214/`): **139/139 PASS, 17 file, 0 ✗** (213 là 134/134, 16 file — +5 test mới 214P3, 0 hồi quy; P3 chạy lại toàn bộ trong một lần sau reboot, 12:52:11Z theo P3 LIMITS §1.2).

## 4. Phân tích độc lập 5 pass P3-214 (dive + analyze của P3 chạy lại)

- Script: `longA214-dive-p4.mjs` (bản sao mới nhất của P3-214 — có lọc chỉ pha 1 `ph2==1`, cùng luật cụm chuẩn §6 đợt 212) + bản sao mới nhất của `analyze214.py`/`r2p214.py` của P3 (copy lại 11:59Z — P3 cập nhật sau pass long; bản copy đầu của tôi từ script 213 đã LỖI THỜI và đã thay bằng bản mới nhất của P3 trước khi chạy — xem ghi chú cuối §4).
- Log: `probe214-n11-normal-{long,a,b,c,d}.log` (đối chiếu — tôi KHÔNG tự chạy probe, chỉ đối chiếu log của P3); dive: `analyze214-normal-{long,a,b,c,d}-p4.log`; clusters JSON: `longA214-normal-{long,a,b,c,d}-clusters-p4.json`.
- **Đối chiếu dive với P3: KHỚP HỆT cả 5 pass** (số cụm + nOverBar + kept/stale/lag: long 30/232, kept 6206/stale 9/lag 19; a 13/151, 3850/7/11; b 16/166, 4347/5/8; c 17/151, 2867/10/27; d 27/165, 2419/42/78 — P3 `longA214-normal-{s}-clusters.json` = P4 `longA214-normal-{s}-clusters-p4.json` từng số; mảng clusters byte-identical cả 5 pass).
- **Đối chiếu analyze với P3: KHỚP HỆT cả 5 pass** (file `analyze214-{long,a,b,c,d}.log` của P3 byte-identical với `analyze214-normal-{s}-p4.log` của tôi từng file).

| Pass | Boot | Records (pha1+pha2; cắt đuôi pha1) | inPass | kept | stale | lag | overBar | Cụm | Rebuild | Trượt | Decode đầu | loadPreClick | holdMax | RMS=0 (A)/(B) | PFR |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| long | #150 | 8.382 (6.413+1.876; cắt 93) | 6.225 | 6.206 | 9 | 19 | 232 | **30** | 8 | 0 | 2.727 s | 1,99 | 2,290 s | 0/0 | 0 |
| a | #150 | 6.063 (3.978+2.085; cắt 0) | 3.861 | 3.850 | 7 | 11 | 151 | **13** | 5 | 0 | 2.473 s | 0,64 | 2,371 s | 0/0 | 0 |
| b | #150† | 6.844 (4.474+2.370; cắt 0) | 4.355 | 4.347 | 5 | 8 | 166 | **16** | 5 | 0 | 2.475 s | 0,43 | 2,418 s‡ | 0/0 | 0 |
| c | #151 | 4.727 (3.098+1.629; cắt 0) | 2.894 | 2.867 | 10 | 27 | 151 | **17** | 6 | 0 | 4.621 s | 0,78 | 3,030 s | 0/0 | 0 |
| d | #151 | 3.960 (2.684+1.276; cắt 0) | 2.497 | 2.419 | 42 | 78 | 165 | **27** | 6 | 0 | 4.480 s | 1,89 | 4,110 s | 1/0 | 0 |

- † Pass b: boot xem §10 (mâu thuẫn 28 s do bước nhảy đồng hồ lúc reboot — dữ liệu đầy đủ, exit 0, dùng được; boot ghi "#150" theo P3, kèm caveat).
- ‡ holdMax pass b: probe KET LUAN toàn pass (pha 1+2) = 2,418 s; analyze countersEnd pha 1 = 1,971 s (hold dài nhất rơi vào pha 2 re-decode). Các pass khác analyze = probe (long 2,290; a 2,371; c 3,030; d 4,110 s).
- **Tổng đợt 214: 30/30 rebuild đủ, 0 trượt, 0 leo thang, 0 fallback, 0 partialFail.** Tất cả decode đều partial (đầu + rebuild; cached = 0, full = 0). preloadR2: long 8, a/b/c/d 5/5/6/6; preloadFB = 0; preloadEsc = 0. playFalse = 0 mọi pass trừ d = 1 (xem §8).
- Decode rebuild (s) — long: 1,784/4,698/4,262/2,265/3,595/2,331/3,213/2,342 (preload dùng 15×7 + 15,094×1); a: 2,331/2,093/3,920/2,837/2,928 (preload 15×5); b: 3,423/1,666/1,895/2,102/1,250 (preload 15×5); c: 7,308/9,280/3,524/8,491/8,421/5,102 (preload 15 / 22,924 / 25 / 15 / 25 / 25); d: 8,628/6,088/10,812/11,219/12,301/6,070 (preload 15 / 25 / 19,264 / 25 / 25 / 25).
- Tỉ lệ vọt từng pass: long max 2,63× (#1→#2: 1,784→4,698 s); a max 1,87×; b max 1,38×; c max 2,41× (#3→#4: 3,524→8,491 s); d max 1,93×. Vọt max đợt 214 = 2,63× — thấp nhất kể từ đợt 210 (213: 6,61×; 212: 3,98×).
- holdMaxSec: d 4,110 s là dài nhất đợt (213-a: 5,779 s vẫn là dài nhất mọi đợt).
- Drift THÔ med/p90/max (P4, trên in-pass): long 0,096/0,367/0,615; a 0,107/0,381/0,859; b 0,137/0,367/0,926; c 0,156/0,430/0,685; d 0,215/0,470/1,615. FROZEN med/p90/max (vượt bar): long 0,144/0,437/0,596 (230); a 0,137/0,448/0,859 (148); b 0,174/0,430/0,926 (161); c 0,274/0,496/0,685 (148); d 0,252/0,489/1,015 (158). MOVING med/p90/max (vượt bar): long 0,059/0,133/0,615 (2); a 0,078/0,148/0,696 (3); b 0,104/0,189/0,663 (5); c 0,081/0,163/0,678 (3); d 0,078/0,230/1,615 (12). **Drift lớn nhất đợt: +1,615 s ở pass d (idx 1991, ph 249,67 đang CHẠY, ctxT 58,082, peakHz 646) — lần đầu drift >1 s trong tập MOVING.**
- Cụm dài nhất: a cụm 1 (n=61, idx 7..67, drift −0,859..−0,537 — đầu pass); b cụm 1 (n=54, idx 0..53, drift −0,926..−0,526 — đầu pass); long cụm lớn nhất n=20 (idx 301..320, ph 290,6); c n=19; d n=15.
- Tải lúc decode (DECODE-END, load1@end pha 1): long 0,51–4,47 (pha 2 lên 6,75); a 0,42–5,08 (pha 2 lên 6,98); b 0,22–0,43 (pha 2 lên 3,8); c 0,71–5,93 (pha 2 lên 7,39); d 2,46–10,89 (pha 2 lên 11,11). Pass d chạy trong tải cao kéo dài cả pass; pass b chạy trong tải thấp cả pass — nhưng decode d (6,1–12,3 s) chậm gấp ~3–5× decode b (1,3–3,4 s). **Ủng hộ tương quan tải~flush mà P3-214 §9.2 báo lần đầu (r=+0,408, n=81) — nhưng mâu thuẫn 213-c (tải 7–10 mà flush trung vị ~1,6 s) vẫn đứng, nên P4 không kết luận nhân quả từ phía mình; nguyên nhân gốc vẫn chưa xác định.**
- Ghi chú quy trình (bài học script): bản sao analyze/r2p/dive đầu tiên của tôi (chuyển từ script 213 bằng sed) đã LỖI THỜI so với script mới nhất của P3-214 (pha 1/2, RMS=0 hai ngưỡng, J15, cắt đuôi pha 1) — tôi đã thay bằng bản sao mới nhất của P3-214 TRƯỚC KHI chạy mọi phân tích (analyze214-p4.py = analyze214.py của P3; r2p214-p4.py = r2p214.py của P3; longA214-dive-p4.mjs = longA214-dive-214.mjs của P3 chỉ đổi đường out + hậu tố -p4). Ngoài ra bản r2p chuyển bằng sed còn THIẾU glob đợt 213 (sed đổi 213→214 làm mất dòng glob 213) — đã sửa lại trước khi chạy (thêm dòng glob 213); nếu không sửa, tổng rebuild sẽ thiếu 23 ca đợt 213 (85 thay vì 108). Cả hai lỗi đều đã sửa xong trước khi chạy, không ảnh hưởng số liệu trong LIMITS này.

## 5. R2/J offline (108 rebuild, 208–214) — J15 sàn 15 s sống lần đầu

- Chạy `r2p214-p4.py` (bản sao mới nhất của P3-214, đối chiếu độc lập): **khớp hệt bảng P3 LIMITS §3 từng số.**

| Ứng viên | Trượt /108 | Biên nhỏ nhất khi đủ |
|---|---|---|
| A — R2 gốc (2×+1, sàn 5 s) | 6/108 | 0,302 s |
| B — 2×max3+1 | 3/108 | 0,453 s |
| C — 2×med3+1 | 5/108 | 0,703 s |
| D — sàn 12 | 0/108 | 0,391 s |
| E — sàn 75% max | 6/108 | 0,302 s |
| F — 2×max5+1 | 3/108 | 0,453 s |
| G — B+sàn 75% | 3/108 | 0,453 s |
| H — 2,5×+1 | 4/108 | 0,762 s |
| I — 3×+1 (không sàn) | **2/108** | 0,226 s |
| J — max(12, 3×+1) | **0/108** | **1,016 s** |
| **J15 — max(15, 3×+1)** | **0/108** | **3,391 s** |

- A trượt thêm 1 ca so với 5/78 đợt 213: 214-c #4 (preload-A 8,048 s < decode 8,491 s) — ca trượt A thứ 6 toàn chuỗi (208 #1; 211-c #2; 212-long #4; 213-a #2; 213-long #6; 214-c #4). I KHÔNG trượt thêm (2/108 không đổi). J 0/108, biên 1,016 s không đổi. **J15 0/108, biên nhỏ nhất 3,391 s — gấp ~3,3× biên của J (1,016 s); ca xấu nhất là 211-c #2 (decode 11,609 s vs preload 15 s → biên 3,391 s), không đổi sau đợt 214** (đính chính P3-214 §3 ghi "ca xấu nhất vẫn là một ca đợt 213" — SAI: ca cho biên 3,391 s là của đợt 211, kiểm chứng trực tiếp từ chuỗi decode; biên nhỏ nhất thì vẫn 3,391 s, không đổi).
- Tỉ lệ vọt decode sau/trước trên 108 cặp kề: **max = 6,61× (213-a #2: 1,013 s → 6,691 s) — KHÔNG ĐỔI**; >2×: 8 cặp (was 6); >3×: 3 cặp (không đổi); >4×: 1 cặp (không đổi); **>7,5×: 0 cặp — vạch cảnh báo (o2)-213 CHƯA chạm.** 8 cặp >2×: 6,61× (213-a #2), 3,98× (212-long #4), 3,42× (213-long #6), 3,00× (211-c #2), 2,63× (214-long #2 — MỚI), 2,54× (208 #1), 2,41× (214-c #4 — MỚI), 2,03× (209-long #1). Lưu ý: script r2p chỉ in 6 cặp đầu (top-6); 2 cặp 2,41× và 2,03× tôi tính lại độc lập từ cùng chuỗi decode (xem `r2p214-p4-full.log` + kiểm chứng riêng) — khớp tổng 8 cặp.
- Hệ số 3× của J15 live đợt 214: **10 rebuild có J15 > 15 s** (long #3: 4,698→15,094 s; c #2–#3/#5–#6: 7,308→22,924 s, 9,280→25,000 s, 8,491→25,000 s, 8,421→25,000 s; d #2–#6: 8,628→25,000 s, 6,088→19,264 s, 10,812→25,000 s, 11,219→25,000 s, 12,301→25,000 s) — tất cả đều đủ. **0 trường hợp phân biệt thật trong đợt 214** (decode sau > 15 s: 0; decode sau lớn nhất 12,301 s). Gộp 208–214: 45 rebuild có J15 > 15 s; 4 trường hợp phân biệt thật — tất cả từ 209-long (decode sau 17,804 / 15,879 / 15,164 / 15,659 s), J15 (trần 25 s) đều phủ được. Lịch sử J12: 58 rebuild có J > 12 s; 7 trường hợp phân biệt thật.
- **J15 live 30/30 rebuild pha 1 đợt 214 được bao phủ (preload ≥ decode mọi trường hợp). Biên hẹp nhất live: 6,372 s** (pass d rebuild #1: decode 8,628 s vs preload 15 s); tiếp theo c #4 (8,491 s vs 15 s → 6,509 s), d #3 (10,812 s vs 19,264 s → 8,452 s).

## 6. Luật cụm drift — ĐỢT THỬ 1/3 (214–216), ngưỡng ≤15 cụm/pass = ĐẠT

- **Luật cũ (≥1 cụm = CHƯA — giữ làm dự phòng): CHƯA cả 5 pass** (long 30, a 13, b 16, c 17, d 27 cụm; tổng 103 cụm; 213: 86 cụm trên 5 pass).
- **Ngưỡng thử ≤15 cụm/pass = ĐẠT (quyết (j3)-213, đợt thử 1/3): 1/5 pass ĐẠT — chỉ pass a (13 cụm).** b 16 (rớt sát nút, +1), c 17, long 30, d 27 rớt. **Tệ hơn đường cơ sở đợt 213 (3/5 ĐẠT theo ngưỡng thử: a 10, b 11, c 10)** — đợt thử 1/3 không cho thấy cải thiện; ghi đúng như đo, không tô hồng.
- **Đính chính số học đợt 213 của chính P4 (theo (j3)-213):** theo ngưỡng ≤15, đợt 213 cho **3/5 pass ĐẠT** (a 10, b 11, c 10 ĐẠT; long 20 và d 35 RỚT) — khẳng định "4/5 (chỉ d rớt)" của P4-213 là **SAI** (long có 20 cụm > 15). P4-214 đã đếm lại từng pass đợt 214 bằng script (không đếm tay): long 30, a 13, b 16, c 17, d 27 — tổng 103 cụm (kiểm lại bằng python trên clusters JSON: 30+13+16+17+27 = 103 ✓).
- Bối cảnh nhiều đợt (số cụm/pass): 208: long 35; 211: long 35; 212: long 10, a 15, b 11, d 7 (c thiếu dữ liệu); 213: long 20, a 10, b 11, c 10, d 35; 214: long 30, a 13, b 16, c 17, d 27. Phân phối rộng (7–35), không có ranh giới sạch; ngưỡng 15 cắt ngay giữa phân phối (b 16, c 17 rớt sát nút).
- Nhận xét (đồng ý với P3-214 §8): số cụm tăng theo độ chậm/jank của pass (a nhanh nhất → 13 cụm; d chậm nhất, sample interval max 1.784 ms, n>100 ms: 275 → 27 cụm). Drift cụm đi cùng chế độ chậm của pass, không phải lỗi riêng của R2/J (0 trượt ở mọi pass). Ngưỡng thử còn 2 đợt (215–216) rồi xem lại.

## 7. N11b — 3 ĐIỂM MỚI; phân phối n=9; đính chính nhãn đơn vị

- loadPreClick cả 5 pass: long 1,99; a 0,64; b 0,43; c 0,78; d 1,89. **3 điểm mới đủ cổng loadPreClick < 1,2: a 2.473 ms, b 2.475 ms, c 4.621 ms** (long/d không tính).
- Phân phối N11b **n = 9: 1.296 / 2.193 / 2.473 / 2.475 / 2.592 / 2.610 / 4.621 / 6.734 / 8.874 (đơn vị: GIÂY); ĐẠT (≤5 s) 7/9; median 2,592; mean 3,763.** Trước đợt 214: n=6, median 2,601, mean 4,050, ĐẠT 4/6.
- **ĐÍNH CHÍNH NHÃN ĐƠN VỊ (lỗi đứng từ đợt 212):** các đợt trước (kể cả P4-213 §7 và P3-214 §5) ghi phân phối dạng "1.296 / 2.193 / … ms" — nhãn "ms" là SAI: các giá trị này là GIÂY (ví dụ 1,296 giây = 1.296 mili-giây; decode cửa sổ đầu đo bằng mili-giây là 1.296/2.193/… mili-giây). Từ đợt này P4 ghi phân phối bằng GIÂY cho rõ, kèm giá trị ms trong ngoặc khi cần đối chiếu: n=9 = 1.296 ms / 2.193 ms / 2.473 ms / 2.475 ms / 2.592 ms / 2.610 ms / 4.621 ms / 6.734 ms / 8.874 ms; median 2.592 ms; mean 3.763 ms; ĐẠT (≤5.000 ms) 7/9. Số điểm, thứ tự và verdict ĐẠT/KHÔNG ĐẠT không đổi — chỉ sửa nhãn đơn vị.
- Chi tiết 3 điểm mới (thuộc tính N11b đầy đủ): a — decode 2.473 ms (thuộc 1 click→loaded 3.287 ms; phần dư fetch+setup ~716 ms); b — 2.475 ms (3.092 ms; ~487 ms); c — 4.621 ms (6.293 ms; ~1.485 ms). Điểm c (4.621 ms) là điểm ĐẠT chậm nhất từ trước tới nay (trước đó 2.610 ms); pass c chạy trong tải kéo dài (load1 3–7 suốt pass).
- Kết luận (o1)-209 ĐỨNG YÊN VÀ MẠNH HƠN: tải ~1 KHÔNG bảo đảm decode nhanh — bằng chứng đợt 214: decode chậm nhất (12,301 ms, pass d rebuild #5) ở tải cao nhất (load1@end 9,69); decode nhanh nhất đợt (1,250 ms, pass b rebuild #5) ở tải thấp nhất (load1@end 0,33); nhưng pass c decode 9,280 ms ở load1@end 3,79 trong khi pass a decode 2,093 ms ở load1@end 4,54 — cùng dải tải, chênh ~4×. Tải không phân tách sạch.
- Suýt có điểm: không — cả 3 điểm đều trip sạch (không có pass nào trip được rồi vọt tải trước click như 213-a).

## 8. Im lặng / PFR — ngưỡng RMS=0 nêu rõ (theo quyết (j3)-213)

- **Ngưỡng P4-214 dùng (ghi rõ, không còn ngưỡng ngầm — theo (j3)-213):**
  - **(A) — thước CHÍNH: bất kỳ mẫu nào có rms==0** sau tiếng đầu (sau khi tiếng đã bắt đầu; đã cắt đuôi pha 1 theo cùng cách của analyze214.py — chỉ pass long có cắt 93 mẫu).
  - **(B) — thước cũ P3-213 giữ để đối chiếu: chuỗi ≥3 mẫu rms==0 liên tiếp** (theo thứ tự record, không theo thời gian wall).
- **Kết quả đợt 214: (A) = 1 mẫu duy nhất (pass d, idx 1648); (B) = 0 mọi pass.** Long/a/b/c: (A) = 0, (B) = 0.
- Mẫu duy nhất pass d (idx 1648, t=87.057 ms wall, ctxT 48,402, ph đóng băng 260,400): **chính là record của sự kiện rebuild #3** (decode 10,812 ms, preload dùng 19,264 s → ĐỦ, không trượt, không leo thang). Mẫu trước (idx 1647, t=86.470, rms 0,3172) và mẫu sau (idx 1649, t=87.070, rms 0,2488) đều có tiếng. Khoảng wall giữa 2 mẫu kề là 587 ms (thời gian decode đang chạy — ctxT chỉ tiến 0,241 s trong lúc hold đóng băng); trong cửa sổ ctxT±3 s quanh rebuild này chỉ có đúng 1 mẫu rms==0. **Đây là 1 mẫu đơn lẻ tại thời điểm flip cửa sổ (artefact đo), KHÔNG phải im lặng nghe được, KHÔNG phải im lặng do trượt R2** (preload đủ; khác hẳn micro-dropout ~0,44 s / 2 mẫu trong hold freeze của P4-213 — và khác cả im lặng thật 2,16 s / 87 mẫu của 211-c). P3-214 §6 ghi "wall 0 ms" cho mẫu này (ý là mẫu đơn không kéo dài); P4 ghi thêm số đo wall kề (587 ms) để tránh hiểu lầm là khoảng im lặng 587 ms.
- playFalse Δ=1 + holdBranchRestart Δ=1 ở pass d KHÔNG cùng record với mẫu RMS=0: chúng tăng tại **idx 988 (rebuild #2, t=55.862, ctxT 30,952, ph 280,47, decode 6,088 ms, preload dùng 25 s → ĐỦ)** — kiểm tra trực tiếp từng record (counters playFalse 0→1 và holdBranchRestart 0→1 cùng tại idx 988); mẫu RMS=0 nằm tại idx 1648 (rebuild #3). Hai sự kiện riêng biệt, cùng nằm tại biên rebuild, cùng có preload đủ, không trượt, không leo thang. P3-214 §6 ghi "đi cùng mẫu này" theo nghĩa cùng pass d (counters Δ toàn pass), không phải cùng record — P4 ghi rõ vị trí từng cái để tránh hiểu lầm.
- **PFR: 0 rec trong cả 5 pass** (pfr = null xuyên suốt). Cộng dồn theo P3 §7: **0 rec / 79 lần load** (0/74 sau đợt 213 + 5 lần load đợt 214). Smoke không tính (quy ước đứng).

## 9. W1 — 0 vi phạm đợt này (rút kinh nghiệm F-213-P4-1)

- **P4-214: 0 lần ghi/chạy nặng trong cửa W1, 0 chồng lấn.** Mọi lần chạy nặng đều kiểm marker W1 TƯƠI ngay trước khi chạy (cả hai đường: `repo-1/W1-ACTIVE` + `hidden_files/round214-t4/W1-ACTIVE` — đường thứ hai là đường chuẩn đợt 214 theo windows.md T4-214).
- Timeline chạy nặng của tôi (giờ UTC, boot trong ngoặc) so với các cửa W1 của T4-214 (W1a 12:01:54–12:05:31Z; W1b 12:07:29–12:12:30Z; W1c 12:12:54–12:15:59Z — cả ba trên #150; T4 đã dùng hết ngân sách 3/3 lúc 12:15:59Z, sau đó KHÔNG còn cửa nào):
  - Harness lần 1: 11:38:46–11:39:28Z (#150) — kiểm W1 vắng 11:38:46Z.
  - Harness lần 2: 11:39:32–11:40:36Z (#150) — kiểm W1 vắng 11:39:32Z.
  - tsc gốc: 11:40:51–11:42:10Z (#150) — kiểm W1 vắng 11:40:51Z (poll của T4 mở 11:41:27Z, cửa đầu tiên mở 12:01:54Z — tsc chạy TRƯỚC khi poller mở).
  - vite build: 11:42:13–11:42:35Z (#150) — kiểm W1 vắng 11:42:13Z.
  - Parity suite: 11:42:39–11:42:46Z (#150) — kiểm W1 vắng 11:42:39Z.
  - tsc apps/web: 11:43:38–11:44:10Z (#150) — kiểm W1 vắng 11:43:38Z.
  - analyze/dive pass long: 11:59:34–11:59:40Z (#150) — kiểm W1 vắng 11:59:34Z (trước W1a 12:01:54Z).
  - analyze/dive pass a/b: 12:28:35–12:28:37Z (#151) — kiểm W1 vắng (sau khi W1c đóng 12:15:59Z; T4 hết ngân sách).
  - analyze/dive pass c: 12:44:49Z (#151) — kiểm W1 vắng.
  - analyze/dive pass d: 12:50:43Z (#151) — kiểm W1 vắng.
  - Harness lần 3: 12:52:53–12:53:47Z (#151) — kiểm W1 vắng 12:52:53Z.
  - tsc cuối + vite cuối + suite cuối: 12:54:58–12:56:00Z (#151) — kiểm W1 vắng trước mỗi lần.
- Đối chiếu độc lập: quét mtime của T4-214 (§7 LIMITS T4): **0 file của P4 bị sửa trong cả 3 cửa** (W1a SẠCH 0 file; W1b chỉ 1 file — `round214-p3/driver-214.log` mtime 12:09:10Z, F-214-T4-5, file của P3; W1c SẠCH 0 file). T4-214 §8(e) xác minh thêm: `tsc214-fromroot.log` mtime 11:40:51Z (0 byte), tsc chạy TRƯỚC khi poller T4-214 mở (11:41:27Z); tải làm attempt1 #82 không hợp lệ KHÔNG đến từ tsc P4 (không có tiến trình tsc nào trong ps-before/after attempt1).
- Ghi rõ để tránh gán nhầm: T4-214 §7 ghi "tsc cặp 11:46–11:48Z đẩy load1 lên 8,69" trong lúc chờ gate — **KHÔNG phải tsc của P4** (tsc của tôi chạy 11:40:51–11:42:10Z và 11:43:38–11:44:10Z; không có lần tsc nào của tôi lúc 11:46–11:48Z). Nguồn của cặp tsc đó P4 không xác định (có thể là suite của P3 hoặc T8) — ghi nhận, không phán.
- **F-213-P4-1 — HỆ QUẢ (T4-214 §8 phân tích đầy đủ):** tsc P4 trong W1a đợt 213 CÓ đóng góp vào median attempt1 #81 (pass 1–12 trong cửa tsc mean 97,5 ms vs pass 13–20 sau tsc mean 78,6 ms — chênh 18,8 ms) NHƯNG KHÔNG đổi được verdict (sau tsc vẫn ~80 ms > 60; load1 max 5,31 xảy ra 09:05:57Z, SAU khi tsc thoát 32 s) — mức độ GIỮ NHẸ theo phán (p1)-213. Đợt 214 P4 không lặp lại mẫu này (xem timeline trên).
- Tình hình chung đợt 214: yên #82 0/1 hợp lệ (fail-closed — xem §11); T4-214 ghi F-214-T4-5 (P3 ghi log trong W1b — file log, tiền lệ (p2) KHÔNG TÍNH VI PHẠM).

## 10. Reboot giữa đợt — boot #150 → #151 (12:27:25Z)

- **Reboot 12:27:25Z** (btime `/proc/stat` = 1795955245; `uptime -s` = 2026-11-29 12:27:25; `who -b` Nov 29 12:27; journal chỉ còn 1 boot #151, first entry 12:27:43Z = btime+18 s — tôi xác minh độc lập 12:47Z, khớp điều phối). boot_id đổi `73d18d5a` → `24427582-62ec-4be4-8cdb-7c208897f4f9`. **#150 chết ~12:27:25Z, sống 1h54m08s** (10:33:17Z → 12:27:25Z — ngắn nhất kể từ #148, sống 2h00m48s). POSTBOOT #151 CÓ cờ (poll0 12:32:55Z, md5 `22b7ec00` — theo điều phối; T56 có file `t56-postboot-independent-24427582.log`).
- **Harness của P4 KHÔNG bị reboot cắt ngang:** lần 1 (11:38:46–11:39:28Z) và lần 2 (11:39:32–11:40:36Z) xong trước reboot ~47 phút, trên #150; report còn nguyên trên đĩa, md5 kiểm lại sau reboot 12:47:26Z KHÔNG ĐỔI (run1 `a35f3c28…`, run2 `8e1b5045…`) — KHÔNG chạy lại. tsc/vite/suite đầu (11:40–11:44Z) cũng xong trước reboot, không chạy lại. Lần 3 (12:52:53–12:53:47Z) chạy trên #151, cây cuối. Sleep chờ pass d của tôi (nền) chết theo reboot — không ảnh hưởng số liệu (pass d JSON đã có sẵn lúc tôi kiểm lại).
- Pass P3 → boot (xác định theo log + mtime file):
  - long: #150 (JSON 11:55:18Z, exit 11:56:16Z).
  - a: #150 (JSON 12:20:55Z, exit 12:21:54Z).
  - b: **#150 (cao khả năng — kèm caveat 28 s, xem dưới)**. JSON 12:27:53Z, KET LUAN 12:27:53Z; P3 LIMITS §2 + driver-214c đều ghi pass b chạy trên #150 và hoàn tất đúng lúc cell restart.
  - c: #151 (poll bắt đầu 12:30:12Z; driver-214c header ghi boot `24427582`).
  - d: #151 (poll bắt đầu 12:38:25Z; JSON 12:46:24Z, exit 12:47:22Z).
- **Mâu thuẫn 28 s ở pass b (ghi trung thực, chờ T10/parent phán — P4 không tự kết luận boot):** KET LUAN pass b ghi 12:27:53Z, tức 28 s SAU btime #151 (12:27:25Z), trong khi log probe-b liên tục không gián đoạn (poll 12:21:54 → trip 12:24:56 → launch → pha 2 xong 12:27:51 → KET LUAN 12:27:53) và JSON đầy đủ 6.844 records, exit 0. Bằng chứng độc lập thứ hai: `round214-t56/replay-watch-214.log` dòng 102–103 — watcher poll lúc 12:27:23Z và **12:27:54Z vẫn ghi boot=`73d18d5a`** (cách nhau 31 s đúng nhịp poll 30 s). Ba nguồn độc lập (probe-b, replay-watch, driver-214c ghi "driver-b chết do service restart ~12:28Z sau khi pass b xong") đều đặt thời điểm restart ở ~12:27:54–12:28:00Z theo đồng hồ cũ, trong khi btime #151 là 12:27:25Z. **Giải thích khả dĩ nhất: đồng hồ wall nhảy lùi ~28–30 s lúc reboot** (đồng hồ cũ chạy nhanh hơn đồng hồ mới ~29 s; pass b hoàn tất ở đồng hồ cũ 12:27:53Z ≈ đồng hồ mới ~12:27:24Z, ngay trước btime). P4 KHÔNG khẳng định chắc chắn (không có nguồn giờ tuyệt đối độc lập để đối chiếu) — ghi cả hai phía để T10/parent phán. **Dữ liệu pass b không bị ảnh hưởng bởi mâu thuẫn này:** JSON đầy đủ, exit 0, bundle B1Jbdgz2, dive/analyze khớp hệt P3 — số liệu dùng được bất kể boot ghi nhận là #150 hay #151.
- Driver P3: driver-214 (run-all) chạy long xong 11:56:16Z; driver-214b (run-rest, chạy lại a/b/c/d) bắt đầu 12:17:25Z, chết theo reboot sau khi pass b xong; driver-214c (run-rest214c, chạy lại c/d) bắt đầu 12:30:12Z trên #151, xong c 12:38:25Z, d 12:47:22Z.

## 11. FULL PASS — KHÔNG CÓ (chuỗi GIỮ 0)

- Theo định nghĩa 5 chân đợt 195 (chuẩn theo (b)-212): chân P4 parity 55/56 ✗ (N2a); chân harness T8 — **T8-214 CHƯA PUBLISH lúc P4 đóng (~13:00Z)** nên chưa có số để đối chiếu (không đoán); chân yên #82 0/1 lượt hợp lệ ✗ (T4-214: attempt1 median 65,0 ms KHÔNG hợp lệ; attempt2 wedged 17/20; attempt3 20/20 pass, median 57,0 ms, LOP B đạt, NHƯNG exit 2 → fail-closed KHÔNG TÍNH lượt — F-214-T4-3 chờ parent phán (i)/(ii)); chân O8 — T8 chưa publish; chân live-check #33 — T9-214 chưa publish.
- **FULL PASS KHÔNG CÓ — chuỗi GIỮ 0.** (Đã chắc chắn dù T8/T9 có xanh hết: 2 chân parity + yên đã ✗.)

## 12. Đối chiếu các luồng khác (đọc LIMITS đã publish ngày 29/11/2026)

- **P1-214:** solo render tiếp 12/12 render + dry-run 15/15; gap voicefx 2,73 dB KHÔNG ĐỔI; nợ đuôi 24/243 ĐÃ XÁC ĐỊNH NGUYÊN NHÂN (notch H3 gây 16/24, PSOLA two-stage 8/24) — KHÔNG sửa code ship, KHÔNG kẹp depth; nợ GIỮ sang 215.
- **P2-214:** parity preview↔render end-to-end bằng media thật |Δ| ≤ 0,068 dB; transient mono +3,01 dB đợt 213 được ĐÍNH CHÍNH (mức cao nhất đo được chỉ +1,97 dB, 1 bin; từ ~250–400 ms mức khóa chính xác 0,7071) — nguyên nhân: 10 frame probe trùng đoạn ramp khởi động; KHÔNG sửa code pan (balance giữ nguyên); sweep pan liên tục 0 dropout; UI hồi quy 5/5.
- **P3-214:** sàn J 15 s triển khai xong (`reverseAudioWiring.ts` md5 `4ef19ee7`); suite 139/139, 17 file; tsc 0; vite PASS → B1Jbdgz2; 30/30 rebuild pha 1 được bao phủ, 0 trượt; J15 offline 0/108, biên 3,391 s; N11b n=9 (3 điểm mới); RMS=0 (A)=1/(B)=0; PFR 0/79; drift thử 1/5 (chỉ a). **BẤT THƯỜNG: LIMITS P3-214 (18.272 B, md5 `aea4a065`, mtime 12:55:20Z; .done 444 B, 12:56:08Z) KẾT THÚC GIỮA CÂU ở §10** — dòng cuối "...hoàn tất ghi JSON/l\n...[truncated 3881 chars]" (chuỗi "[truncated 3881 chars]" nằm TRONG FILE — kiểm bằng `od -c`): thiếu phần còn lại của §10 + không có §11/§12 (W1, danh sách file). Nội dung §1–§9 đầy đủ và khớp hệt số liệu độc lập của P4 (xem §4/§5/§6/§7/§8) — chỉ phần cuối file bị cắt cụt. P4 ghi nhận để T10/điều phối xử lý (P3 bổ sung hoặc T10 ghi chú); .done của P3 khớp file trên đĩa (18.272 B / `aea4a065`) nhưng file đó tự nó chưa hoàn chỉnh. Ngoài ra LIMITS P3 ghi "Cờ: 12:53Z" trong khi .done ghi "Cờ: 12:55Z" — lệch nhỏ, ghi nhận. **Hai đính chính số học của P4 đối với P3-214 §3/§5 (đã kiểm chứng trực tiếp từ chuỗi decode, xem §5/§7): (1) mean N11b P3 ghi 3,430 là SAI — đúng là 3,763** (tổng 33,868 / 9; median 2,592 thì đúng); **(2) ca cho biên J15 nhỏ nhất P3 ghi "một ca đợt 213" là SAI — đúng là 211-c #2** (decode 11,609 s vs preload 15 s → biên 3,391 s). Các số còn lại của P3 khớp hệt P4.
- **T01-214:** đề xuất XÁC NHẬN boot #150 (12 nguồn tươi); GAP §141 (đợt 213) ĐÃ VIẾT THẬT.
- **T2-214:** LIMITS đã publish (chưa đọc chi tiết trong đợt này — T10 đối chiếu FINAL #149/#150).
- **T4-214:** yên #82 0/1 hợp lệ (fail-closed); F-214-T4-3 (attempt3 exit 2) chờ parent phán; F-213-P4-1 hệ quả: tsc P4 có đóng góp nhưng không đổi verdict, GIỮ NHẸ; chuỗi median xác minh n=54, mean 47,8.
- **T5/T56-214:** LIMITS đã publish (T56: POSTBOOT #151; prune 86 — chưa đọc chi tiết; T10 đối chiếu).
- **T7/T8/T9-214:** LIMITS CHƯA PUBLISH lúc P4 đóng (~13:00Z) — T10 đối chiếu sau (harness 6/6 + O8 + V5 của T8; run 224/225 + CA #44 của T7; B2 #25 + live-check #33 + E-247 của T9).

## 13. File đã đổi (cho paths file)

- `scripts/parity214-run.mjs` (mới)
- `scripts/parity214-run-test.mjs` (mới)
- `docs/PHASE9_ROUND214_P4_LIMITS.md` (mới — tài liệu này)
- `docs/PHASE9_ROUND214_P4_LIMITS.md.done` (mới — viết SAU KHI LIMITS đóng băng)
- KHÔNG stage dist (`apps/web/dist/**`); KHÔNG stage JSON report (nằm trong hidden_files, không phải file repo).

## 14. Evidence / log

- `~/workspace/goals/capcut-clone-video-editor/hidden_files/round214-p4/`:
  - `parity214-report-run1.json` (md5 `a35f3c28481020ab2891dbce4fe45476`), `parity214-report-run2.json` (md5 `8e1b5045748dcde31a790ce5fb4d9c15`), `parity214-report-run3.json` (md5 `d4112187c95d81d9e3adeb32824bd428`), `parity209-report.json` (bản JSON gốc do harness ghi, lần 3)
  - `scratch/`: `tsc214-fromroot.log`, `tsc214-appsweb.log`, `tsc214-final-fromroot.log`, `vite214.log`, `vite214-final.log`, `parity214-test.log`, `parity214-test-final.log`, `parity214-run2-stdout.log`, `parity214-run3-stdout.log`, `wide-rederive-214.mjs/.log`, `longA214-dive-p4.mjs`, `analyze214-p4.py`, `r2p214-p4.py`, `r2p214-p4-full.log`, `analyze214-normal-{long,a,b,c,d}-p4.log`, `longA214-normal-{long,a,b,c,d}-clusters-p4.json`, `longA214-dive-{long,a,b,c,d}-p4.log`, `analyze214-p3fresh.py`, `r2p214-p3fresh.py`, `longA214-dive-p3fresh.mjs` (bản sao mới nhất của P3 dùng để đối chiếu)
- Dữ liệu P3-214: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round214-p3/audio-probe-214-longA-300s-gop300-720p-normal-{long,a,b,c,d}.json` + `probe-214-longA-normal-*.log` + `driver-214*.log` + `analyze214-{long,a,b,c,d}.log` + `longA214-normal-{long,a,b,c,d}-clusters.json`.
- W1: windows.md T4-214 + LIMITS T4-214 §7/§8 (cửa W1a/W1b/W1c + quét mtime + F-213-P4-1 hệ quả).

## 15. HOLD / đề xuất cho parent (T10 tổng hợp)

1. **Luật cụm drift (§6):** đợt thử 1/3 cho 1/5 ĐẠT (chỉ a) — tệ hơn đường cơ sở 3/5 của 213. P4 không đề xuất đổi ngưỡng giữa chừng (đợt thử còn 2 đợt 215–216); parent xem lại sau khi đủ 3 đợt. Nếu parent muốn dừng thử sớm thì luật cũ (≥1 cụm = CHƯA) vẫn đứng làm dự phòng.
2. **J15 (§5):** 0/108 offline, biên 3,391 s (gấp ~3,3× J); live 30/30 bao phủ, biên hẹp nhất 6,372 s; vọt max đợt 2,63×, >7,5×: 0. J15 đứng vững đợt đầu tiên — không cần đổi sàn lúc này.
3. **N11b (§7):** phân phối n=9 (3 điểm mới, ĐẠT 7/9); đính chính nhãn đơn vị giây/ms — parent/T10 xác nhận cách ghi mới (giây) để các đợt sau thống nhất.
4. **RMS=0 pass d (§8):** (A)=1 mẫu đơn tại rebuild, (B)=0 — KHÔNG phải im lặng; playFalse/holdBranchRestart tại idx 988 là sự kiện riêng, cùng tại biên rebuild. Không cần phán thêm trừ khi parent muốn đổi thước.
5. **Pass b boot (§10):** mâu thuẫn 28 s (KET LUAN 12:27:53Z vs btime 12:27:25Z) — bằng chứng nghiêng về bước nhảy đồng hồ lúc reboot; parent/T10 phán boot ghi nhận cho pass b.
6. **P3 LIMITS cắt cụt (§12):** file kết thúc giữa câu ở §10, thiếu W1 + danh sách file — P3 bổ sung hoặc T10 ghi chú khi đóng sổ.
7. **FULL PASS (§11):** KHÔNG CÓ — chuỗi GIỮ 0.
