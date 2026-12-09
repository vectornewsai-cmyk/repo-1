# PHASE9_ROUND219_P3_LIMITS.md — P3 (REVERSE/J15): J15 + sampler v2 + N11b + luật cờ DECODE-MEASURING

**Đợt 219 — Editing Core, đợt thứ 29 theo hướng mới (Audio Mixer). Mở lượt cron 15:35 +07 30/11/2026, run 232.**
**Boot: #159 lúc mở (theo (r)-218) → #160 (btime 08:27:11Z) → #161 (btime 09:13:45Z, boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4`). Đợt chạy trên HAI boot.**
**Lượt 1 (P3-219) kết thúc sớm 09:24Z sau khi gửi xác nhận reboot — chưa viết LIMITS/.done/paths. Lượt 2 (P3-219b, lượt này) hoàn thành nốt: chờ pass a xong (09:25:52Z), chạy nốt b/c/d qua resume driver (pid 3512, đã chạy từ 09:15:59Z), phân tích toàn bộ, đóng cờ 10:15Z 30/11/2026 (trước hạn cờ ~11:00Z; hạn cứng 11:35:51Z).**
**Bundle: `index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.**
**Sàn J15: 15 s + hệ số 3× GIỮ NGUYÊN (theo (o1)-218). `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123 `apps/web/src/lib/reverseAudioWiring.ts`).**

**VERDICT: CHẤP NHẬN CÓ ĐIỀU KIỆN** — J15 giữ vững (live 32/32, offline 0/255, biên không đổi 3,391 s); N11b KHÔNG có điểm mới (n GIỮ 11, ĐẠT 9/11 — cả 4 pass a/b/c/d đều có loadPreClick ≥ 1,2); sampler v2: dstate CHẾT (r=−0,153 — đảo dấu so với +0,335 đợt 218, không giữ qua 3 pass) và busy CHẾT (+0,035) — không còn ứng viên nào; drift chỉ chẩn đoán (97 cụm). Hai mẫu rms=0 đơn lẻ (c idx 203, d idx 692) — artefact lấy mẫu, không phải lỗi sản phẩm. playFalse=0 ở cả 5 pass (playFalse=1 của long-218 KHÔNG tái hiện); smoke pha 2 có playFalse=1 + holdBranchRestart=1 (cùng cặp dấu hiệu như long-218 — theo dõi tiếp). Điều kiện: nợ (a)–(e) ở §12 sang đợt 220.

## §1. Kết quả chính (tóm tắt)

| Chỉ số | Đợt 219 | Đợt 218 | Ghi chú |
|---|---|---|---|
| J live (rebuild pha 1 được sàn bao phủ) | **32/32, 0 trượt** | 38/38 | long 8, a 5, b 7, c 6, d 6 |
| J15 offline (pool 208–219) | **0/255 trượt** | 0/223 | biên nhỏ nhất khi ĐỦ = 3,391 s (KHÔNG ĐỔI) |
| Decode pha 1 dài nhất | 9,514 s (c #6) | 11,204 s (long #6) | thấp hơn 218 |
| Decode pha 2 dài nhất | 10,714 s (d #8) | 12,184 s (long #14) | thấp hơn 218 |
| N11b (loadPreClick < 1,2) | **0 điểm mới — n GIỮ 11, median 2,610 s, mean 3,916 s, ĐẠT 9/11** | n=11 (điểm mới a-218: 4,693 s) | a 2,56; b 1,24; c 4,49; d 2,31 — đều ≥ 1,2 |
| Sampler v2 Pearson (219, n=54) | nodeCpu +0,137, chromeCpu +0,088, iowait **−0,290**, dstate **−0,153 (CHẾT)**, busy +0,035 | nodeCpu −0,088, dstate +0,335 | dstate đảo dấu — không giữ qua 3 pass |
| Flush chậm (≥6 s) | **16/54 decode (30%)** | 35/62 (56%) | đợt nhanh hơn hẳn 218 |
| RMS=0 sau tiếng đầu (pha 1) | (A)=0 ở long/a/b; **c 1 mẫu, d 1 mẫu** (đơn lẻ) | (A)=0 ở 4/5 pass; d 1 mẫu | c idx 203, d idx 692 — xem §11 |
| PFR | **0/101 lần load** (cộng dồn) | 0/96 | 5 lần load mới, 0 partial fail |
| playFalse | **0 cả 5 pass** | long Δ=1 | 218-long KHÔNG tái hiện; smoke pha 2 có 1 — xem §11 |
| Drift clusters (chẩn đoán, KHÔNG verdict) | long 25, a 11, b 21, c 23, d 17 (tổng 97) | long 39, a 20, b 17, c 17, d 26 (tổng 119) | bundle md5 y hệt 214–218 — code không đổi |
| RE-DECODE [270,300] lần 2 nhanh hơn | **3/5** (median −0,933 s) | 5/5 | cộng dồn 217–219: 12/15, median −1,027 s |
| tsc / suite | **0 lỗi** / **139/139 PASS** | 0 / 139/139 | tsc + suite lượt 1 trên boot #160; tsc chạy lại exit 0 trên #161 |
| Smoke | PASS (08:58–09:00:45Z, #160) | PASS | decode đầu 2,000 s |
| Driver | **5/5 pass OK ngay lần 1** | 5/5 | long att1 #160; a/b/c/d att1 #161 (resume driver) |

## §2. J15 live — 5 pass, 32 rebuild pha 1, 0 trượt

Long chạy 09:01:13–09:06:21Z trên #160; a/b/c/d chạy 09:22:01–10:00:52Z trên #161 (resume driver). Mỗi pass 1 attempt (att1), không retry.

| Pass | Boot | Click (loadPreClick) | Decode đầu (flush) | Rebuild pha 1 (max) | Rebuild pha 2 (max) | Biên hẹp nhất pha 1 | RMS=0 (A) | playFalse |
|---|---|---|---|---|---|---|---|---|
| long | #160 | 4,23 | 2,322 s (1,823) | 8 (4,124 s) | 2 (2,323 s) | **10,876 s** | 0 | 0 |
| a | #161 | 2,56 | 4,861 s (4,241) | 5 (8,914 s) | 2 (7,492 s) | 7,370 s (#1: 8,213 s vs preload 15,583 s) | 0 | 0 |
| b | #161 | 1,24 | 4,987 s (4,500) | 7 (8,063 s) | 2 (6,916 s) | 8,977 s (#4: 6,023 s vs preload 15 s) | 0 | 0 |
| c | #161 | 4,49 | 6,794 s (5,682) | 6 (9,514 s) | 4 (7,478 s) | 7,511 s (#4: 7,489 s vs preload 15 s) | **1 mẫu** | 0 |
| d | #161 | 2,31 | 8,203 s (6,682) | 6 (8,694 s) | 2 (10,714 s) | **6,697 s** (#3: 8,694 s vs preload 15,391 s) | **1 mẫu** | 0 |

- Tất cả 32 rebuild pha 1 đều có decode ≤ preload (sàn 15 s hoặc 3×+1 vượt sàn). 0 trường hợp phân biệt (decode sau > 15 s).
- Pha 2: 12 rebuild + 5 redecode, tất cả được bao phủ (preload 15–25 s). Rede-code [270,300] lần 2: long +0,062 s (2,322 → 2,384 — CHẬM HƠN), a −0,933 s, b +2,035 s (4,987 → 7,022 — CHẬM HƠN, load1 lúc decode lần 2 lên 7,3), c −3,488 s, d −4,550 s — lần 2 nhanh hơn ở 3/5 pass (xem §7).
- Biên hẹp nhất pha 1 đợt này 6,697 s — rộng hơn đợt 218 (6,169 s). Sàn 15 s vẫn còn dư ≥ 6,6 s ở mọi rebuild.
- Ghi chú: pass c launch 09:46:19Z (6 s sau khi W1b đóng — hết 900 s chờ HOẶC trip trong lúc W1b mở, không phân biệt được từ log vì dòng trip bị ức chế khi W1 mở); pass d trip trong lúc W1c mở (good=2/3 lúc 09:52:34, launch 09:56:41 chỉ 6 s sau khi W1c đóng, chưa hết 900 s chờ nên chắc chắn đã trip trước đó — dòng trip bị ức chế). Xem §8/§10.

## §3. J15 offline — pool 208–219 (255 rebuild)

`r2p219.py` trên 50 file JSON (pool 208–219, 255 rebuild = 223 cũ + 32 mới):

| Ứng viên | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|
| A-R2-gốc | 13/255 | 0,188 s |
| B-2max3+1 | 4/255 | 0,453 s |
| C-2med3+1 | 8/255 | 0,703 s |
| D-sàn12 | 0/255 | 0,391 s |
| E-sàn75pct-max | 11/255 | 0,107 s |
| F-2max5+1 | 4/255 | 0,453 s |
| G-B+sàn75pct | 4/255 | 0,453 s |
| H-2.5x+1 | 6/255 | 0,438 s |
| I-3x+1 | 3/255 | 0,226 s |
| J-max(12,3x+1) | 0/255 | 1,016 s |
| **J15-max(15,3x+1)** | **0/255** | **3,391 s (KHÔNG ĐỔI từ 217)** |

- Vọt decode sau/trước (255 cặp kề): max **6,61×** (không đổi — 213-a #2: 1,013 s → 6,691 s); >2×: 18 cặp (217: 17); >3×: 5; >4×: 1; **>7,5×: 0** (vạch cảnh báo (o2)-213 chưa chạm).
- J15 > 15 s: **137 rebuild** (118 trước 219 + 19 mới); 4 trường hợp phân biệt thật (decode sau > 15 s) — KHÔNG ĐỔI, vẫn chỉ 4 trường hợp của 209-long.
- Trượt mới duy nhất trong pool: A-R2-gốc 12 → 13 — d-219 rebuild #5 (decode-sau 6,400 s vs preload 2×2,556+1 = 6,112 s). Mọi ứng viên khác giữ nguyên số trượt.
- Kiểm chéo: 32 rebuild mới của 219 đều được bao phủ ở thước live (0 TRUOT trong `analyze219*.log`) và tổng pool 255 = 223 + 32 khớp từng số.

## §4. N11b — 0 điểm mới (n GIỮ 11)

Không pass nào của 219 đủ điều kiện (loadPreClick < 1,2 — load1 ngay trước click ngược):

| Pass | Boot | Trip (giữ 3 lần) | Launch load1 | Click load1 (loadPreClick) | Decode đầu | Tính N11b? |
|---|---|---|---|---|---|---|
| long | #160 | — (không tính) | 4,23 | 4,23 | 2,322 s | Không (long không tính) |
| a | #161 | 0,91 (09:21:46) | 0,91 | **2,56** | 4,861 s | Không (≥ 1,2) |
| b | #161 | 1,06 (09:26:55) | 1,06 | **1,24** | 4,987 s | Không — trượt 0,04 |
| c | #161 | ? (trong W1b / hết chờ) | 0,66 | **4,49** | 6,794 s | Không |
| d | #161 | ? (trong W1c) | 1,09 | **2,31** | 8,203 s | Không |

Phân phối n=11 KHÔNG ĐỔI (s): 1,296 / 2,193 / 2,473 / 2,475 / 2,592 / **2,610** / 4,519 / 4,621 / 4,693 / 6,734 / 8,874.
**Median 2,610 s; mean 3,916 s; ĐẠT 9/11** (≤ 5 s; chỉ 6,734 s và 8,874 s trượt) — y hệt 218, để P4-219 đối chiếu từng số.

- Mẫu trip-thấp/click-cao tiếp diễn và nặng thêm: a trip 0,91 → click 2,56; b trip 1,06 → click 1,24 (trượt ngưỡng 0,04 — gần nhất từ trước tới nay); c launch 0,66 → click 4,49 (lệch lớn nhất đợt này); d launch 1,09 → click 2,31. Khoảng trống launch→click (~15–20 s, Chrome khởi động) vẫn đẩy load lên 1,2–4,5 dù đã trip ở 0,7–1,1. Chỉ a-218 (trip 0,48 → click 0,48) và d-217 (0,36 → 0,34) từng giữ được click thấp.
- N11b thuoc1/thuoc2 (click→loaded / decode): long 3,371/2,322 ms; a 5,558/4,861; b 6,095/4,987; c 8,533/6,794; d 11,401/8,203 ms. Phần dư (fetch+setup) của d ~2,095 ms là lớn nhất đợt này (khoảng lấy mẫu quanh flip 1.103,5 ms).

## §5. Sampler v2 — dstate CHẾT; busy CHẾT; không còn ứng viên

Sampler chạy cùng mỗi pass (long 62 mẫu, a 50, b 50, c 51, d 51; decode 219 có sampler n=54). Pearson flush~X (chỉ 219):

| Biến | r (219, n=54) | r (218, n=62) | r (217, n=59) | Kết luận |
|---|---|---|---|---|
| chromeCpu | +0,088 | −0,236 | −0,579 | đổi dấu qua các đợt — không phải luật |
| **nodeCpu** | +0,137 | −0,088 | **+0,651** | **CHẾT (đã chết từ 218)** |
| iowait | **−0,290** | +0,131 | +0,029 | chết (đảo dấu) |
| steal | −0,128 | +0,076 | — | không |
| busy | +0,035 | +0,216 | — | **CHẾT — yếu và không ổn định** |
| **dstate** | **−0,153** | **+0,335** | +0,168 | **CHẾT — đảo dấu ở pass thứ 3, không giữ được** |
| disk-await | +0,260 | −0,018 | — | yếu, đổi dấu |
| disk-util | +0,075 | +0,051 | — | không |

- **Bằng chứng dstate chết:** 3 pass cần thiết đã đủ (+0,168 / +0,335 / −0,153) — dấu đảo ở pass thứ 3, biên độ nhỏ (|r| ≤ 0,335). Trong 16 decode chậm (flush ≥ 6 s) của 219, dstate chỉ 0,0–1,0 (hầu hết 0,0) — D-state gần như không xuất hiện trong khi flush vẫn 6,0–10,1 s.
- **Bằng chứng nodeCpu vẫn chết:** trong 16 decode chậm, nodeCpu chỉ **0,4–1,1%** — gần như bằng 0 — trong khi ChromeCpu lúc đó **81–133%**. Cơ chế 217 ("node đốt CPU làm Chrome đói") tiếp tục KHÔNG tái hiện.
- **Đợt 219 nhanh hơn hẳn 218 về flush:** 16/54 decode ≥ 6 s (30%, so với 56% đợt 218) — pha 1: 10/37 (27%). Flush pool 208–219 (n=232 pha 1): lần đầu med 3,743 s / mean 3,964 / max 12,685; rebuild pha 1 med 4,199 / mean 4,704 / max 12,506; tất cả pha 1 med 4,084 / mean 4,602 / max 12,685. flush~load1 r=+0,191; flush~cpu r=+0,338 (n=327; gần như 218: +0,230 / +0,373).
- Flush/tổng decode med 0,86 — flush vẫn chiếm áp đảo thời gian decode.
- Demux > 900 ms: 18 lần cộng dồn (+3 mới, đều 219: b redecode 1,041 ms; b rebuild 999 ms; d first 920 ms).
- **Kết luận sampler:** không còn biến nào là ứng viên (dstate là ứng viên cuối cùng, đã chết ở pass thứ 3). Đề xuất 220: sampler v2 dừng chạy nền thường xuyên, chỉ chạy lại khi có đợt chậm bất thường cần chẩn đoán (xem §12 (c)).

## §6. Drift clusters — CHỈ CHẨN ĐOÁN, KHÔNG VERDICT (theo (j3)-217)

Đợt thử drift đã kết thúc đợt 217: bỏ ngưỡng ≤15 cụm/pass làm thước verdict; luật cũ (≥1 cụm = CHƯA) cũng nghỉ. Số cụm dưới đây chỉ là chẩn đoán, kèm tải/decode.

| Pass | Cụm (219) | Cụm (218) | Bối cảnh tải/decode |
|---|---|---|---|
| long | **25** | 39 | decode đầu nhanh nhất đợt (2,322 s); flush pha 1 med ~2,0 s |
| a | 11 | 20 | decode đầu 4,861 s (load click 2,56) |
| b | 21 | 17 | decode đầu 4,987 s; re-decode lần 2 chậm +2,035 s |
| c | 23 | 17 | decode đầu 6,794 s (load click 4,49) |
| d | 17 | 26 | decode đầu 8,203 s; pha 2 rebuild dài nhất đợt 10,714 s |
| **Tổng** | **97** | 119 | bundle md5 y hệt 214–218 (`15532c1a`) — code không đổi, số cụm dao động theo tải máy |

## §7. Re-decode pha 2

- [270,300] cùng trang: 219 **3/5 nhanh hơn** (chênh tổng: long +0,062 s, a −0,933 s, b +2,035 s, c −3,488 s, d −4,550 s; median 5 cặp mới −0,933 s). Cộng dồn 217+218+219: **15 cặp, 12/15 nhanh hơn, median −1,027 s, mean −1,581 s** (3 cặp chậm: 217-b +0,400 s; 219-long +0,062 s; 219-b +2,035 s). Chênh flush lần 2 − lần 1: long +0,081 s, a −1,236 s, b +0,943 s, c −2,980 s, d −3,590 s — lần 2 nhanh chủ yếu nhờ flush giảm; hai lần chậm (long, b) đều có flush lần 2 tăng.
- Pha 2 rebuilds: long 2 (2,323 / 1,699 s), a 2 (6,806 / 7,492), b 2 (5,004 / 6,916), c 4 (3,522 / 6,965 / 7,478 / 2,636), d 2 (7,104 / 10,714) — tất cả được preload 15–25 s bao phủ; dài nhất đợt là d pha 2 #8: 10,714 s (flush 10,075 s) vs preload 22,312 s.

## §8. Luật cờ DECODE-MEASURING — thực thi ở 219 (theo (o2)-218)

Luật mới ĐƯỢC CHẤP NHẬN ở (o2)-218: luồng đo decode đặt file cờ `DECODE-MEASURING` trong hidden_files trước khi đo và gỡ sau khi xong; các luồng khác kiểm tra cờ trong cùng lệnh trước khi bắt đầu việc nặng và hoãn nếu cờ đang có.

- Thực thi: `run-normal-once219-w1safe.sh` đặt cờ (`touch .../DECODE-MEASURING`) ngay trước khi launch probe và gỡ (`rm -f`) ngay sau khi probe xong — áp dụng cho cả 5 pass (long + a/b/c/d, kể cả smoke).
- Kiểm chứng của P3-219b: cờ **VẮNG MẶT** lúc 09:26:20Z (sau khi pass a xong 09:25:52Z — đã gỡ đúng) và lúc 10:07:50Z (sau khi driver kết thúc 10:00:52Z — đã gỡ đúng). Trong lúc pass a đang đo (09:22:01–09:24:54Z) cờ ĐANG ĐẶT (driver-219.log 09:23:52 ghi đúng trạng thái).
- Lưu ý phương pháp (không phải vi phạm — đề xuất sửa ở 220): sau khi chờ W1 (tối đa 600 s), script launch probe mà **không kiểm lại load** — pass d launch lúc load5 = 2,06 (vượt ngưỡng 2,0) ngay sau khi W1c đóng. Ngưỡng kiểm-lại-trước-chạy (bài học 211) chỉ áp dụng ở nhánh trip, không áp dụng ở nhánh chờ-W1. Xem §12 (d).
- P3 không ghi nhận luồng khác vi phạm luật cờ trong đợt này (không có việc nặng nào của luồng khác chồng lên cửa sổ decode của P3 mà P3 đo được — sampler ghi chromeCpu của luồng khác ở mức bình thường; việc đối chiếu đầy đủ thuộc T10/T4).

## §9. Boot #160 → #161 — reboot giữa đợt, P3 không mất phép đo nào

- Mở đợt lượt cron 15:35 +07 30/11/2026 (= 08:35Z): **boot #160** (btime 1796027231 = 08:27:11Z, boot_id `59b34880-d89a-4611-9c20-ac5851a73295`); #159 chết 08:27:11Z (sống 12.023 s).
- **Reboot ~09:13:45Z → boot #161** (btime 1796030025, boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4`); #160 sống 2.794 s. Xác nhận 4 nguồn (boot_id, uptime, btime /proc/stat, who -b) lúc 09:15:59Z (resume driver) và 09:23:52Z (xác nhận reboot của điều phối — khớp xác minh độc lập của parent).
- **Lúc reboot 09:13:45Z, P3 KHÔNG có phép đo nào đang chạy — không gián đoạn, không cần chạy lại:** tsc xong 08:48–08:49Z (#160); suite xong 08:55–08:57Z (#160); smoke xong 08:58–09:00:45Z (#160); long xong 09:01:13–09:06:21Z (#160, JSON nguyên vẹn 10.729.849 B, `abortedW1=false`); pass a đang CHỜ (poll) lúc reboot, không mất phép đo; resume driver 09:15:59Z chỉ chạy a/b/c/d trên #161. Lượt 1 kết thúc sớm 09:24Z sau khi gửi xác nhận reboot; lượt 2 bắt đầu ~09:26Z, chờ pass a xong 09:25:52Z rồi chạy nốt b/c/d.
- **Ghi boot từng phép đo:** tsc + suite + smoke + long trên **#160**; a/b/c/d + phân tích trên **#161**. Không có reboot nào nữa sau 09:13:45Z (kiểm lại 10:07:50Z: boot_id vẫn `c40214ca-...`).
- **BUG probe — trường `boot.num` hardcode 160:** `benchmarks/reverse219/audio-probe-219.mjs` dòng 373 ghi `boot: { num: 160, bootId, btime: bootBtime }` — `num` là hằng số, chỉ `bootId`/`btime` đọc live. Hậu quả: JSON a/b/c/d ghi `boot.num=160` SAI (thực tế #161) trong khi `bootId=c40214ca-...` / `btime=1796030025` đúng. Mọi ghi boot trong LIMITS này dùng **bootId/btime làm chuẩn**, không dùng trường `num`. Nợ 220: sửa probe tính `num` động (hoặc bỏ trường này). Lưu ý: (r)-218 ghi "đợt 219 trên boot #159" là số boot lúc mở đợt (viết trước 2 reboot) — không phải sai, chỉ cũ.

## §10. W1 — tự kiểm đối chiếu quét mtime (bài học đợt 213; F-217-T4-1 đợt 217)

Cửa W1 đợt 219 (T4-219 `windows.md`, đã đóng cả 3, đều trên #161): **W1a 09:35:57–09:39:42Z; W1b 09:42:32–09:46:13Z; W1c 09:52:49–09:56:35Z** (attempt1/2/3-c40214ca). Không còn W1-ACTIVE sau đợt (kiểm 10:07:50Z).

| Cửa | Tự kiểm P3 | Đối chiếu T4 (khi T4 đóng) |
|---|---|---|
| W1a | Pass c đang WAIT (poll chỉ-đọc, `say()` ức chế ghi khi W1 mở); KHÔNG pass nào chạy trong cửa (pass c launch 09:46:19Z, sau khi W1b đóng). **0 dòng** trong mọi `probe-219-*.log` có timestamp 09:35:57–09:39:42Z. Sampler ghi `/tmp` (không phải workspace). | Chờ T4-219 đối chiếu quét mtime — P3 ghi rõ để T4 kiểm. |
| W1b | Pass c đang WAIT (poll chỉ-đọc); KHÔNG pass nào chạy trong cửa (pass c launch 09:46:19Z, 6 s sau khi W1b đóng). **0 dòng** trong mọi `probe-219-*.log` có timestamp 09:42:32–09:46:13Z. | Chờ T4-219 đối chiếu. |
| W1c | Pass d đang WAIT (poll chỉ-đọc; good=2/3 lúc 09:52:34, trip trong cửa — dòng trip bị ức chế); KHÔNG pass nào chạy trong cửa (pass d launch 09:56:41Z, 6 s sau khi W1c đóng). **0 dòng** trong mọi `probe-219-*.log` có timestamp 09:52:49–09:56:35Z. | Chờ T4-219 đối chiếu. |

- Trước reboot (#160): `windows.md` ghi KHÔNG cửa W1 nào mở trước reboot; tsc/suite/smoke/long đều chạy ngoài mọi cửa W1 — sạch.
- P3-219b chạy lại tsc ~10:03Z trên #161 (exit 0): kiểm gate W1 tươi trước khi chạy — không có W1-ACTIVE trên cả ba đường marker, `windows.md` không có cửa mới sau W1c (đóng 09:56:35Z). Sạch.

## §11. Quan sát mới (không phải lỗi sản phẩm — nợ theo dõi 220)

1. **Hai mẫu rms=0 đơn lẻ ở c và d (mới so với 218: chỉ d có 1 mẫu).** (A) bất-kỳ-mẫu = 1 ở mỗi pass c (idx 203) và d (idx 692); (B) chuỗi ≥3 = 0 ở cả hai. Chi tiết:
   - c idx 203: t=23277, ctxT=9,593, ph=299,667 (đóng băng), wr=0 — ngay sau decode đầu (6,794 s), mẫu trước rms=0,3144, mẫu sau rms=0,2081 (chuyển tiếp) rồi 0,3147. Khoảng wall trước nó 788 ms (t 22489 → 23277) — mẫu 0 đi sau một khoảng lấy mẫu dài.
   - d idx 692: t=40935, ctxT=20,631, ph=290,433 (đóng băng), wr=1 — mẫu trước rms=0,3174, mẫu sau rms=0,3294 (trở lại mức đầy ngay, không chuyển tiếp). Khoảng wall hai bên 932 ms và 1.157 ms — mẫu 0 kẹp giữa hai khoảng lấy mẫu dài.
   - Cả hai: 1 rec, wall 0 ms — artefact lấy mẫu tại thời điểm tick bị đói (không phải khoảng lặng nghe được). Lần đầu có 2 pass cùng có mẫu đơn trong một đợt (218: 1 pass; 217: 0 pass). Ghi nợ theo dõi ở 220: nếu tần suất tăng (≥3 pass/đợt) thì điều tra recorder.
2. **playFalse=1 ở smoke pha 2 (không phải ở 5 pass chính).** Smoke countersEnd: playFalse=1, holdBranchRestart=1 — tăng cùng lúc tại idx 2504 (pha 2, t=82203, ctxT=50,292, ph=270,433, rms=0). Cặp dấu hiệu playFalse+holdBranchRestart giống hệt long-218 (playFalse=1, holdBranchRestart=1). Ở 5 pass chính của 219: playFalse=0, holdBranchRestart=0 ở mọi pass — long-218 KHÔNG tái hiện ở pass long. Ghi nợ: P3-220 kiểm playFalse có xuất hiện ở pass long hay pha 2 của pass chính không.
3. **Decode đầu của long nhanh nhất từ trước tới nay trong các pass long gần đây:** 2,322 s (218-long: 5,909 s; 217-long: 14,093 s) — dù load lúc click cao (4,23). Flush pha 1 của long chỉ 1,293–4,124 s. J15 vẫn bao phủ hết — sản phẩm giữ vững dưới tải xấu.
4. **Re-decode b chậm +2,035 s** (lần 2 chậm nhất kể từ 215-long +5,017 s): load1 lúc decode lần 2 lên 7,3 (pha 2 chạy dưới tải cao sau khi các luồng khác hoạt động lại). Không phải lỗi sản phẩm — nhưng cho thấy re-decode nhạy với tải pha 2.
5. **Pass d launch load5 = 2,06** (xem §8): nhánh chờ-W1 của script không kiểm lại load trước khi launch. Không ảnh hưởng J15 (decode đầu không tính vào J live; 6 rebuild pha 1 của d đều được bao phủ).

## §12. Nợ cho đợt 220

- (a) F-217-P3-9: luật cờ DECODE-MEASURING đã được chấp nhận ở (o2)-218 và thực thi ở 219 (§8) — P3 coi như xong phần mình; điều phối/parent giữ luật trong brief các đợt sau.
- (b) Theo dõi mẫu rms=0 đơn lẻ (c-203, d-692) + playFalse pha 2 (smoke-219) có tái hiện không; nếu rms=0 đơn mẫu xuất hiện ở ≥3 pass/đợt thì điều tra recorder.
- (c) Sampler v2: dstate + busy CHẾT (§5) — không còn ứng viên nào. Đề xuất: dừng chạy nền thường xuyên ở 220, chỉ chạy lại khi có đợt chậm bất thường cần chẩn đoán (chờ parent/điều phối quyết — P3 không tự quyết dừng).
- (d) Sửa script `run-normal-once219-w1safe.sh` ở 220: sau khi chờ W1, kiểm lại load trước khi launch (như nhánh trip) — tránh launch ở load5 = 2,06 như pass d đợt này. Sửa bug probe `boot.num` hardcode 160 (`audio-probe-219.mjs` dòng 373).
- (e) N11b: n GIỮ 11 (0 điểm mới đợt 219). Mẫu trip-thấp/click-cao nặng thêm (c: launch 0,66 → click 4,49) — P3-220 thử rút ngắn khoảng launch→click nếu được (ghi rõ nếu không làm được).

## §13. Hồ sơ + tệp

- Scratch: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round219-p3/` — scripts (`analyze219.py`, `r2p219.py`, `flush-pool219.py`, `concurrency219.py`, `longA219-dive-219.mjs`, `run-all219.sh`, `run-normal-long219.sh`, `run-normal-once219-w1safe.sh`, `run-resume219.sh`, `run-suite219.sh`), JSON probe (long/a/b/c/d + smoke), log probe (6), conc log (6), `analyze219-*.log`, `r2p219.log`, `flush-pool219.log`, `longA219-dive-*.log`, cluster JSON (5), `driver-219.log`, `suite219/` (17 log).
- Probe: `~/workspace/repo-1/benchmarks/reverse219/audio-probe-219.mjs` (mới, copy từ `reverse218` — chỉ đổi thư mục ra round219-p3, tên file JSON, port/profile/env P219; logic đo giữ nguyên).
- Nguồn quyết: aggregate-218 bản PARENT 74.792 B / md5 `0828a1a3` (đã kiểm md5 trên đĩa lúc 09:26Z 30/11 — KHÔNG dùng bản T10-218b 59.777 B / 15df5f81).
- T4-219 LIMITS chưa đóng lúc P3-219b viết LIMITS này (W1a/b/c đã đóng trong `windows.md`; đối chiếu quét mtime chờ T4-219).

## §14. VERDICT

**CHẤP NHẬN CÓ ĐIỀU KIỆN.** J15 giữ vững ở cả hai thước (live 32/32, offline 0/255, biên 3,391 s không đổi); N11b không có điểm mới (n GIỮ 11, ĐẠT 9/11); sampler v2 giải quyết xong ứng viên cuối cùng dstate (CHẾT — đảo dấu ở pass thứ 3) và busy (CHẾT); F-217-P3-9 đã khép (luật cờ DECODE-MEASURING được chấp nhận và thực thi). Hai mẫu rms=0 đơn lẻ (c, d) và playFalse=1 ở smoke pha 2 không phải lỗi sản phẩm. Điều kiện: nợ (a)–(e) ở §12 sang đợt 220.
