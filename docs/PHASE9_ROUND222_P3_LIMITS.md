# PHASE9_ROUND222_P3_LIMITS.md — P3 (REVERSE/J15): J15 + N11b 2 điểm mới + sampler v2 KHÔNG CHẠY theo LUẬT MỚI (early-rate 0% sau pass a) + playFalse quay lại ở 2 pass (ph≈270,5) + GOOD2 fix chặn W1c đúng luật

**Đợt 222 — Editing Core, đợt thứ 32 theo hướng mới (Audio Mixer). Mở lượt cron 00:35 +07 01/12/2026, run 235, trên boot #165.**
**tsc 18:06:49–18:07:44Z exit 0; suite 139/139 PASS (xong 18:10:08Z); smoke att1 bị W1a chặn 18:10:13Z (exit 3), chạy lại 18:12:12–18:15:10Z exit 0; driver 18:15:18–19:08:17Z, 5/5 pass OK att1; đóng cờ ~19:4xZ 30/11/2026 (trước hạn cờ ~20:00Z; hạn cứng 20:35:51Z). Tất cả trên boot #165 — không có reboot nào trong lúc đo.**
**Bundle: `index-B1Jbdgz2.js` — KHÔNG ĐỔI từ đợt 214 (mọi pass bundleBefore = bundleAfter).**
**Sàn J15: 15 s + hệ số 3× GIỮ NGUYÊN (theo (o1)-218). `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123 `apps/web/src/lib/reverseAudioWiring.ts`).**
**NGUỒN QUYẾT: aggregate-221 BẢN PARENT 49.381 B / md5 `4e2d74e6` (parent viết §14.2 trực tiếp lượt cron 00:35 +07 01/12 run 235; §14.2 SẠCH) + aggregate-220 BẢN A 40.370 B / md5 `82e10b4b` — cả hai đã kiểm size + md5 trên đĩa lúc 18:00Z, 18:28Z, 19:13Z (xem §13 nguồn gốc: hai aggregate BỊ VIẾT LẠI giữa lượt 18:08Z/18:11Z rồi KHÔI PHỤC 18:21Z về đúng bản brief; P3 kiểm §14.2(f) của cả hai bản 221 — luật sampler mới GIỐNG HỆT nhau nên quyết P3 không đổi).**

**VERDICT: CHẤP NHẬN CÓ ĐIỀU KIỆN** — J15 giữ vững (live 28/28, 0 trượt; offline 0/346, biên 3,391 s không đổi); N11b CÓ 2 điểm mới (c-222: 1,887 s; d-222: 2,851 s — n 13 → 15, median 2,610 s KHÔNG ĐỔI, mean 3,619 s, ĐẠT 13/15); sampler v2 KHÔNG CHẠY theo đúng LUẬT MỚI (f)-221 (early-rate sau pass a 0/15 = 0% ≤ 15% — quyết có bằng chứng, xem §5; full-round sau đó 0/33 xác nhận dự báo đúng); playFalse QUAY LẠI ở 2 pass (a pha 2 + c pha 1, cả hai đúng ph≈270,53 — biên 220); rms=0 pha 1 = 0 ở cả 6 pass (nợ (d)-221 ĐÃ HẾT); drift 94 cụm (chẩn đoán); W1: 0 vi phạm — GOOD2 fix (sửa F-221-P3-1) đã chặn W1c NGAY TRONG GOOD2 (dòng log 18:42:57, launch sau khi cửa đóng 45 s). Điều kiện: nợ (a)–(f) ở §12 sang đợt 223.

## §1. Kết quả chính (tóm tắt)

| Chỉ số | Đợt 222 | Đợt 221 | Ghi chú |
|---|---|---|---|
| J live (rebuild pha 1 được sàn bao phủ) | **28/28, 0 trượt** | 35/35 | long 8, a/b/c/d 5 mỗi pass (ít rebuild hơn 221: long 10, b/c 7) |
| J15 offline (pool 208–222) | **0/346 trượt** | 0/318 | biên nhỏ nhất khi ĐỦ = 3,391 s (KHÔNG ĐỔI) |
| Decode pha 1 dài nhất | 4,518 s (long #7) | 11,231 s (b #6) | đợt NHANH — tải thấp sau khi các luồng khác xong việc |
| Decode pha 2 dài nhất | 4,133 s (c rebuild) | 9,908 s (c rebuild) | xem §7 |
| N11b (loadPreClick < 1,2) | **2 điểm mới c-222 (1,887 s) + d-222 (2,851 s) — n 13 → 15, median 2,610 s, mean 3,619 s, ĐẠT 13/15** | n=13, ĐẠT 11/13 | median KHÔNG ĐỔI (2,610 s) |
| Sampler v2 | **KHÔNG chạy — ĐÚNG LUẬT MỚI (f)-221** | KHÔNG chạy (cửa sổ đã đóng) | early-rate sau pass a 0/15 = 0% ≤ 15% |
| Flush chậm (≥ 6 s) | **0/33 decode (0%)** | 27/60 (45%) | đợt nhanh nhất kể từ 220 (0/48) |
| RMS=0 sau tiếng đầu (pha 1) | (A)=0 ở cả 6 pass | (A)=1 ở long, a, d | nợ (d)-221 ĐÃ HẾT |
| PFR | **0/117 lần load** (cộng dồn) | 0/111 | 6 lần load mới, 0 partial fail |
| playFalse (Δ, mọi pha) | **1 ở pass a (pha 2) + 1 ở pass c (pha 1)** | 0 ở cả 6 pass | cả hai tại ph≈270,53 — xem §11 |
| Drift clusters (chẩn đoán, KHÔNG verdict) | long 36, a 15, b 14, c 11, d 18 (tổng 94) | tổng 143 | bundle md5 y hệt 214–221 — code không đổi |
| RE-DECODE [270,300] lần 2 nhanh hơn | **3/5** (median −126 ms) | 4/5 | cộng dồn 217–222: 30 cặp, 22/30 nhanh hơn |
| tsc / suite | **0 lỗi** / **139/139 PASS** | 0 / 139/139 | tsc + suite đều trên #165 |
| Smoke | PASS (18:12:07–18:15:10Z, #165) | PASS | decode đầu 3,030 s ở loadPreClick 6,48 |
| Driver | **5/5 pass OK att1** | 5/5 (a cần att2) | long + a/b/c/d, toàn bộ trên #165 |

## §2. J15 live — 5 pass, 28 rebuild pha 1, 0 trượt

Tất cả 5 pass chạy trên #165, att1 (không pass nào cần att2 — khác 221). Driver 18:15:18–19:08:17Z.

| Pass | Boot | Click (loadPreClick) | Decode đầu (flush) | Rebuild pha 1 (max) | Rebuild pha 2 (max) | Biên hẹp nhất pha 1 | RMS=0 pha 1 (A) | playFalse Δ (mọi pha) |
|---|---|---|---|---|---|---|---|---|
| long | #165 | 2,25 | 2,525 s (2,108) | 8 (4,518 s) | 2 (3,640 s) | **10,482 s** (#7: 4,518 s vs preload 15 s) | 0 | 0 |
| a | #165 | 1,32 | 2,397 s (2,105) | 5 (4,405 s) | 2 (2,819 s) | 10,595 s (#3: 4,405 s vs preload 15 s) | 0 | **1 (pha 2, ph 270,53)** |
| b | #165 | 2,81 | 2,905 s (2,409) | 5 (3,161 s) | 2 (3,200 s) | 11,839 s (#2: 3,161 s vs preload 15 s) | 0 | 0 |
| c | #165 | 0,50 | 1,887 s (1,509) | 5 (3,563 s) | 2 (4,133 s) | 11,437 s (#5: 3,563 s vs preload 15 s) | 0 | **1 (pha 1, ph 270,53)** |
| d | #165 | 0,82 | 2,851 s (1,794) | 5 (2,468 s) | 2 (2,182 s) | 12,532 s (#1: 2,468 s vs preload 15 s) | 0 | 0 |

- Tất cả 28 rebuild pha 1 đều có decode ≤ preload (sàn 15 s; decode pha 1 dài nhất đợt chỉ 4,518 s — biên hẹp nhất toàn đợt 10,482 s, rộng gấp đôi đợt 221 (5,162 s)). 0 trường hợp phân biệt ở pha 1.
- Pha 2: 10 rebuild + 5 redecode, tất cả được bao phủ (preload 15 s). Re-decode [270,300] lần 2: long −126 ms, a +287 ms, b −621 ms, c +720 ms, d −669 ms — lần 2 nhanh hơn ở 3/5 pass (xem §7).
- Ghi chú: pass a trip 18:32:14, vướng W1b (18:32:46–18:36:21) rồi W1c (18:39:06–18:42:42) trong GOOD2 — GOOD2 fix chặn đúng, launch 18:43:27 ở load 0,45/1,08 (xem §10). Pass b trip 18:49:23, launch 18:50:25. Pass c trip 18:57:22, launch 18:58:24. Pass d trip 19:03:20, launch 19:04:22. Xem §8/§10.

## §3. J15 offline — pool 208–222 (346 rebuild)

`r2p222.py` trên 65 file JSON (pool 208–222, 346 rebuild = 318 cũ + 28 mới; smoke/hog/starved đã loại):

| Ứng viên | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|
| A-R2-gốc | 15/346 | 0,188 s |
| B-2max3+1 | 4/346 | 0,453 s |
| C-2med3+1 | 8/346 | 0,703 s |
| D-sàn12 | 0/346 | 0,391 s |
| E-sàn75pct-max | 13/346 | 0,107 s |
| F-2max5+1 | 4/346 | 0,453 s |
| G-B+sàn75pct | 4/346 | 0,453 s |
| H-2.5x+1 | 7/346 | 0,438 s |
| I-3x+1 | 4/346 | 0,226 s |
| J-max(12,3x+1) | 0/346 | 1,016 s |
| **J15-max(15,3x+1)** | **0/346** | **3,391 s (KHÔNG ĐỔI từ 217)** |

- Vọt decode sau/trước (346 cặp kề): max **6,61×** (không đổi — 213-a #2: 1,013 s → 6,691 s); >2×: 23 cặp (221: 21 — **+2 mới: 222-a #3: 2,124 s → 4,405 s = 2,07×** và **222-c #5: 1,540 s → 3,563 s = 2,31×**, cả hai trong khoảng 2–3×); >3×: 6; >4×: 2; **>7,5×: 0** (vạch cảnh báo (o2)-213 chưa chạm).
- J15 > 15 s: **166 rebuild** (KHÔNG ĐỔI — 0 mới, do đợt này không có decode-trước nào > 4,667 s); 4 trường hợp phân biệt thật (decode sau > 15 s) — KHÔNG ĐỔI, vẫn chỉ 4 trường hợp của 209-long.
- Trượt mới: **0 ở mọi ứng viên** (số trượt giữ nguyên từng ứng viên so với 221). J15 vẫn 0 trượt.
- Kiểm chéo: 28 rebuild mới của 222 đều được bao phủ ở thước live (0 TRƯỢT trong `jlive222.log`) và tổng pool 346 = 318 + 28 khớp từng số; số file 65 = 60 (208–221) + 5 mới (smoke đã loại ở cả hai thước).

## §4. N11b — 2 ĐIỂM MỚI c-222 + d-222 (n 13 → 15)

| Pass | Boot | Trip (giữ 3 lần) | Launch load1 | Click load1 (loadPreClick) | Decode đầu | Tính N11b? |
|---|---|---|---|---|---|---|
| long | #165 | — (không tính) | 2,46 | 2,25 | 2,525 s | Không (long không tính) |
| a | #165 | 18:32:14 (0,85/1,96), launch sau W1b+W1c 18:43:27 | 0,45 | **1,32** | 2,397 s | Không (≥ 1,2) |
| b | #165 | 18:49:23, kiểm lại 18:49:55 (0,58/1,82) | 0,50 | **2,81** | 2,905 s | Không (≥ 1,2) |
| c | #165 | 18:57:22, kiểm lại 18:57:54 (0,29/1,78) | 0,47 | **0,50** | 1,887 s | **CÓ — điểm mới 1,887 s** |
| d | #165 | 19:03:20, kiểm lại 19:03:52 (0,37/1,74) | 0,22 | **0,82** | 2,851 s | **CÓ — điểm mới 2,851 s** |

Phân phối n=15 = n=13 cũ + 2 điểm mới (s): 1,296 / **1,887** / 1,907 / 2,193 / 2,473 / 2,475 / 2,592 / **2,610** / **2,851** / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
**Median 2,610 s (KHÔNG ĐỔI); mean 3,619 s; ĐẠT 13/15** (≤ 5 s; chỉ 6,734 s và 8,874 s trượt) — để P4-222 đối chiếu từng số (P4-222 chưa đóng lúc P3 viết LIMITS này).

- c-222 là điểm N11b tốt thứ 2 từ trước tới nay (chỉ sau a-218 0,48 về click — 0,50): launch 0,47 → click 0,50 — khoảng launch→click giữ được tải thấp lần thứ 3 liên tiếp (sau b-220, b-221). d-222 cũng giữ được (0,22 → 0,82).
- Mẫu trip-thấp/click-cao vẫn nặng ở a/b: a launch 0,45 → click 1,32 (W1b+W1c kéo dài khoảng launch→click 11 phút — trip 18:32:14 mà launch 18:43:27); b launch 0,50 → click 2,81 (lệch lớn nhất đợt, +2,31). Khoảng trống launch→click (Chrome khởi động) vẫn đẩy load lên 1,3–2,8 khi không giữ được như c/d.
- Ghi chú phương pháp (trung thực): P3-222 KHÔNG báo thuoc1/thuoc2 (click→loaded/decode) như P3-221 §4 — P3 không tái hiện được công thức thuoc1 của 221 từ các trường JSON (clickPerfT→first-loaded chỉ ra ~3,3 s, không phải ~10,7 s như 221 ghi); giá trị N11b (decode đầu) không phụ thuộc thuoc nên không ảnh hưởng quyết; P4-222 đối chiếu N11b độc lập.

## §5. Sampler v2 — KHÔNG CHẠY, ĐÚNG LUẬT MỚI (f)-221 (early-rate 0% sau pass a)

Theo quyết (f)-221 (parent CHẤP NHẬN đề xuất T10): giữ luật "chỉ chạy khi đợt chậm bất thường" NHƯNG đo tỉ lệ flush chậm SỚM (ngay sau pass a, trước khi probe xong); nếu tỉ lệ sau pass a đã vượt 15% thì chạy sampler v2 ngay trong đợt đó. P3-222 thực hiện đúng luật:

- **Early-rate sau pass a (18:48:48Z, ngay sau khi JSON pass a ghi xong 18:46Z, trước khi pass b chạy): 0/15 = 0,0%** — 15 decode pha 1 của long (9: flush max 4,137 ms) + a (6: flush max 4,041 ms), 0 decode có flush ≥ 6 s. **QUYẾT: KHÔNG chạy sampler v2** (0% ≤ 15%). Cờ `SAMPLER222-ON` KHÔNG được tạo (kiểm 18:48Z: không tồn tại) — các run script b/c/d vì vậy không gắn sampler.
- **Full-round xác nhận dự báo đúng: 0/33 decode pha 1 có flush ≥ 6 s** (flush med 2,105 / mean 2,235 / max 4,137 ms — xem chi tiết dưới). Đợt NHANH, ngược hẳn 221 (45%).
- Luật mới đã chứng minh được giá trị ở cả hai hướng: 221 (45%, tiếc là đo muộn nên không chạy được) → 222 đo sớm và quyết KHÔNG chạy có căn cứ, tiết kiệm 3 pass sampler mà không mất chẩn đoán nào (đợt nhanh thì sampler cũng không có gì để giải thích).
- `flush-pool222.py` mục sampler: conc222-* n=0 mẫu cả 5 pass ("không tính") — đúng theo quyết, không phải thiếu dữ liệu. Script sampler `concurrency222.py` đã khôi phục từ `concurrency219.py` vào scratch P3 (sẵn sàng nếu luật kích hoạt ở đợt sau).

Chi tiết flush pool 208–222 (n=338 pha 1, 65 file):
- Lần đầu med 3,414 / mean 3,648 / max 12,685; rebuild pha 1 med 3,676 / mean 4,400 / max 12,506; tất cả pha 1 med 3,597 / mean 4,295 / max 12,685. Re-decode pha 2 (n=42) med 2,420 / mean 3,124 / max 11,486.
- flush~load1 r=+0,205; flush~cpu r=+0,315 (n=483; gần như 219: +0,191 / +0,338; 220: +0,211 / +0,339; 221: +0,184 / +0,335 — tương quan ổn định qua 4 đợt).
- Flush/tổng decode med 0,85 — flush vẫn chiếm áp đảo thời gian decode.
- Demux > 900 ms: 22 lần cộng dồn (KHÔNG ĐỔI so với 221); **+0 mới đợt 222** (demux max đợt này 677 ms ở c redecode).

## §6. Drift clusters — CHỈ CHẨN ĐOÁN, KHÔNG VERDICT (theo (j3)-217)

| Pass | Cụm (222) | Cụm (221) | Bối cảnh tải/decode |
|---|---|---|---|
| long | **36** | 44 | decode đầu 2,525 s; load1 2–7 trong lúc decode |
| a | **15** | 30 | decode đầu 2,397 s (load click 1,32) |
| b | **14** | 18 | decode đầu 2,905 s — click cao nhất đợt (2,81) |
| c | **11** | 24 | decode đầu 1,887 s — nhanh nhất đợt |
| d | **18** | 27 | decode đầu 2,851 s; pha 1 max 2,851 s |
| **Tổng** | **94** | 143 | bundle md5 y hệt 214–221 (`15532c1a` — xem §13) — code không đổi, số cụm giảm theo độ nhanh của đợt |

## §7. Re-decode pha 2

- [270,300] cùng trang: 222 **3/5 nhanh hơn** (chênh tổng: long −126 ms, a +287 ms, b −621 ms, c +720 ms, d −669 ms; median 5 cặp mới −126 ms). Cộng dồn 217+218+219+220+221+222: **30 cặp, 22/30 nhanh hơn** (221: 25 cặp, 19/25). Chênh flush lần 2 − lần 1: long −100 ms, a −76 ms, b −615 ms, c +310 ms, d −204 ms — lần chậm a do demux tăng (176 → 367 ms) dù flush giảm; lần chậm c do cả flush (+310 ms) lẫn demux (290 → 677 ms) dù load1@end chỉ 4,56.
- Pha 2 rebuilds: long 2 (3,640 / 3,548 s), a 2 (2,819 / 1,977 s — max 2,819 s), b 2 (3,200 / 2,284 s), c 2 (4,133 / 2,772 s), d 2 (2,182 / 1,879 s) — tất cả được preload 15 s bao phủ; dài nhất đợt pha 2 là c rebuild 4,133 s (flush 3,735 s) vs preload 15 s.

## §8. Luật cờ DECODE-MEASURING — thực thi ở 222 (theo (o2)-218)

Luật: luồng đo decode đặt file cờ `DECODE-MEASURING` trong hidden_files trước khi đo và gỡ sau khi xong; các luồng khác kiểm tra cờ trong cùng lệnh trước khi bắt đầu việc nặng và hoãn nếu cờ đang có.

- Thực thi: run script đặt cờ (`touch .../DECODE-MEASURING`) ngay trước khi launch probe và gỡ (`rm -f`) ngay sau khi probe xong. Tổng cộng **6 lần đặt/gỡ**: smoke 18:12:12–18:15:10; long 18:15:18–18:20:28; a 18:43:27–18:47:23; b 18:50:25–18:54:22; c 18:58:24–19:02:19; d 19:04:22–19:08:17.
- Kiểm chứng của P3-222: cờ **VẮNG MẶT** lúc 19:08:38Z (sau khi driver kết thúc 19:08:17Z — đã gỡ đúng) và lúc 19:13Z. Đối chiếu T4-222 (poller) thuộc T10/T4 — P3 không có số poller của mình đợt này.
- Lưu ý phương pháp (không phải vi phạm): probe teardown lag ~58–83 s sau khi ghi JSON (long: JSON 18:19 → exit 18:20:28; a: JSON 18:46 → exit 18:47:23; d: JSON 19:07 → exit 19:08:17) — `server.close()` chờ keep-alive; cờ DECODE-MEASURING ở lại trong lúc teardown nhưng không còn decode nào chạy — vô hại, ghi nhận để T10/T4 khỏi tưởng cờ kẹt.
- MỚI ở 222: run script chờ-W1 có thêm **kiểm W1 trong vòng GOOD2 + kiểm lần cuối ngay trước launch** (sửa F-221-P3-1 — xem §10); probe guard có timestamp (nợ §12(c)-221 item 3 — đã làm).

## §9. Boot #165 — suốt đợt đo, KHÔNG reboot nào trong lúc P3 làm việc

- Mở đợt lượt cron 00:35 +07 01/12/2026 (= 17:35:51Z): **boot #165** (btime 1796058988 = 17:16:28Z, boot_id `0c135246-7391-4d63-b2f2-0036f5902006` — khớp (s)-221 bản parent; reboot đã được parent xác minh độc lập bằng 3 nguồn). **#164 chết ~17:16:28Z (sống ~7.498 s)**.
- **Không có reboot nào sau 17:16:28Z** (kiểm 18:00Z/18:15Z/19:08Z/19:13Z: boot_id vẫn `0c135246-...`).
- **Ghi boot từng phép đo:** tsc + suite + smoke + long + a/b/c/d + phân tích — **TẤT CẢ trên #165** (khác 221: tsc trên #163, suite chạy lại sau reboot). `boot.num=165` trong cả 6 JSON ĐÚNG, `bootId`/`btime` khớp — bootId/btime vẫn là chuẩn.

## §10. W1 — tự kiểm đối chiếu quét mtime (bài học đợt 213; F-217-T4-1 đợt 217)

Cửa W1 đợt 222 (T4-222 `windows.md`, đã đóng cả 3, đều trên #165): **W1a 18:07:53–18:11:53Z; W1b 18:32:46–18:36:21Z; W1c 18:39:06–18:42:42Z**. Không còn W1-ACTIVE sau đợt (kiểm 19:08Z/19:13Z).

| Cửa | Tự kiểm P3 | Đối chiếu T4 (LIMITS T4-222 — đã có file nhưng chưa .done lúc P3 viết; để T10 đối chiếu) |
|---|---|---|
| W1a | Smoke att1 bị gate chặn 18:10:13Z (exit 3, không probe nào chạy). Smoke chạy lại 18:12:12 — **19 s sau** khi marker gỡ 18:11:53 (chờ thêm 10 s theo bài học 220 + 9 s). **0 dòng** probe trong cửa. Sạch. | (chờ T4-222) |
| W1b | Pass a đang WAIT (trip đã giữ good 1/3 lúc 18:32:29; W1b mở 18:32:46 — 17 s sau). Các poll trong cửa bị `say()` ức chế (không ghi) — điểm mù ghi nhận, KHÔNG phải vi phạm: trip chỉ đếm load, không launch gì trong cửa. Script chờ W1 xóa + 10 s → 18:36:36 rồi mới vào GOOD2. **0 decode nào chạy trong cửa.** | (chờ T4-222) |
| W1c | **GOOD2 FIX ĐÃ CHẶN ĐÚNG (sửa F-221-P3-1):** W1c mở 18:39:06 NGAY GIỮA vòng GOOD2 của pass a (GOOD2 bắt đầu ~18:36:36 sau W1b). Vòng GOOD2 mới KIỂM W1 mỗi lần poll — phát hiện, chờ xóa + 10 s, reset GOOD2 (dòng log 18:42:57 "W1 mo giua GOOD2 — da cho xoa + 10 s, reset GOOD2, kiem lai load"). Launch att1 18:43:27 — **45 s sau** khi marker gỡ 18:42:42, ở load 0,45/1,08. **0 decode nào chạy trong cửa. KHÔNG near-miss nào đợt này.** | (chờ T4-222) |

- Trước đợt: không có W1-ACTIVE lúc mở (kiểm 18:00Z); tsc/suite đều chạy ngoài mọi cửa W1 — sạch.
- P3 không ghi nhận luồng khác vi phạm luật cờ trong đợt này (không có việc nặng nào của luồng khác chồng lên cửa sổ decode của P3 mà P3 đo được; việc đối chiếu đầy đủ thuộc T10/T4).
- **Kết luận W1 của P3: 0 VI PHẠM, 0 NEAR-MISS.** F-221-P3-1 đã được sửa đúng chỗ và chứng minh bằng thực nghiệm sống (W1c mở giữa GOOD2 nhưng không lọt launch nào).

## §11. Quan sát mới

1. **playFalse QUAY LẠI ở 2 pass — đúng ph≈270,53 cả hai lần** (a pha 2: idx 1745, ctxT 118,271; c pha 1: idx 1571, ctxT 34,781; holdBranchRestart Δ=1 ở cả hai pass). Ngưỡng đã đặt ở (b)-221: nếu ≥3 pass/đợt thì đề xuất điều tra cơ chế hold-branch tại biên 270,5 — đợt này 2/5 pass nên CHƯA đủ ngưỡng, nhưng đây là lần thứ 2 trong 3 đợt có sự kiện tại đúng biên này (220: 4 sự kiện/3 pass; 221: 0; 222: 2 sự kiện/2 pass). Theo dõi tiếp ở 223; nếu 223 cũng ≥2 pass thì đề xuất hạ ngưỡng điều tra xuống 2 pass/đợt.
2. **rms=0 pha 1 = 0 ở cả 6 pass — nợ (d)-221 ĐÃ HẾT** (221: 3 pass × 1 mẫu đơn). Không còn mẫu đơn nào sau tiếng đầu ở bất kỳ pass nào; (B) chuỗi ≥3 = 0 ở cả 6 pass.
3. **Đợt NHANH nhưng J15 vẫn vững:** decode pha 1 dài nhất chỉ 4,518 s (221: 11,231 s); flush max 4,137 ms; 0/33 flush ≥ 6 s — early-rate 0% sau pass a dự báo đúng toàn đợt. Biên hẹp nhất live 10,482 s (gấp đôi 221).
4. **N11b: c giữ click 0,50 từ launch 0,47** — lần thứ 3 liên tiếp có pass giữ được tải thấp qua khoảng launch→click (b-220, b-221, c-222); d cũng giữ được (0,22 → 0,82). Ngược lại b lệch +2,31 (0,50 → 2,81) — khoảng launch→click vẫn là biến số lớn nhất của N11b, không phải trip.
5. **Smoke ở tải cao vẫn nhanh:** decode đầu 3,030 s ở loadPreClick 6,48 (221: 4,267 s ở tải 1,46–1,68) — tải cao không làm chậm decode đầu đợt này; mọi rebuild pha 2 của smoke (max 3,697 s) vẫn được preload 15 s bao phủ.

## §12. Nợ cho đợt 223

- (a) F-217-P3-9: luật cờ DECODE-MEASURING đã được chấp nhận ở (o2)-218 và thực thi ở 219 + 220 + 221 + 222 (§8) — P3 coi như xong phần mình; điều phối/parent giữ luật trong brief các đợt sau.
- (b) Theo dõi playFalse ph≈270,5 (2/5 pass đợt này: a pha 2, c pha 1 — sau 0/6 pass đợt 221 và 4 sự kiện/3 pass đợt 220); nếu 223 vẫn ≥2 pass thì đề xuất hạ ngưỡng điều tra cơ chế hold-branch xuống 2 pass/đợt (ngưỡng hiện tại: ≥3 pass/đợt).
- (c) Sampler v2 + luật mới (f)-221: luật early-rate đã chứng minh đúng ở 222 (0% sau pass a → 0% full-round). GIỮ NGUYÊN luật cho 223 (đo sau pass a, ngưỡng 15%). Script `concurrency222.py` đã khôi phục sẵn trong scratch P3; cờ `SAMPLER222-ON` chỉ bật khi early-rate vượt 15%.
- (d) rms=0 pha 1: nợ 221 ĐÃ HẾT (0/6 pass). Theo dõi chung với (b); chỉ lo ngại nếu xuất hiện chuỗi ≥3 mẫu.
- (e) N11b: n=15, ĐẠT 13/15. Mẫu trip-thấp/click-cao vẫn nặng ở a/b (launch 0,45–0,50 → click 1,32–2,81) — chỉ c/d giữ được (0,47→0,50; 0,22→0,82). P3-223 thử rút ngắn khoảng launch→click nếu được (ghi rõ nếu không làm được). Thuoc1/thuoc2: P3-222 không báo (không tái hiện được công thức 221 — xem §4).
- (f) Nguồn gốc aggregate: trong lúc P3 làm việc, aggregate-220 bị viết lại thành bản B (42.230 B / `708fef18`) lúc ~18:08Z và aggregate-221 thành 51.576 B / `0258e7a2` lúc ~18:11Z; cả hai được KHÔI PHỤC lúc 18:21Z về đúng bản brief (220: 40.370 B / `82e10b4b`; 221: 49.381 B / `4e2d74e6`). P3 kiểm md5 tại 18:00Z (khớp brief), 18:18Z (đã bị viết lại — theo luật brief, DỪNG trích dẫn aggregate-220 lúc đó), 18:28Z + 19:13Z (đã khôi phục, khớp brief). Các quyết P3 dùng — luật sampler mới (f)-221 + N11b median 2,610 s — GIỐNG HỆT trong cả hai bản aggregate-221 (P3 đã đọc §14.2(f) của bản 0258e7a2 lúc 18:18Z) nên không ảnh hưởng kết quả đo. T10/parent phán nguồn gốc; MEMORY.md cũng bị viết lại trong lúc này với narrative ngược (đợt 221 ghi thành "điền sẵn lần 28, parent 51.576 B") — P3 chỉ tin số đo trên đĩa + brief, không tin narrative trong file.

## §13. Hồ sơ + tệp

- Scratch: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round222-p3/` — scripts (`analyze222.py`, `r2p222.py`, `flush-pool222.py`, `jlive222.py`, `extract222.py`, `early-rate222.py`, `concurrency222.py`, `longA222-dive-222.mjs`, `run-all222.sh`, `run-normal-long222.sh`, `run-normal-once222-w1safe.sh`, `run-suite222.sh`, `run-smoke222.sh`), JSON probe (long/a/b/c/d + smoke), log probe (6), `analyze222-all.log`, `r2p222.log`, `flush-pool222.log`, `jlive222.log`, `extract222.log`, `longA222-dive-*.log`, cluster JSON (5), `driver-222.log` + `driver-222.out`, `suite222/` (17 log) + `suite222-run.log`.
- Probe: `~/workspace/repo-1/benchmarks/reverse222/audio-probe-222.mjs` (mới, copy từ `reverse221` — chỉ đổi thư mục ra round222-p3, tên file JSON, port/profile/env P222, W1 guard round222-t4, boot mặc định 165; logic đo giữ nguyên; `boot.num` đọc từ env `P222_BOOT_NUM`; guard W1 có timestamp; KHÔNG chạy sampler v2 kèm trừ khi có cờ SAMPLER222-ON).
- Thay đổi script so với 221 (ghi rõ): (1) `run-normal-once222-w1safe.sh`: vòng GOOD2 KIỂM W1 mỗi lần poll + kiểm lần cuối ngay trước launch (sửa F-221-P3-1); (2) cả hai run script: sampler v2 CHỈ chạy khi có cờ `SAMPLER222-ON` (luật mới (f)-221); (3) `concurrency222.py` khôi phục từ `concurrency219.py`; (4) `early-rate222.py` mới (đo tỉ lệ flush chậm sau pass a); (5) `run-smoke222.sh` mới (tách smoke thành script riêng, gate W1).
- Nguồn quyết: aggregate-221 bản PARENT 49.381 B / md5 `4e2d74e6` + aggregate-220 bản A 40.370 B / md5 `82e10b4b` (đã kiểm size + md5 trên đĩa lúc 18:00Z, 18:28Z, 19:13Z — xem §12(f) về lần viết lại giữa lượt).
- T4-222 LIMITS đã có file nhưng chưa .done lúc P3-222 viết LIMITS này (đối chiếu §10 thuộc T10); P4-222 LIMITS chưa đóng lúc P3 viết (đối chiếu §4 thuộc P4/T10).

## §14. VERDICT

**CHẤP NHẬN CÓ ĐIỀU KIỆN.** J15 giữ vững ở cả hai thước (live 28/28, offline 0/346, biên 3,391 s không đổi — đợt nhanh nhất kể từ 220, biên hẹp nhất live 10,482 s); N11b có 2 điểm mới (c-222: 1,887 s; d-222: 2,851 s; n 13 → 15, median 2,610 s KHÔNG ĐỔI, mean 3,619 s, ĐẠT 13/15); playFalse quay lại ở 2 pass (a pha 2 + c pha 1, cả hai tại ph≈270,53); rms=0 pha 1 = 0 ở cả 6 pass (nợ (d)-221 đã hết); sampler v2 không chạy — ĐÚNG LUẬT MỚI (early-rate sau pass a 0/15 = 0% ≤ 15%, full-round 0/33 xác nhận); W1: 0 vi phạm, 0 near-miss (GOOD2 fix chặn W1c đúng luật). Điều kiện: nợ (a)–(f) ở §12 sang đợt 223.
