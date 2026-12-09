# PHASE9_ROUND220_P3_LIMITS.md — P3 (REVERSE/J15): J15 + N11b + sampler v2 DỪNG + luật cờ DECODE-MEASURING

**Đợt 220 — Editing Core, đợt thứ 30 theo hướng mới (Audio Mixer). Mở lượt cron 18:35 +07 30/11/2026, run 233.**
**Boot: #162 SUỐT đợt (btime 1796037187 = 11:13:07Z, boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`). #161 chết ~11:13:07Z (sống 7.162 s — theo T4-220 F-220-T4-1; (r)-219 ghi "#161" là số lúc viết brief, trước reboot). Không có reboot nào giữa đợt.**
**tsc 11:40–11:41Z exit 0; suite 139/139 PASS ~11:41–11:43Z; smoke 11:43:46–11:46:41Z; driver 11:46:43–12:38:01Z; đóng cờ 12:51Z 30/11/2026 (trước hạn cờ ~14:00Z; hạn cứng 14:35:51Z).**
**Bundle: `index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.**
**Sàn J15: 15 s + hệ số 3× GIỮ NGUYÊN (theo (o1)-218). `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123 `apps/web/src/lib/reverseAudioWiring.ts`).**

**VERDICT: CHẤP NHẬN CÓ ĐIỀU KIỆN** — J15 giữ vững (live 28/28, offline 0/283, biên 3,391 s không đổi); N11b CÓ điểm mới b-220 (1,907 s, n 11 → 12, ĐẠT 10/12); sampler v2 KHÔNG chạy theo quyết (o2)-219 — đợt nhanh nhất từ trước tới nay (0/48 flush ≥ 6 s), không có chậm bất thường để chẩn đoán; playFalse lần đầu xuất hiện ở pass chính pha 1 (d) và pha 2 (a, c, d) — cùng chữ ký ph≈270,5 + holdBranchRestart, không phải lỗi decode (partialFail=0, mọi rebuild được bao phủ); rms=0 pha 1 = 0 ở cả 5 pass (nợ 219 đã hết). Điều kiện: nợ (a)–(f) ở §12 sang đợt 221.

## §1. Kết quả chính (tóm tắt)

| Chỉ số | Đợt 220 | Đợt 219 | Ghi chú |
|---|---|---|---|
| J live (rebuild pha 1 được sàn bao phủ) | **28/28, 0 trượt** | 32/32 | long 8, a/b/c/d 5 mỗi |
| J15 offline (pool 208–220) | **0/283 trượt** | 0/255 | biên nhỏ nhất khi ĐỦ = 3,391 s (KHÔNG ĐỔI) |
| Decode pha 1 dài nhất | 4,925 s (long #8) | 9,514 s (c #6) | thấp hơn hẳn 219 |
| Decode pha 2 dài nhất | 4,763 s (long #9) | 10,714 s (d #8) | thấp hơn hẳn 219 |
| N11b (loadPreClick < 1,2) | **điểm mới b-220: 1,907 s — n 11 → 12, median 2,601 s, mean 3,749 s, ĐẠT 10/12** | n=11, ĐẠT 9/11 | b giữ được click 0,91 |
| Sampler v2 | **KHÔNG chạy (quyết (o2)-219)** | dstate/busy CHẾT | 0 mẫu — không có chậm bất thường |
| Flush chậm (≥6 s) | **0/48 decode (0%)** | 16/54 (30%) | đợt nhanh nhất |
| RMS=0 sau tiếng đầu (pha 1) | (A)=0 ở cả 5 pass | c 1 mẫu, d 1 mẫu | nợ 219 ĐÃ HẾT |
| PFR | **0/106 lần load** (cộng dồn) | 0/101 | 5 lần load mới, 0 partial fail |
| playFalse (Δ, mọi pha) | long 0, a 1, b 0, c 1, d 2 | 0 cả 5 pass chính | lần đầu ở pass chính — xem §11 |
| Drift clusters (chẩn đoán, KHÔNG verdict) | long 28, a 11, b 11, c 17, d 22 (tổng 89) | tổng 97 | bundle md5 y hệt 214–219 — code không đổi |
| RE-DECODE [270,300] lần 2 nhanh hơn | **3/5** (median −0,177 s) | 3/5 | cộng dồn 217–220: 15/20, median −0,847 s |
| tsc / suite | **0 lỗi** / **139/139 PASS** | 0 / 139/139 | tsc + suite trên boot #162 |
| Smoke | PASS (11:43:46–11:46:41Z, #162) | PASS | decode đầu 15,037 s dưới tải ~10 — xem §11 |
| Driver | **5/5 pass OK ngay lần 1** | 5/5 | long + a/b/c/d att1, toàn bộ trên #162 |

## §2. J15 live — 5 pass, 28 rebuild pha 1, 0 trượt

Tất cả 5 pass chạy trên #162, mỗi pass 1 attempt (att1), không retry. Driver 11:46:43–12:38:01Z.

| Pass | Boot | Click (loadPreClick) | Decode đầu (flush) | Rebuild pha 1 (max) | Rebuild pha 2 (max) | Biên hẹp nhất pha 1 | RMS=0 pha 1 (A) | playFalse Δ (mọi pha) |
|---|---|---|---|---|---|---|---|---|
| long | #162 | 6,98 | 3,391 s (2,683) | 8 (4,925 s) | 2 (4,763 s) | **10,075 s** (#8: 4,925 s vs preload 15 s) | 0 | 0 |
| a | #162 | 3,74 | 2,881 s (1,902) | 5 (3,621 s) | 2 (2,434 s) | 11,379 s (#4: 3,621 s vs preload 15 s) | 0 | 1 (pha 2) |
| b | #162 | 0,91 | 1,907 s (1,516) | 5 (3,389 s) | 2 (4,619 s) | 11,611 s (#1: 3,389 s vs preload 15 s) | 0 | 0 |
| c | #162 | 1,72 | 2,827 s (2,428) | 5 (3,584 s) | 2 (1,995 s) | 11,416 s (#4: 3,584 s vs preload 15 s) | 0 | 1 (pha 2) |
| d | #162 | 2,14 | 1,880 s (1,505) | 5 (2,405 s) | 2 (3,146 s) | 12,595 s (#3: 2,405 s vs preload 15 s) | 0 | 2 (pha 1 + pha 2) |

- Tất cả 28 rebuild pha 1 đều có decode ≤ preload (sàn 15 s; hệ số 3× không vượt sàn ở pha 1 đợt này — mọi preload pha 1 đều = 15 s). 0 trường hợp phân biệt (decode sau > 15 s) ở pha 1.
- Pha 2: 10 rebuild + 5 redecode, tất cả được bao phủ (preload 15–25 s). Rede-code [270,300] lần 2: long −0,491 s, a −0,177 s, b +0,185 s, c −0,633 s, d +0,592 s — lần 2 nhanh hơn ở 3/5 pass (xem §7).
- Biên hẹp nhất pha 1 đợt này 10,075 s — rộng hơn nhiều so với đợt 219 (6,697 s) và 218 (6,169 s). Sàn 15 s còn dư ≥ 10 s ở mọi rebuild — đợt nhanh nhất từ trước tới nay.
- Ghi chú: pass a launch 12:08:42 (sau 900 s chờ + W1b; kiểm lại load mới 0,70/1,52 — nợ (d)-219 đã sửa, xem §11.5); pass b trip trong lúc W1c mở (dòng trip bị ức chế, như d-219), launch 12:22:35 (34 s sau khi W1c đóng). Xem §8/§10.

## §3. J15 offline — pool 208–220 (283 rebuild)

`r2p220.py` trên 55 file JSON (pool 208–220, 283 rebuild = 255 cũ + 28 mới):

| Ứng viên | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|
| A-R2-gốc | 13/283 | 0,188 s |
| B-2max3+1 | 4/283 | 0,453 s |
| C-2med3+1 | 8/283 | 0,703 s |
| D-sàn12 | 0/283 | 0,391 s |
| E-sàn75pct-max | 11/283 | 0,107 s |
| F-2max5+1 | 4/283 | 0,453 s |
| G-B+sàn75pct | 4/283 | 0,453 s |
| H-2.5x+1 | 6/283 | 0,438 s |
| I-3x+1 | 3/283 | 0,226 s |
| J-max(12,3x+1) | 0/283 | 1,016 s |
| **J15-max(15,3x+1)** | **0/283** | **3,391 s (KHÔNG ĐỔI từ 217)** |

- Vọt decode sau/trước (283 cặp kề): max **6,61×** (không đổi — 213-a #2: 1,013 s → 6,691 s); >2×: 19 cặp (219: 18 — **+1 mới: c-220 #4: 1,408 s → 3,584 s = 2,55×**); >3×: 5; >4×: 1; **>7,5×: 0** (vạch cảnh báo (o2)-213 chưa chạm).
- J15 > 15 s: **137 rebuild** (0 mới — mọi decode pha 1 của 220 ≤ 4,925 ms nên không có rebuild pha 1 nào theo sau một decode > 4,667 ms); 4 trường hợp phân biệt thật (decode sau > 15 s) — KHÔNG ĐỔI, vẫn chỉ 4 trường hợp của 209-long.
- Trượt mới: **0** — mọi ứng viên giữ nguyên số trượt (A-R2-gốc vẫn 13/283).
- Kiểm chéo: 28 rebuild mới của 220 đều được bao phủ ở thước live (0 TRƯỢT trong `analyze220-all.log`) và tổng pool 283 = 255 + 28 khớp từng số.
- LƯU Ý PHƯƠNG PHÁP (trung thực): bản `r2p220.py` đầu tiên bị lỗi sed (dòng glob round219 bị thay thành round220 → pool thiếu đợt 219, ra 118 thay vì 137) — P3 phát hiện khi đối chiếu với 219 (137 − 19 = 118 đúng bằng số thiếu), đã sửa (khôi phục dòng glob round219) và chạy lại cho ra số trên. Không dùng kết quả bản lỗi.

## §4. N11b — ĐIỂM MỚI b-220 (n 11 → 12)

| Pass | Boot | Trip (giữ 3 lần) | Launch load1 | Click load1 (loadPreClick) | Decode đầu | Tính N11b? |
|---|---|---|---|---|---|---|
| long | #162 | — (không tính) | 6,38 | 6,98 | 3,391 s | Không (long không tính) |
| a | #162 | ~12:00:09 good=1/3, rồi W1a/W1b ức chế | 0,70 | **3,74** | 2,881 s | Không (≥ 1,2) |
| b | #162 | trong W1c (dòng trip bị ức chế) | 0,87 | **0,91** | 1,907 s | **CÓ — điểm mới 1,907 s** |
| c | #162 | 12:27:33 | 0,66 | **1,72** | 2,827 s | Không (≥ 1,2) |
| d | #162 | 12:33:02 | 0,65 | **2,14** | 1,880 s | Không (≥ 1,2) |

Phân phối n=12 KHÔNG ĐỔI từ 219 + 1 điểm mới (s): 1,296 / **1,907** / 2,193 / 2,473 / 2,475 / 2,592 / **2,601** / 4,519 / 4,621 / 4,693 / 6,734 / 8,874.
**Median 2,601 s; mean 3,749 s; ĐẠT 10/12** (≤ 5 s; chỉ 6,734 s và 8,874 s trượt) — để P4-220 đối chiếu từng số.

- b-220 là điểm N11b thứ 3 giữ được click thấp (sau a-218 0,48 và d-217 0,34): launch 0,87 → click 0,91 — khoảng launch→click giữ được tải thấp lần đầu kể từ a-218. Các pass khác lệch +0,8 đến +3,0 trong cùng khoảng.
- Mẫu trip-thấp/click-cao vẫn nặng ở a/c/d: a launch 0,70 → click 3,74 (lệch lớn nhất đợt); c 0,66 → 1,72; d 0,65 → 2,14. Khoảng trống launch→click (~15–20 s, Chrome khởi động) vẫn đẩy load lên 1,2–3,7 dù đã trip ở 0,65–0,70.
- N11b thuoc1/thuoc2 (click→loaded / decode): long 4,010/3,391; a 4,303/2,881; b 3,053/1,907; c 4,092/2,827; d 2,853/1,880 ms. Phần dư (fetch+setup) của a ~1,422 ms là lớn nhất đợt này.

## §5. Sampler v2 — KHÔNG CHẠY (quyết (o2)-219); không có chậm bất thường để chẩn đoán

Theo quyết (o2)-219 của parent (dstate CHẾT + busy CHẾT đợt 219; nodeCpu + iowait đã CHẾT đợt 218; DỪNG chạy sampler v2 thường xuyên từ 220), P3-220 **không chạy sampler v2** — và đợt này **không có chậm bất thường** để phải chạy lại:

- **Flush chậm (≥ 6 s): 0/48 decode (0%)** — đợt 219: 16/54 (30%); đợt 218: 35/62 (56%). Đợt nhanh nhất từ trước tới nay.
- Decode pha 1 dài nhất chỉ 4,925 ms (219: 9,514 ms). Demux > 900 ms: **+0 mới** (cộng dồn vẫn 18).
- Flush pool 208–220 (n=265 pha 1): lần đầu med 3,517 / mean 3,700 / max 12,685; rebuild pha 1 med 3,664 / mean 4,418 / max 12,506; tất cả pha 1 med 3,646 / mean 4,318 / max 12,685. flush~load1 r=+0,211; flush~cpu r=+0,339 (n=375; gần như 219: +0,191 / +0,338).
- Flush/tổng decode med 0,85 — flush vẫn chiếm áp đảo thời gian decode.
- `flush-pool220.py` mục sampler: n=0 mẫu cả 5 pass ("không tính") — đúng theo quyết dừng, không phải thiếu dữ liệu.
- **Kết luận:** GIỮ quyết dừng sampler v2. Chỉ chạy lại khi có đợt chậm bất thường (ngưỡng đề xuất: flush ≥ 6 s trở lại ≥ 15% như mức 219 — xem §12 (c)).

## §6. Drift clusters — CHỈ CHẨN ĐOÁN, KHÔNG VERDICT (theo (j3)-217)

| Pass | Cụm (220) | Cụm (219) | Bối cảnh tải/decode |
|---|---|---|---|
| long | **28** | 25 | decode đầu 3,391 s; flush pha 1 med ~3,0 s |
| a | **11** | 11 | decode đầu 2,881 s (load click 3,74) |
| b | **11** | 21 | decode đầu 1,907 s — nhanh nhất đợt |
| c | **17** | 23 | decode đầu 2,827 s |
| d | **22** | 17 | decode đầu 1,880 s; pha 2 rebuild dài nhất đợt 3,146 s |
| **Tổng** | **89** | 97 | bundle md5 y hệt 214–219 (`15532c1a`) — code không đổi, số cụm dao động theo tải máy |

## §7. Re-decode pha 2

- [270,300] cùng trang: 220 **3/5 nhanh hơn** (chênh tổng: long −0,491 s, a −0,177 s, b +0,185 s, c −0,633 s, d +0,592 s; median 5 cặp mới −0,177 s). Cộng dồn 217+218+219+220: **20 cặp, 15/20 nhanh hơn, median −0,847 s, mean −1,212 s**. Chênh flush lần 2 − lần 1: long −0,510 s, a +0,228 s, b −0,237 s, c −0,971 s, d +0,415 s — lần chậm b do demux tăng (+424 ms) dù flush giảm; lần chậm d do flush tăng.
- Pha 2 rebuilds: long 2 (4,763 / 3,120 s), a 2 (2,403 / 2,434), b 2 (4,619 / 2,192), c 2 (1,995 / 1,494), d 2 (2,523 / 3,146) — tất cả được preload 15–25 s bao phủ; dài nhất đợt pha 2 là long #9: 4,763 s (flush 4,307 s) vs preload 15 s.

## §8. Luật cờ DECODE-MEASURING — thực thi ở 220 (theo (o2)-218)

Luật: luồng đo decode đặt file cờ `DECODE-MEASURING` trong hidden_files trước khi đo và gỡ sau khi xong; các luồng khác kiểm tra cờ trong cùng lệnh trước khi bắt đầu việc nặng và hoãn nếu cờ đang có.

- Thực thi: run script đặt cờ (`touch .../DECODE-MEASURING`) ngay trước khi launch probe và gỡ (`rm -f`) ngay sau khi probe xong — áp dụng cho cả 6 lần đo (smoke + 5 pass). Tổng cộng **6 lần đặt/gỡ**: smoke ~11:43:46–~11:46:41; long 11:46:43–11:51:54; a ~12:08:42–12:12:42; b 12:22:35–12:26:33; c 12:28:35–12:32:32; d 12:34:04–12:38:01.
- Kiểm chứng của P3-220: cờ **VẮNG MẶT** lúc 12:44Z (sau khi driver kết thúc 12:38:01Z — đã gỡ đúng) và lúc 12:45:48Z. T4-220 đối chiếu độc lập: poller thấy cờ CÓ 11:44:27–11:51:18Z (S1: smoke+long) và 12:09:36–12:12:38Z (S2: a), vắng 11:52:03Z/12:13:23Z; S3 (~12:22–12:27Z, b) theo T2-220; c/d sau khi poller thoát — chỉ có log P3. T2/P1 giữ gate đúng khi cờ hiện (theo LIMITS T4-220).
- Lưu ý phương pháp (không phải vi phạm): probe teardown lag ~58–60 s sau khi ghi JSON (long: JSON 11:50 → exit 11:51:54; a: JSON 12:11 → exit 12:12:42) — `server.close()` chờ keep-alive; cờ DECODE-MEASURING ở lại trong lúc teardown nhưng không còn decode nào chạy — vô hại, ghi nhận để T10/T4 khỏi tưởng cờ kẹt.

## §9. Boot #162 — suốt đợt, P3 không mất phép đo nào

- Mở đợt lượt cron 18:35 +07 30/11/2026 (= 11:35Z): **boot #162** (btime 1796037187 = 11:13:07Z, boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`); #161 chết ~11:13:07Z (sống 7.162 s — T4-220 F-220-T4-1; (r)-219 ghi "yên #88 trên #161" là số lúc viết brief, trước reboot — không phải sai, chỉ cũ).
- **Không có reboot nào giữa đợt 220** (kiểm 12:44:46Z: boot_id vẫn `7af21eea-...`; T4-220: poll #1–#42 cùng boot).
- **Ghi boot từng phép đo:** tsc + suite + smoke + long + a/b/c/d + phân tích — TẤT CẢ trên **#162**.
- **BUG probe `boot.num` hardcode 160 ĐÃ SỬA ở 220 (nợ (d)-219):** `audio-probe-220.mjs` đọc `num` từ env `P220_BOOT_NUM` (run script truyền 162; mặc định null nếu không truyền). Cả 6 JSON ghi `boot.num=162` ĐÚNG, `bootId`/`btime` khớp — bootId/btime vẫn là chuẩn.

## §10. W1 — tự kiểm đối chiếu quét mtime (bài học đợt 213; F-217-T4-1 đợt 217)

Cửa W1 đợt 220 (T4-220 `windows.md`, đã đóng cả 3, đều trên #162): **W1a 12:00:24–12:03:55Z; W1b 12:05:05–12:08:45Z; W1c 12:17:56–12:22:01Z**. Không còn W1-ACTIVE sau đợt (kiểm 12:44Z).

| Cửa | Tự kiểm P3 | Đối chiếu T4 (LIMITS T4-220 §7, đã đóng) |
|---|---|---|
| W1a | Pass a đang WAIT (poll chỉ-đọc, `say()` ức chế ghi khi W1 mở); KHÔNG pass nào chạy trong cửa (poll cuối trước cửa 12:00:09; dòng tiếp theo 12:08:42). **0 dòng** probe trong cửa. | Quét mtime: 0 file P3 trong cửa (P1 LIMITS + build-loop-log + T2 files — P3 không nằm trong danh sách chồng lấn). |
| W1b | Pass a đang WAIT; KHÔNG probe nào chạy trong cửa — NHƯNG **1 dòng run-script (12:08:42 "kiểm lại load sau cho-W1") + 1 lần đặt cờ DECODE-MEASURING (~12:08:42), tức 3 s trước mốc đóng 12:08:45 ghi trong windows.md**: marker đã xóa 12:08:40Z (`vite-lock-v2.log` RELEASED — T4-220 F-220-T4-4), `say()` ghi được dòng, probe guard qua, Chrome khởi động 12:08:48 (sau mốc đóng). Việc nặng KHÔNG lọt vào W1b (T4 xác nhận: load1 att2 giữ 1,06–1,90, 0 spike B2 trong W1b). | Quét mtime không thấy file P3 (mtime-final của a-log là 12:11:43, trôi khỏi cửa — điểm mù F-214-T4-4; nội dung dòng 12:08:42 ghi rõ ở đây để T10 phán). |
| W1c | Pass b đang WAIT (poll chỉ-đọc); KHÔNG pass nào chạy trong cửa (poll cuối trước cửa 12:17:42; launch 12:22:35, 34 s sau khi đóng). **0 dòng** probe trong cửa. | Quét mtime: 0 file P3 trong cửa (T2 LIMITS + log daemon — P3 không nằm trong danh sách chồng lấn). |

- Trước đợt: không có W1-ACTIVE lúc mở (kiểm 11:38Z); tsc/suite/smoke/long đều chạy ngoài mọi cửa W1 — sạch.
- P3 không ghi nhận luồng khác vi phạm luật cờ trong đợt này (không có việc nặng nào của luồng khác chồng lên cửa sổ decode của P3 mà P3 đo được; việc đối chiếu đầy đủ thuộc T10/T4).

## §11. Quan sát mới

1. **playFalse lần đầu xuất hiện ở pass chính — 4 sự kiện, 3/5 pass (mới so với 219: 0 pass chính).** Tất cả đều tại **ph≈270,5** + holdBranchRestart +1 đồng thời — cùng chữ ký long-218 (pha 1) và smoke-219 (pha 2):
   - a pha 2 idx 5582: t=163615, ctxT=105,143, ph=270,533, rms=0,3543.
   - c pha 2 idx 6361: t=159194, ctxT=120,842, ph=270,533, rms=0,2847.
   - d pha 1 idx 1626: t=52395, ctxT=35,431, ph=270,533, rms=0,2792 — **lần đầu có sự kiện ở pha 1 của pass thường kể từ long-218**.
   - d pha 2 idx 6299: t=160899, ctxT=117,772, ph=270,5, rms=0 (xem (2)).
   - Không phải lỗi decode: partialFail=0 ở mọi pass, mọi rebuild được bao phủ, sounding tiếp tục ngay sau mỗi sự kiện (rms 0,28–0,35). Giả thuyết: biên 270,5 = mép cửa sổ [270,300] — nhánh hold khởi động lại khi playhead chạm mép. Nợ 221: theo dõi; nếu vẫn ≥3 pass/đợt thì đề xuất điều tra cơ chế hold-branch tại biên 270,5.
2. **rms=0 pha 1 = 0 ở cả 5 pass — nợ (b)-219 ĐÃ HẾT** (219: c + d mỗi 1 mẫu; 220: 0 pass). Chỉ còn 1 mẫu đơn pha 2 (d idx 6299, cùng sự kiện playFalse trên; mẫu trước rms=0,3185, mẫu sau rms=0,21; khoảng wall trước nó 289 ms) — artefact lấy mẫu tại thời điểm tick bị đói, như 219.
3. **Smoke: decode đầu 15,037 ms (> 15 s) + pha-2 rebuild #2 15,198 ms (> 15 s) dưới tải cực cao (load1 9,2–12,4)** — lần đầu ghi nhận decode > 15 s trong probe. Smoke KHÔNG tính vào J live; mọi rebuild của smoke vẫn được preload 25 s (J15: 3×15,037+1 = 46 → trần 25) bao phủ — 0 trượt ngay cả ở smoke. Cảnh báo: biên 15 s mỏng khi load1 ~10+; các pass chính (loadPreClick ≤ 6,98, decode ≤ 4,925 ms) còn dư ≥ 10 s.
4. **Probe teardown lag ~58–60 s sau khi ghi JSON** (xem §8) — `server.close()` chờ keep-alive; cờ ở lại trong lúc teardown nhưng không còn decode nào chạy.
5. **Nợ (d)-219 đã sửa và hoạt động:** kiểm lại load sau chờ-W1 — cả 4 launch a/b/c/d đều ở load1 0,65–0,87 / load5 1,14–1,52 (không còn launch ở load5 > 2,0 như d-219). Nợ `boot.num` hardcode cũng đã sửa (§9).

## §12. Nợ cho đợt 221

- (a) F-217-P3-9: luật cờ DECODE-MEASURING đã được chấp nhận ở (o2)-218 và thực thi ở 219 + 220 (§8) — P3 coi như xong phần mình; điều phối/parent giữ luật trong brief các đợt sau.
- (b) Theo dõi playFalse ph≈270,5 (4 sự kiện, 3/5 pass chính đợt này); nếu 221 vẫn ≥3 pass thì đề xuất điều tra cơ chế hold-branch tại biên 270,5.
- (c) Sampler v2: GIỮ quyết dừng (không chạy 220, không có chậm bất thường). Chỉ chạy lại khi có đợt chậm bất thường (ngưỡng đề xuất: flush ≥ 6 s trở lại ≥ 15% như mức 219).
- (d) rms=0 pha 1: nợ 219 ĐÃ HẾT (0 pass). Mẫu đơn pha 2 tại biên playFalse theo dõi chung với (b).
- (e) N11b: n=12, ĐẠT 10/12. Mẫu trip-thấp/click-cao vẫn nặng ở a/c/d (launch 0,65–0,70 → click 1,72–3,74) — P3-221 thử rút ngắn khoảng launch→click nếu được (ghi rõ nếu không làm được).
- (f) Smoke tải cao cho decode > 15 s — 221 chạy smoke khi máy rảnh hơn nếu được; nếu lặp lại thì cân nhắc ngưỡng tải cho smoke.

## §13. Hồ sơ + tệp

- Scratch: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round220-p3/` — scripts (`analyze220.py`, `r2p220.py`, `flush-pool220.py`, `longA220-dive-220.mjs`, `run-all220.sh`, `run-normal-long220.sh`, `run-normal-once220-w1safe.sh`, `run-resume220.sh` (dự phòng, không dùng — không reboot), `run-suite220.sh`), JSON probe (long/a/b/c/d + smoke), log probe (6), `analyze220-all.log`, `r2p220.log`, `flush-pool220.log`, `longA220-dive-*.log`, cluster JSON (5), `driver-220.log`, `driver-220.out`, `suite220/` (17 log) + `suite220-run.log`.
- Probe: `~/workspace/repo-1/benchmarks/reverse220/audio-probe-220.mjs` (mới, copy từ `reverse219` — chỉ đổi thư mục ra round220-p3, tên file JSON, port/profile/env P220; logic đo giữ nguyên; FIX `boot.num` hardcode → đọc từ env `P220_BOOT_NUM`; KHÔNG chạy sampler v2 kèm).
- Nguồn quyết: aggregate-219 bản PARENT 71.967 B / md5 `adb1513b` (đã kiểm size + md5 trên đĩa lúc 11:38Z 30/11 — KHÔNG dùng bản §14.2 BỊ ĐIỀN SẴN 69.943 B / `fec180f8`).
- T4-220 LIMITS đã đóng lúc P3-220 viết LIMITS này (đối chiếu §10 theo LIMITS T4-220 §7 + F-220-T4-1/F-220-T4-2/F-220-T4-4).

## §14. VERDICT

**CHẤP NHẬN CÓ ĐIỀU KIỆN.** J15 giữ vững ở cả hai thước (live 28/28, offline 0/283, biên 3,391 s không đổi — đợt nhanh nhất, biên hẹp nhất 10,075 s); N11b có điểm mới b-220 (1,907 s, n 11 → 12, ĐẠT 10/12); sampler v2 dừng đúng quyết (o2)-219 (0/48 flush chậm, không có chậm bất thường); playFalse lần đầu xuất hiện ở pass chính (a, c pha 2; d pha 1 + pha 2 — cùng chữ ký ph≈270,5) và smoke lần đầu cho decode > 15 s dưới tải cực cao — cả hai đều không phải lỗi decode (partialFail=0, mọi rebuild được bao phủ). Điều kiện: nợ (a)–(f) ở §12 sang đợt 221.
