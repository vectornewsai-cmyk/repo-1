# PHASE9_ROUND221_P3_LIMITS.md — P3 (REVERSE/J15): J15 + N11b + sampler v2 KHÔNG CHẠY (đợt chậm 45% nhưng cửa sổ đồng thời đã đóng) + ứng viên vi phạm nhẹ W1b

**Đợt 221 — Editing Core, đợt thứ 31 theo hướng mới (Audio Mixer). Mở lượt cron 21:35 +07 30/11/2026, run 234, trên boot #163 lúc mở — NHƯNG #163 CHẾT ~15:11:30Z (sống 7.202 s), mọi phép đo P3 chạy trên boot #164 (xem §9).**
**tsc 15:10:22–15:10:47Z exit 0 (trên #163, trước reboot); suite lần 1 bị reboot giết sau 7 file; suite chạy lại đầy đủ 139/139 PASS 15:14:13–15:16:23Z (trên #164); smoke 15:18:21–15:21:06Z; driver 15:22:55–16:36:53Z; đóng cờ 16:5xZ 30/11/2026 (trước hạn cờ ~17:00Z; hạn cứng 17:35:51Z).**
**Bundle: `index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41` — KHÔNG ĐỔI từ đợt 214.**
**Sàn J15: 15 s + hệ số 3× GIỮ NGUYÊN (theo (o1)-218). `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123 `apps/web/src/lib/reverseAudioWiring.ts`).**

**VERDICT: CHẤP NHẬN CÓ ĐIỀU KIỆN** — J15 giữ vững (live 35/35, offline 0/318, biên 3,391 s không đổi); N11b CÓ điểm mới b-221 (4,561 s, n 12 → 13, median 2,601 s, mean 3,811 s, ĐẠT 11/13); playFalse 0/6 pass (nợ (b)-220 đã hết); sampler v2 KHÔNG chạy — đợt này CHẬM bất thường theo đúng thước đã đặt (27/60 = 45% flush ≥ 6 s, vượt ngưỡng 15% ở §12(c)-220 và mức 30% của 219) NHƯNG không chạy được post-hoc (tỉ lệ chậm chỉ đo được sau khi probe xong; không còn script sampler chạy được trong scratch P3; chạy lại 5 pass sẽ vỡ hạn cờ; các chỉ số chính của sampler đã CHẾT) — chờ quyết parent cho 222 (xem §5); rms=0 pha 1 QUAY LẠI ở 3 pass (mỗi pass 1 mẫu đơn, không chuỗi ≥3); ứng viên vi phạm nhẹ W1b: launch att1 của pass a lọt vào W1b nhưng guard của probe chặn ngay (0 decode nào chạy trong cửa — xem §10). Điều kiện: nợ (a)–(f) ở §12 sang đợt 222.

## §1. Kết quả chính (tóm tắt)

| Chỉ số | Đợt 221 | Đợt 220 | Ghi chú |
|---|---|---|---|
| J live (rebuild pha 1 được sàn bao phủ) | **35/35, 0 trượt** | 28/28 | long 10, a 5, b 7, c 7, d 6 |
| J15 offline (pool 208–221) | **0/318 trượt** | 0/283 | biên nhỏ nhất khi ĐỦ = 3,391 s (KHÔNG ĐỔI) |
| Decode pha 1 dài nhất | 11,231 s (b #6) | 4,925 s (long #8) | đợt chậm — tải 4–10 trong lúc decode |
| Decode pha 2 dài nhất | 9,908 s (c rebuild) | 4,763 s (long #9) | xem §7 |
| N11b (loadPreClick < 1,2) | **điểm mới b-221: 4,561 s — n 12 → 13, median 2,601 s, mean 3,811 s, ĐẠT 11/13** | n=12, ĐẠT 10/12 | b giữ được click 1,08 |
| Sampler v2 | **KHÔNG chạy (xem §5)** | KHÔNG chạy | 27/60 = 45% flush ≥ 6 s — VƯỢT ngưỡng 15% |
| Flush chậm (≥ 6 s) | **27/60 decode (45%)** | 0/48 (0%) | chậm nhất kể từ 219 (30%) |
| RMS=0 sau tiếng đầu (pha 1) | (A)=1 ở long, a, d (mỗi 1 mẫu) | (A)=0 ở cả 5 pass | nợ (d) QUAY LẠI — xem §11 |
| PFR | **0/111 lần load** (cộng dồn) | 0/106 | 5 lần load mới, 0 partial fail |
| playFalse (Δ, mọi pha) | **0 ở cả 6 pass** | 4 sự kiện, 3/5 pass | nợ (b)-220 ĐÃ HẾT |
| Drift clusters (chẩn đoán, KHÔNG verdict) | long 44, a 30, b 18, c 24, d 27 (tổng 143) | tổng 89 | bundle md5 y hệt 214–220 — code không đổi |
| RE-DECODE [270,300] lần 2 nhanh hơn | **4/5** (median −0,953 s) | 3/5 | cộng dồn 217–221: 25 cặp, 19/25 nhanh hơn |
| tsc / suite | **0 lỗi** / **139/139 PASS** | 0 / 139/139 | tsc trên #163; suite chạy lại trên #164 sau reboot |
| Smoke | PASS (15:18:21–15:21:06Z, #164) | PASS | decode đầu 4,267 s ở tải thấp — xem §11 |
| Driver | **5/5 pass OK** (a cần att2) | 5/5 att1 | long + a/b/c/d, toàn bộ trên #164 |

## §2. J15 live — 5 pass, 35 rebuild pha 1, 0 trượt

Tất cả 5 pass chạy trên #164. Driver 15:22:55–16:36:53Z. Pass a cần att2 (att1 bị guard W1 chặn trong W1b — xem §10).

| Pass | Boot | Click (loadPreClick) | Decode đầu (flush) | Rebuild pha 1 (max) | Rebuild pha 2 (max) | Biên hẹp nhất pha 1 | RMS=0 pha 1 (A) | playFalse Δ (mọi pha) |
|---|---|---|---|---|---|---|---|---|
| long | #164 | 5,41 | 9,175 s (7,822) | 10 (10,088 s) | 3 (6,622 s) | **5,162 s** (#9: 9,838 s vs preload 15 s) | 1 [989] | 0 |
| a | #164 | 1,97 | 6,800 s (5,895) | 5 (8,655 s) | 4 (7,241 s) | 6,745 s (#2: 8,655 s vs preload 15,4 s) | 1 [1791] | 0 |
| b | #164 | 1,08 | 4,561 s (4,002) | 7 (11,231 s) | 2 (7,307 s) | 7,279 s (#5: 7,721 s vs preload 15 s) | 0 | 0 |
| c | #164 | 2,78 | 4,360 s (3,414) | 7 (9,407 s) | 3 (9,908 s) | 7,303 s (#4: 7,697 s vs preload 15 s) | 0 | 0 |
| d | #164 | 2,13 | 4,207 s (3,511) | 6 (10,247 s) | 3 (7,918 s) | 6,872 s (#1: 8,128 s vs preload 15 s) | 1 [601] | 0 |

- Tất cả 35 rebuild pha 1 đều có decode ≤ preload (sàn 15 s; 3×+1 vượt sàn ở nhiều rebuild — preload pha 1 15–25 s). 0 trường hợp phân biệt (decode sau > 15 s) ở pha 1.
- Pha 2: 15 rebuild + 5 redecode, tất cả được bao phủ (preload 15–25 s). Rede-code [270,300] lần 2: long −1,682 s, a +1,288 s, b −0,953 s, c −0,668 s, d −1,097 s — lần 2 nhanh hơn ở 4/5 pass (xem §7).
- Biên hẹp nhất pha 1 đợt này 5,162 s (long #9) — hẹp hơn nhiều so với đợt 220 (10,075 s). Đợt chậm: decode pha 1 dài nhất 11,231 s (b #6, flush 10,469 s) — vẫn được preload 25 s bao phủ (biên 13,769 s tại rebuild đó).
- Ghi chú: pass a att1 launch ~15:55:5x lọt vào W1b, guard chặn (exit 3, không JSON); att2 launch 16:03:27 ở load 0,69/1,64. Pass b trip 16:15:07, launch 16:16:09. Pass c trip 16:21:00, launch 16:22:02. Pass d trip 16:31:40, launch 16:32:42. Xem §8/§10.

## §3. J15 offline — pool 208–221 (318 rebuild)

`r2p221.py` trên 60 file JSON (pool 208–221, 318 rebuild = 283 cũ + 35 mới):

| Ứng viên | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|
| A-R2-gốc | 15/318 | 0,188 s |
| B-2max3+1 | 4/318 | 0,453 s |
| C-2med3+1 | 8/318 | 0,703 s |
| D-sàn12 | 0/318 | 0,391 s |
| E-sàn75pct-max | 13/318 | 0,107 s |
| F-2max5+1 | 4/318 | 0,453 s |
| G-B+sàn75pct | 4/318 | 0,453 s |
| H-2.5x+1 | 7/318 | 0,438 s |
| I-3x+1 | 4/318 | 0,226 s |
| J-max(12,3x+1) | 0/318 | 1,016 s |
| **J15-max(15,3x+1)** | **0/318** | **3,391 s (KHÔNG ĐỔI từ 217)** |

- Vọt decode sau/trước (318 cặp kề): max **6,61×** (không đổi — 213-a #2: 1,013 s → 6,691 s); >2×: 21 cặp (220: 19 — **+2 mới: 221-long #9: 2,192 s → 9,838 s = 4,49×** và 1 cặp 221 khác trong khoảng 2–3×); >3×: 6; >4×: 2; **>7,5×: 0** (vạch cảnh báo (o2)-213 chưa chạm).
- J15 > 15 s: **166 rebuild** (220: 137 — **+29 mới**, do đợt này nhiều decode > 4,667 s nên rebuild kế tiếp có 3×+1 > 15 s); 4 trường hợp phân biệt thật (decode sau > 15 s) — KHÔNG ĐỔI, vẫn chỉ 4 trường hợp của 209-long.
- Trượt mới: **A-R2-gốc +2 (13 → 15): 221-c #4 (7,697 s vs preload-A 7,384 s) và 221-long #9 (9,838 s vs preload-A 5,384 s)**; H-2.5x+1 +1 (6 → 7: long #9); I-3x+1 +1 (3 → 4: long #9); B/C/D/E/F/G/J/J15 giữ nguyên số trượt. J15 vẫn 0 trượt.
- Kiểm chéo: 35 rebuild mới của 221 đều được bao phủ ở thước live (0 TRƯỢT trong `analyze221-all.log`) và tổng pool 318 = 283 + 35 khớp từng số.
- LƯU Ý PHƯƠNG PHÁP (trung thực): bản `r2p221.py` đầu tiên THIẾU dòng glob round220 (lỗi sed 220→221 đổi dòng round220 thành round221 — cùng mẫu lỗi đợt 220) nên pool chỉ ra 290 rebuild (thiếu 28 rebuild của 220). P3 phát hiện khi đối chiếu 283 + 35 = 318 ≠ 290, đã thêm lại dòng glob round220 và chạy lại cho ra số trên. Không dùng kết quả bản lỗi. Bài học: sau mỗi lần sed đổi số đợt, kiểm số file/rebuild pool trước khi tin kết quả.

## §4. N11b — ĐIỂM MỚI b-221 (n 12 → 13)

| Pass | Boot | Trip (giữ 3 lần) | Launch load1 | Click load1 (loadPreClick) | Decode đầu | Tính N11b? |
|---|---|---|---|---|---|---|
| long | #164 | — (không tính) | 2,67 | 5,41 | 9,175 s | Không (long không tính) |
| a | #164 | att2 GOOD2 3/3 lúc 16:03:27 (sau W1b/W1c) | 0,69 | **1,97** | 6,800 s | Không (≥ 1,2) |
| b | #164 | 16:15:07, kiểm lại 16:15:39 (1,02/1,79) | 0,62 | **1,08** | 4,561 s | **CÓ — điểm mới 4,561 s** |
| c | #164 | 16:21:00, kiểm lại 16:21:32 (0,67/0,99) | 0,53 | **2,78** | 4,360 s | Không (≥ 1,2) |
| d | #164 | 16:31:40, kiểm lại 16:32:12 (1,19/1,72) | 1,03 | **2,13** | 4,207 s | Không (≥ 1,2) |

Phân phối n=13 = n=12 cũ + điểm mới (s): 1,296 / 1,907 / 2,193 / 2,473 / 2,475 / 2,592 / **2,601** / 4,519 / **4,561** / 4,621 / 4,693 / 6,734 / 8,874.
**Median 2,601 s (KHÔNG ĐỔI); mean 3,811 s; ĐẠT 11/13** (≤ 5 s; chỉ 6,734 s và 8,874 s trượt) — để P4-221 đối chiếu từng số (P4-221 chưa đóng lúc P3 viết LIMITS này).

- b-221 là điểm N11b thứ 4 giữ được click thấp (sau a-218 0,48, d-217 0,34, b-220 0,91): launch 0,62 → click 1,08 — khoảng launch→click giữ được tải thấp lần thứ 2 liên tiếp. Các pass khác lệch +0,8 đến +2,2 trong cùng khoảng.
- Mẫu trip-thấp/click-cao vẫn nặng ở a/c/d: a launch 0,69 → click 1,97; c launch 0,53 → click 2,78 (lệch lớn nhất đợt); d launch 1,03 → click 2,13. Khoảng trống launch→click (~15–20 s, Chrome khởi động) vẫn đẩy load lên 1,2–2,8 dù đã trip ở 0,53–1,03.
- N11b thuoc1/thuoc2 (click→loaded / decode): long 10,684/9,175; a 9,176/6,800; b 5,531/4,561; c 5,996/4,360; d 5,530/4,207 ms. Phần dư (fetch+setup) của a ~1,890 ms là lớn nhất đợt này.

## §5. Sampler v2 — KHÔNG CHẠY; đợt này VƯỢT ngưỡng chậm nhưng không chạy được post-hoc

Theo quyết (o2)-219 (dstate CHẾT + busy CHẾT đợt 219; nodeCpu + iowait đã CHẾT đợt 218; DỪNG chạy sampler v2 thường xuyên từ 220), P3-221 **không chạy sampler v2** — nhưng đợt này **CHẬM bất thường theo đúng thước đã đặt ở §12(c)-220**:

- **Flush chậm (≥ 6 s): 27/60 decode (45%)** — đợt 220: 0/48 (0%); đợt 219: 16/54 (30%). Ngưỡng đề xuất ở §12(c)-220 là ≥ 15% — **221 vượt ngưỡng gần 3 lần**, thậm chí chậm hơn cả 219.
- Decode pha 1 dài nhất 11,231 s (219: 9,514 s; 220: 4,925 s). Demux > 900 ms: **+4 mới** (cộng dồn 22 — xem §5 chi tiết dưới).
- Vì sao vẫn KHÔNG chạy (4 lý do, ghi rõ để parent phán):
  1. **Tỉ lệ chậm chỉ đo được SAU khi probe xong** (flush-pool chạy trên JSON đã ghi). Sampler v2 lấy mẫu ĐỒNG THỜI trong cửa sổ decode — khi biết đợt chậm thì cửa sổ đã đóng.
  2. **Không còn script sampler chạy được trong scratch P3** (`concurrency*.py` chỉ còn được nhắc trong comment của `flush-pool220.py`; `round220-p3` không có file sampler nào) — muốn chạy phải dựng lại script + chạy lại probe.
  3. **Chạy lại 5 pass sẽ vỡ hạn cờ** (~17:00Z; lúc phân tích xong đã 16:44Z) và có thể cả hạn cứng 17:35:51Z.
  4. **Các chỉ số chính của sampler đã CHẾT** (dstate/busy CHẾT 219; nodeCpu/iowait CHẾT 218) — chạy lại kỳ vọng thu được ~0 chỉ số mới có ích; chỉ còn chromeCpu/steal/disk await-util chưa chết.
- Nguyên nhân chậm đã thấy một phần: tải máy cao trong lúc decode (load1 4–10 ở long/a; các luồng khác chạy việc nặng + dồn việc sau reboot #164). Nhưng tương quan flush~load1 yếu (r=+0,184; xem dưới) — tải không giải thích hết phương sai flush (ngay ở load1 < 1, flush vẫn có max 10,469 s).
- **Đề xuất parent quyết cho 222 (xem §12 (c)):** hoặc chấp nhận khoảng trống chẩn đoán, hoặc ra lệnh chạy sampler đồng thời với probe 222 + sửa luật trigger thành LIVE (P3 theo dõi DECODE-END trong lúc driver chạy; nếu ≥15% decode của 2 pass đầu có flush ≥ 6 s thì gắn sampler cho các pass còn lại).
- `flush-pool221.py` mục sampler: n=0 mẫu cả 5 pass ("không tính") — đúng theo quyết dừng, không phải thiếu dữ liệu.

Chi tiết flush pool 208–221 (n=305 pha 1, 60 file):
- Lần đầu med 3,520 / mean 3,846 / max 12,685; rebuild pha 1 med 4,133 / mean 4,626 / max 12,506; tất cả pha 1 med 3,942 / mean 4,518 / max 12,685. Re-decode pha 2 (n=37) med 2,614 / mean 3,296 / max 11,486.
- flush~load1 r=+0,184; flush~cpu r=+0,335 (n=435; gần như 219: +0,191 / +0,338; 220: +0,211 / +0,339).
- Flush/tổng decode med 0,86 — flush vẫn chiếm áp đảo thời gian decode.
- Demux > 900 ms: 22 lần cộng dồn (220: 18); +4 mới đợt 221: a rebuild 916 ms, c rebuild 930 ms, long first 960 ms, long rebuild 1.315 ms.

## §6. Drift clusters — CHỈ CHẨN ĐOÁN, KHÔNG VERDICT (theo (j3)-217)

| Pass | Cụm (221) | Cụm (220) | Bối cảnh tải/decode |
|---|---|---|---|
| long | **44** | 28 | decode đầu 9,175 s; load1 5–8 trong lúc decode |
| a | **30** | 11 | decode đầu 6,800 s (load click 1,97); rebuild ph2 4 |
| b | **18** | 11 | decode đầu 4,561 s — nhanh nhất đợt |
| c | **24** | 17 | decode đầu 4,360 s; pha 2 rebuild dài nhất đợt 9,908 s |
| d | **27** | 22 | decode đầu 4,207 s; pha 1 max 10,247 s |
| **Tổng** | **143** | 89 | bundle md5 y hệt 214–220 (`15532c1a`) — code không đổi, số cụm tăng theo tải máy + độ chậm decode |

## §7. Re-decode pha 2

- [270,300] cùng trang: 221 **4/5 nhanh hơn** (chênh tổng: long −1,682 s, a +1,288 s, b −0,953 s, c −0,668 s, d −1,097 s; median 5 cặp mới −0,953 s). Cộng dồn 217+218+219+220+221: **25 cặp, 19/25 nhanh hơn** (220: 20 cặp, 15/20). Median/mean cộng dồn chưa tính lại ở đây (cần danh sách 15 cặp 217–219 từ log phân tích từng pass — T10 tính bổ sung nếu cần; median cộng dồn gần nhất đã tính là −0,847 s ở 220). Chênh flush lần 2 − lần 1: long −1,389 s, a +1,497 s, b −0,997 s, c −0,246 s, d −0,897 s — lần chậm a do cả flush (+1,497 s) lẫn demux tăng dù load1@end vọt 2,78 → 10,12.
- Pha 2 rebuilds: long 3 (6,622 / 6,278 / 6,108 s), a 4 (7,241 / 6,899 / 4,614 / 5,990 s), b 2 (6,909 / 7,307 s), c 3 (7,429 / 9,908 / 5,657 s), d 3 (6,507 / 7,918 / 5,683 s) — tất cả được preload 15–25 s bao phủ; dài nhất đợt pha 2 là c rebuild 9,908 s (flush 9,456 s) vs preload 25 s.

## §8. Luật cờ DECODE-MEASURING — thực thi ở 221 (theo (o2)-218)

Luật: luồng đo decode đặt file cờ `DECODE-MEASURING` trong hidden_files trước khi đo và gỡ sau khi xong; các luồng khác kiểm tra cờ trong cùng lệnh trước khi bắt đầu việc nặng và hoãn nếu cờ đang có.

- Thực thi: run script đặt cờ (`touch .../DECODE-MEASURING`) ngay trước khi launch probe và gỡ (`rm -f`) ngay sau khi probe xong. Tổng cộng **7 lần đặt/gỡ**: smoke 15:18:21–15:21:06; long 15:22:55–15:28:25; a att1 ~15:55:5x–~15:55:5x (chớp nhoáng — cờ chỉ tồn tại ~1 s, probe bị guard chặn ngay, xem §10); a att2 16:03:27–16:07:36; b 16:16:09–16:20:14; c 16:22:02–16:26:09; d 16:32:42–16:36:53.
- Kiểm chứng của P3-221: cờ **VẮNG MẶT** lúc 16:37:08Z (sau khi driver kết thúc 16:36:53Z — đã gỡ đúng) và lúc 16:44:37Z. Đối chiếu T4-221 (poller) thuộc T10/T4 — P3 không có số poller của mình đợt này.
- Lưu ý phương pháp (không phải vi phạm): probe teardown lag ~58–60 s sau khi ghi JSON (long: JSON 15:27 → exit 15:28:25; d: JSON 16:35 → exit 16:36:53) — `server.close()` chờ keep-alive; cờ DECODE-MEASURING ở lại trong lúc teardown nhưng không còn decode nào chạy — vô hại, ghi nhận để T10/T4 khỏi tưởng cờ kẹt.
- MỚI ở 221: run script chờ-W1 có thêm **sleep 10 s sau khi marker W1 vừa gỡ** (bài học P3 log 12:08:42Z đợt 220 — biên 2 s quá mong manh); run-long cũng đổi từ bỏ pass ngay sang chờ W1 tối đa 600 s (xem §13).

## §9. Boot #164 — suốt đợt đo, P3 mất 1 lần chạy suite do reboot giữa chừng

- Mở đợt lượt cron 21:35 +07 30/11/2026 (= 14:35:51Z): **boot #163** (btime 1796044288 = 13:11:28Z, boot_id `8219530e-4781-4feb-88f4-c27f9e887380` — khớp §14.2(p) aggregate-220 bản parent). **#163 CHẾT ~15:11:30Z (sống 7.202 s)** — P3 tự kiểm độc lập (btime 1796051490 sau reboot; T4-221 windows.md ghi nhận cùng mốc, cùng nguyên nhân "viết brief trước reboot" như F-220-T4-1).
- Boot mới **#164**: btime 1796051490 = 15:11:30Z, boot_id `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`. **Không có reboot nào nữa sau 15:11:30Z** (kiểm 16:37Z/16:44Z: boot_id vẫn `372a7f0b-...`).
- **Ghi boot từng phép đo:** tsc trên **#163** (15:10:22–15:10:47Z, exit 0 — code không đổi sau đó, bundle md5 giữ nguyên); suite lần 1 (7/17 file, exit 0) **bị reboot giết lúc ~15:11:30Z**; suite chạy lại ĐẦY ĐỦ trên **#164** (139/139 PASS, 15:14:13–15:16:23Z); smoke + long + a/b/c/d + phân tích — TẤT CẢ trên **#164**.
- **BUG probe `boot.num` hardcode ĐÃ SỬA từ 220, giữ ở 221:** `audio-probe-221.mjs` đọc `num` từ env `P221_BOOT_NUM` (run script truyền 164 sau khi P3 đổi mặc định 163 → 164 lúc 15:17Z; mặc định null nếu không truyền). Cả 6 JSON ghi `boot.num=164` ĐÚNG, `bootId`/`btime` khớp — bootId/btime vẫn là chuẩn.

## §10. W1 — tự kiểm đối chiếu quét mtime (bài học đợt 213; F-217-T4-1 đợt 217)

Cửa W1 đợt 221 (T4-221 `windows.md`, đã đóng cả 3, đều trên #164): **W1a 15:37:05–15:41:06Z; W1b 15:52:18–15:56:03Z; W1c 15:56:33–16:00:19Z**. Không còn W1-ACTIVE sau đợt (kiểm 16:37Z/16:44Z).

| Cửa | Tự kiểm P3 | Đối chiếu T4 (LIMITS T4-221 — chưa đóng lúc P3 viết; để T10 đối chiếu) |
|---|---|---|
| W1a | Pass a att1 đang WAIT (poll chỉ-đọc, `say()` ức chế ghi khi W1 mở); KHÔNG probe nào chạy trong cửa. **0 dòng** probe trong cửa. Dòng "da cho W1 xoa" ghi 15:41:23 — SAU khi marker gỡ 15:41:06 (phát hiện ~15:41:13 + chờ thêm 10 s theo bài học 220) — biên 17 s, không còn mong manh như 220. | (chờ T4-221) |
| W1b | **ỨNG VIÊN VI PHẠM NHẸ (F-221-P3-1 — để T10/parent phán):** vòng GOOD2 (kiểm lại load sau chờ-W1) KHÔNG kiểm W1 — tải dip xuống 0,59 lúc 15:55:36 nên GOOD2 đủ 3 lần tốt và launch probe att1 ~15:55:5x **TRONG W1b**. Guard W1 của probe chặn ngay (exit 3, 0 decode, 0 ghi âm, không JSON). Thao tác trong cửa chỉ có 3 thứ nhẹ: `touch DECODE-MEASURING` + 1 dòng guard trong probe-a log + `rm DECODE-MEASURING` (cờ tồn tại ~1 s). Dòng driver "normal-a att1 xong exit=3" bị `say()` nuốt vì W1 đang mở — điểm mù F-214-T4-4 (sự kiện chỉ còn trong probe log để T10 phán). | (chờ T4-221) |
| W1c | Pass a att2 đang GOOD2 (vòng lặp im lặng, không ghi gì); KHÔNG probe nào chạy trong cửa. Launch att2 16:03:27 — **188 s sau** khi marker gỡ 16:00:19. **0 dòng** probe trong cửa. Sạch. | (chờ T4-221) |

- Trước đợt: không có W1-ACTIVE lúc mở (kiểm 15:03:58Z); tsc/suite/smoke/long đều chạy ngoài mọi cửa W1 — sạch.
- P3 không ghi nhận luồng khác vi phạm luật cờ trong đợt này (không có việc nặng nào của luồng khác chồng lên cửa sổ decode của P3 mà P3 đo được; việc đối chiếu đầy đủ thuộc T10/T4).

## §11. Quan sát mới

1. **playFalse 0/6 pass — nợ (b)-220 ĐÃ HẾT** (220: 4 sự kiện, 3/5 pass chính). Không còn sự kiện nào ở ph≈270,5 hay bất kỳ ph nào; holdBranchRestart Δ=0 ở cả 6 pass; partialFail=0. Theo dõi tiếp ở 222; chưa đủ điều kiện đề xuất điều tra cơ chế hold-branch (ngưỡng đã đặt: ≥3 pass/đợt).
2. **rms=0 pha 1 QUAY LẠI: 3 pass × 1 mẫu đơn** (220: 0 pass) — long idx 989 (ctxT 26,552, ph 279,97), a idx 1791 (ctxT 50,672, ph 260,5), d idx 601 (ctxT 19,191, ph 290,2). Đều là mẫu đơn lẻ (wall 0 ms), (B) chuỗi ≥3 = 0 ở cả 5 pass, không kèm playFalse — artefact lấy mẫu tại thời điểm tick bị đói, như mẫu đơn pha 2 đợt 219. Không phải im lặng thật (sounding tiếp tục ngay sau mỗi mẫu).
3. **Smoke ở tải thấp cho decode đầu 4,267 s** (220: 15,037 s ở tải 9–12) — nợ (f)-220 ĐÃ HẾT phần smoke: chạy smoke lúc 15:18:21 ở load 1,46–1,68. Mọi rebuild pha 2 của smoke (4 rebuild, max 9,337 s) vẫn được preload 25 s bao phủ — 0 trượt ngay cả ở smoke.
4. **Probe teardown lag ~58–60 s sau khi ghi JSON** (xem §8) — `server.close()` chờ keep-alive; cờ ở lại trong lúc teardown nhưng không còn decode nào chạy.
5. **Đợt chậm nhưng J15 vẫn vững:** decode chậm nhất 11,231 s vẫn còn biên 13,769 s tới preload 25 s; biên hẹp nhất toàn đợt 5,162 s (long #9) — sàn 15 s chưa bao giờ bị chạm ở thước live.

## §12. Nợ cho đợt 222

- (a) F-217-P3-9: luật cờ DECODE-MEASURING đã được chấp nhận ở (o2)-218 và thực thi ở 219 + 220 + 221 (§8) — P3 coi như xong phần mình; điều phối/parent giữ luật trong brief các đợt sau.
- (b) Theo dõi playFalse ph≈270,5 (0/6 pass đợt này, sau 4 sự kiện đợt 220); nếu 222 vẫn 0 thì hạ mức theo dõi; nếu quay lại ≥3 pass thì đề xuất điều tra cơ chế hold-branch tại biên 270,5.
- (c) Sampler v2 + lỗ hổng GOOD2: (1) chờ quyết parent về sampler cho 222 (chấp nhận khoảng trống chẩn đoán, hoặc chạy đồng thời với probe 222 với trigger LIVE: P3 theo dõi DECODE-END trong lúc driver chạy — nếu ≥15% decode của 2 pass đầu có flush ≥ 6 s thì gắn sampler cho các pass còn lại); (2) **GOOD2 loop PHẢI kiểm W1 trước khi launch** (đã gây launch lọt W1b đợt này — F-221-P3-1); (3) dòng guard của probe cần ghi timestamp; (4) khôi phục script sampler (`concurrency*.py`) vào scratch P3 nếu parent ra lệnh chạy lại.
- (d) rms=0 pha 1: nợ 220 đã hết thì QUAY LẠI ở 221 (3 pass × 1 mẫu đơn). Theo dõi chung với (b); chỉ lo ngại nếu xuất hiện chuỗi ≥3 mẫu.
- (e) N11b: n=13, ĐẠT 11/13. Mẫu trip-thấp/click-cao vẫn nặng ở a/c/d (launch 0,53–1,03 → click 1,97–2,78) — chỉ b giữ được (0,62 → 1,08). P3-222 thử rút ngắn khoảng launch→click nếu được (ghi rõ nếu không làm được).
- (f) F-221-P3-1 (ứng viên vi phạm nhẹ W1b): chờ T10/parent phán — P3 đã tự báo đầy đủ ở §10 (launch ~15:55:5x trong W1b, guard chặn, 3 thao tác nhẹ trong cửa, dòng driver bị nuốt).

## §13. Hồ sơ + tệp

- Scratch: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round221-p3/` — scripts (`analyze221.py`, `r2p221.py`, `flush-pool221.py`, `jlive221.py`, `extract221.py`, `longA221-dive-221.mjs`, `run-all221.sh`, `run-normal-long221.sh`, `run-normal-once221-w1safe.sh`, `run-suite221.sh`), JSON probe (long/a/b/c/d + smoke), log probe (6), `analyze221-all.log`, `r2p221.log`, `flush-pool221.log`, `longA221-dive-*.log`, cluster JSON (5), `driver-221.log`, `suite221/` (17 log) + `suite221-run.log`.
- Probe: `~/workspace/repo-1/benchmarks/reverse221/audio-probe-221.mjs` (mới, copy từ `reverse220` — chỉ đổi thư mục ra round221-p3, tên file JSON, port/profile/env P221, W1 guard round221-t4; logic đo giữ nguyên; `boot.num` đọc từ env `P221_BOOT_NUM`; KHÔNG chạy sampler v2 kèm).
- Thay đổi script so với 220 (ghi rõ): (1) `run-normal-once221-w1safe.sh`: sau khi marker W1 gỡ, chờ thêm 10 s (bài học 220); (2) `run-normal-long221.sh`: gặp W1 lúc bắt đầu thì chờ tối đa 600 s thay vì bỏ pass ngay; (3) mặc định boot 163 → 164 sau reboot 15:11:30Z.
- Nguồn quyết: aggregate-220 bản PARENT 40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3` (đã kiểm size + md5 trên đĩa lúc ~15:00Z 30/11 — KHÔNG dùng bản §14.2 khác nếu có).
- T4-221 LIMITS + P4-221 LIMITS chưa đóng lúc P3-221 viết LIMITS này (đối chiếu §10 + §4 thuộc T10/P4).

## §14. VERDICT

**CHẤP NHẬN CÓ ĐIỀU KIỆN.** J15 giữ vững ở cả hai thước (live 35/35, offline 0/318, biên 3,391 s không đổi — dù đợt chậm nhất kể từ 219, biên hẹp nhất live còn 5,162 s); N11b có điểm mới b-221 (4,561 s, n 12 → 13, median 2,601 s, mean 3,811 s, ĐẠT 11/13); playFalse 0/6 pass (nợ (b)-220 đã hết); sampler v2 không chạy dù đợt vượt ngưỡng chậm (45% flush ≥ 6 s) — cửa sổ đồng thời đã đóng, script không còn, chỉ số đã chết (chờ quyết parent cho 222); rms=0 pha 1 quay lại ở 3 pass (mẫu đơn, không chuỗi); ứng viên vi phạm nhẹ W1b (F-221-P3-1 — launch att1 lọt W1b, guard chặn, 0 decode trong cửa). Điều kiện: nợ (a)–(f) ở §12 sang đợt 222.
