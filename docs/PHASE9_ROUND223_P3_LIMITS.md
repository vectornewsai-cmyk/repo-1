# PHASE9_ROUND223_P3_LIMITS.md — P3 (REVERSE/J15): J15 + N11b 3 điểm mới (median ĐỔI 2,610 → 2,601 s) + sampler v2 KHÔNG CHẠY theo LUẬT MỚI (early-rate 6,7% sau pass a) + playFalse 0/6 pass (đứt chuỗi 222) + flush chậm đầu tiên kể từ 221 (long #3)

**Đợt 223 — Editing Core, đợt thứ 33 theo hướng mới (Audio Mixer). Mở lượt cron 03:35 +07 01/12/2026, run 236, trên boot #167 (reboot #166 → #167 lúc 21:17:46Z, 14 s sau khi parent đóng §14.2-222 — xem §9).**
**tsc 21:23:46–21:24:46Z exit 0; suite 139/139 PASS (21:24:51–21:27:14Z); smoke att1 21:27–21:30:28Z exit 0; driver 21:30:47–22:31:50Z, 5/5 pass OK att1; đóng cờ ~22:4xZ 30/11/2026 (trước hạn cờ ~23:00Z; hạn cứng 23:35:51Z). Tất cả trên boot #167 — không có reboot nào trong lúc đo.**
**Bundle: `index-B1Jbdgz2.js` — KHÔNG ĐỔI từ đợt 214 (mọi pass bundleBefore = bundleAfter).**
**Sàn J15: 15 s + hệ số 3× GIỮ NGUYÊN (theo (o1)-218). `REVERSED_AUDIO_WINDOW_PRELOAD_MIN_SEC = 15` (dòng 123 `apps/web/src/lib/reverseAudioWiring.ts`).**
**NGUỒN QUYẾT: aggregate-222 BẢN PARENT 47.705 B / md5 `1f78e6ba` (parent viết §14.2 trực tiếp 21:17:32Z lượt đóng 222) + aggregate-221 49.381 B / md5 `4e2d74e6` + aggregate-220 40.370 B / md5 `82e10b4b` + GAP §150 1.509.298 B / md5 `fd26d473` (T01-223 viết — xem §12(f)). Cả ba aggregate đã kiểm size + md5 trên đĩa lúc 21:22Z, 21:30Z, 22:37Z — KHỚP TỪNG SỐ, ỔN ĐỊNH suốt lượt. TUYỆT ĐỐI KHÔNG dùng `hidden_files/round222-parent-verify/` làm nguồn.**

**VERDICT: CHẤP NHẬN CÓ ĐIỀU KIỆN** — J15 giữ vững (live 28/28, 0 trượt; offline 0/374, biên 3,391 s không đổi); N11b CÓ 3 điểm mới (b-223: 2,640 s; c-223: 2,277 s; d-223: 1,988 s — n 15 → 18, **median 2,610 → 2,601 s (ĐỔI lần đầu kể từ khi n=13)**, mean 3,619 → 3,400 s, ĐẠT 16/18); sampler v2 KHÔNG CHẠY theo đúng LUẬT MỚI (f)-221 (early-rate sau pass a 1/15 = 6,7% ≤ 15% — quyết có bằng chứng, xem §5; full-round 1/33 flush ≥ 6 s); playFalse **0 ở cả 6 pass** (đứt chuỗi 2 pass của 222 — đề xuất hạ ngưỡng điều tra ở (b)-222 KHÔNG kích hoạt); rms=0 pha 1 = 0 ở cả 6 pass; drift 82 cụm (chẩn đoán); W1: 0 vi phạm, 0 near-miss. Điều kiện: nợ (a)–(f) ở §12 sang đợt 224.

## §1. Kết quả chính (tóm tắt)

| Chỉ số | Đợt 223 | Đợt 222 | Ghi chú |
|---|---|---|---|
| J live (rebuild pha 1 được sàn bao phủ) | **28/28, 0 trượt** | 28/28 | long 8, a/b/c/d 5 mỗi pass |
| J15 offline (pool 208–223) | **0/374 trượt** | 0/346 | biên nhỏ nhất khi ĐỦ = 3,391 s (KHÔNG ĐỔI) |
| Decode pha 1 dài nhất | 8,817 s (long #3) | 4,518 s (long #7) | flush 7,916 ms — flush chậm đầu tiên kể từ 221 |
| Decode pha 2 dài nhất | 5,311 s (long redecode) | 4,133 s (c rebuild) | xem §7 |
| N11b (loadPreClick < 1,2) | **3 điểm mới b-223 (2,640 s) + c-223 (2,277 s) + d-223 (1,988 s) — n 15 → 18, median 2,601 s, mean 3,400 s, ĐẠT 16/18** | n=15, ĐẠT 13/15 | median ĐỔI 2,610 → 2,601 s |
| Sampler v2 | **KHÔNG chạy — ĐÚNG LUẬT MỚI (f)-221** | KHÔNG chạy (early-rate 0%) | early-rate sau pass a 1/15 = 6,7% ≤ 15% |
| Flush chậm (≥ 6 s) | **1/33 decode pha 1 (3,0%); 1/48 mọi pha (2,1%)** | 0/33; 0/48 | chỉ long #3 (xem §5) |
| RMS=0 sau tiếng đầu (pha 1) | (A)=0 ở cả 6 pass | (A)=0 ở cả 6 pass | nợ (d)-221 đã hết từ 222, tiếp tục giữ |
| PFR | **0/123 lần load** (cộng dồn) | 0/117 | 6 lần load mới, 0 partial fail |
| playFalse (Δ, mọi pha) | **0 ở cả 6 pass** | 1 ở pass a + 1 ở pass c | đứt chuỗi 222 — xem §11 |
| Drift clusters (chẩn đoán, KHÔNG verdict) | long 27, a 15, b 8, c 19, d 13 (tổng 82) | tổng 94 | bundle md5 y hệt 214–222 — code không đổi |
| RE-DECODE [270,300] lần 2 nhanh hơn | **2/5** (median +101 ms) | 3/5 | cộng dồn 217–223: 35 cặp, 24/35 nhanh hơn |
| tsc / suite | **0 lỗi** / **139/139 PASS** | 0 / 139/139 | tsc + suite đều trên #167 |
| Smoke | PASS (21:27–21:30:28Z, #167) | PASS | decode đầu 6,537 s ở loadPreClick 11,15 |
| Driver | **5/5 pass OK att1** | 5/5 att1 | long + a/b/c/d, toàn bộ trên #167 |

## §2. J15 live — 5 pass, 28 rebuild pha 1, 0 trượt

Tất cả 5 pass chạy trên #167, att1 (không pass nào cần att2). Driver 21:30:47–22:31:50Z.

| Pass | Boot | Click (loadPreClick) | Decode đầu (flush) | Rebuild pha 1 (max) | Rebuild pha 2 (max) | Biên hẹp nhất pha 1 | RMS=0 pha 1 (A) | playFalse Δ (mọi pha) |
|---|---|---|---|---|---|---|---|---|
| long | #167 | 2,86 | 3,324 s (2,748) | 8 (8,817 s) | 2 (4,721 s; redecode 5,311 s) | **6,183 s** (#3: 8,817 s vs preload 15 s) | 0 | 0 |
| a | #167 | 1,70 | 2,229 s (1,834) | 5 (3,413 s) | 2 (3,628 s) | 11,587 s (#1: 3,413 s vs preload 15 s) | 0 | 0 |
| b | #167 | 0,89 | 2,640 s (2,175) | 5 (2,871 s) | 2 (2,719 s) | 12,129 s (#1: 2,871 s vs preload 15 s) | 0 | 0 |
| c | #167 | 0,35 | 2,277 s (1,631) | 5 (4,008 s) | 2 (3,832 s) | 10,992 s (#1: 4,008 s vs preload 15 s) | 0 | 0 |
| d | #167 | 0,20 | 1,988 s (1,599) | 5 (2,618 s) | 2 (2,201 s) | 12,382 s (#1: 2,618 s vs preload 15 s) | 0 | 0 |

- Tất cả 28 rebuild pha 1 đều có decode ≤ preload (sàn 15 s; decode pha 1 dài nhất đợt 8,817 s — biên hẹp nhất toàn đợt 6,183 s, hẹp hơn 222 (10,482 s) do long #3 chạy lúc tải cao). 0 trường hợp phân biệt ở pha 1.
- Pha 2: 10 rebuild + 5 redecode, tất cả được bao phủ (preload 15 s). Re-decode [270,300] lần 2: long +1,987 ms, a +101 ms, b −912 ms, c −327 ms, d +199 ms — lần 2 nhanh hơn ở 2/5 pass (xem §7).
- Ghi chú: pass a KHÔNG trip (chờ 900 s, best-effort 21:50:55; GOOD2 launch 22:05:41 ở load 0,62/1,75 — xem §4/§10). Pass b trip 22:13:07, launch 22:14:09. Pass c trip 22:19:51, launch 22:20:53. Pass d trip 22:26:52, launch 22:27:54. Xem §8/§10.

## §3. J15 offline — pool 208–223 (374 rebuild)

`r2p223.py` trên 70 file JSON (pool 208–223, 374 rebuild = 346 cũ + 28 mới; smoke/hog/starved đã loại):

| Ứng viên | Trượt | Biên nhỏ nhất khi ĐỦ |
|---|---|---|
| A-R2-gốc | 15/374 | 0,188 s |
| B-2max3+1 | 4/374 | 0,453 s |
| C-2med3+1 | 8/374 | **0,345 s (ĐỔI từ 0,703 s — 223-long #3: decode 8,817 s vs preload C 9,162 s)** |
| D-sàn12 | 0/374 | 0,391 s |
| E-sàn75pct-max | 13/374 | 0,107 s |
| F-2max5+1 | 4/374 | 0,453 s |
| G-B+sàn75pct | 4/374 | 0,453 s |
| H-2.5x+1 | 7/374 | 0,438 s |
| I-3x+1 | 4/374 | 0,226 s |
| J-max(12,3x+1) | 0/374 | 1,016 s |
| **J15-max(15,3x+1)** | **0/374** | **3,391 s (KHÔNG ĐỔI từ 217)** |

- Vọt decode sau/trước (374 cặp kề): max **6,61×** (không đổi — 213-a #2: 1,013 s → 6,691 s); >2×: 24 cặp (222: 23 — **+1 mới: 223-long #3: 4,081 s → 8,817 s = 2,16×**); >3×: 6; >4×: 2; **>7,5×: 0** (vạch cảnh báo (o2)-213 chưa chạm).
- J15 > 15 s: **171 rebuild** (222: 166 — **+5 mới, toàn bộ từ pass long**: #2 decode-trước 5,040 s → J15 16,120 s; #4 8,817 s → 25,000 s; #5 5,121 s → 16,363 s; #6 5,377 s → 17,131 s; #7 5,430 s → 17,290 s); 4 trường hợp phân biệt thật (decode sau > 15 s) — KHÔNG ĐỔI, vẫn chỉ 4 trường hợp của 209-long.
- Trượt mới: **0 ở mọi ứng viên** (số trượt giữ nguyên từng ứng viên so với 222). J15 vẫn 0 trượt.
- Kiểm chéo: 28 rebuild mới của 223 đều được bao phủ ở thước live (0 TRƯỢT trong `jlive223.log`) và tổng pool 374 = 346 + 28 khớp từng số; số file 70 = 65 (208–222) + 5 mới (smoke đã loại ở cả hai thước).

## §4. N11b — 3 ĐIỂM MỚI b-223 + c-223 + d-223 (n 15 → 18)

| Pass | Boot | Trip (giữ 3 lần) | Launch load1 | Click load1 (loadPreClick) | Decode đầu | Tính N11b? |
|---|---|---|---|---|---|---|
| long | #167 | — (không tính) | 2,86 | 2,86 | 3,324 s | Không (long không tính) |
| a | #167 | **KHÔNG trip** — chờ đủ 900 s, best-effort 21:50:55; GOOD2 launch 22:05:41 | 0,62 | **1,70** | 2,229 s | Không (≥ 1,2) |
| b | #167 | 22:13:07 (0,41/1,75), launch 22:14:09 | 0,25 | **0,89** | 2,640 s | **CÓ — điểm mới 2,640 s** |
| c | #167 | 22:19:51 (0,43/1,75), launch 22:20:53 | 0,26 | **0,35** | 2,277 s | **CÓ — điểm mới 2,277 s** |
| d | #167 | 22:26:52 (0,42/1,79), launch 22:27:54 | 0,25 | **0,20** | 1,988 s | **CÓ — điểm mới 1,988 s** |

Phân phối n=18 = n=15 cũ + 3 điểm mới (s): 1,296 / 1,887 / 1,907 / **1,988** / 2,193 / **2,277** / 2,473 / 2,475 / 2,592 / **2,610** / **2,640** / 2,851 / 4,519 / 4,561 / 4,621 / 4,693 / 6,734 / 8,874.
**Median 2,601 s (ĐỔI từ 2,610 s — trung bình của 2,592 s và 2,610 s, n chẵn); mean 3,400 s (từ 3,619 s); ĐẠT 16/18** (≤ 5 s; chỉ 6,734 s và 8,874 s trượt) — để P4-223 đối chiếu từng số (P4-223 chưa đóng lúc P3 viết LIMITS này).

- Cả ba pass b/c/d đều giữ được tải thấp qua khoảng launch→click (launch 0,25–0,26 → click 0,20–0,89) — lần thứ 3 liên tiếp có ≥2 pass giữ được trong một đợt (sau c/d-222); d-223 có click 0,20 — thấp nhất từng ghi cho một điểm N11b (trước đó thấp nhất là a-218 với 0,48 theo §4-222; c-222 0,50 nay đứng thứ 3); xét theo thời gian decode, d-223 (1,988 s) đứng thứ 4 sau 1,296 s (c-210) / 1,887 s (c-222) / 1,907 s (b-220).
- Ngược lại pass a là ví dụ rõ nhất của khoảng launch→click: GOOD2 giữ 3 lần ở load 0,62/1,75 rồi launch, nhưng click vẫn vọt lên 1,70 (Chrome khởi động đẩy tải lên) — khoảng launch→click vẫn là biến số lớn nhất của N11b, không phải trip. Pass a chờ đủ 900 s mà tải không xuống dưới ngưỡng (tải đợt đầu 9–10 do các luồng khác nặng) nên chạy best-effort; đây là pass a chậm nhất kể từ 221 về thời gian chờ.
- Ghi chú phương pháp (trung thực): như 222, P3-223 KHÔNG báo thuoc1/thuoc2 (không tái hiện được công thức thuoc1 của 221 từ các trường JSON); giá trị N11b (decode đầu) không phụ thuộc thuoc nên không ảnh hưởng quyết; P4-223 đối chiếu N11b độc lập.

## §5. Sampler v2 — KHÔNG CHẠY, ĐÚNG LUẬT MỚI (f)-221 (early-rate 6,7% sau pass a)

Theo quyết (f)-221 (parent CHẤP NHẬN đề xuất T10) + tái khẳng định ở §14.2-222 (o): giữ luật "chỉ chạy khi đợt chậm bất thường" NHƯNG đo tỉ lệ flush chậm SỚM (ngay sau pass a, trước khi probe xong); nếu tỉ lệ sau pass a đã vượt 15% thì chạy sampler v2 ngay trong đợt đó. P3-223 thực hiện đúng luật:

- **Early-rate sau pass a (22:11:58Z, ngay sau khi JSON pass a ghi xong 22:08Z, trước khi pass b chạy): 1/15 = 6,7%** — 15 decode pha 1 của long (9: 1 chậm — rebuild #3 flush 7,916 ms) + a (6: 0 chậm, flush max 2,988 ms). **QUYẾT: KHÔNG chạy sampler v2** (6,7% ≤ 15%). Cờ `SAMPLER223-ON` KHÔNG được tạo (kiểm 22:11:58Z: không tồn tại) — các run script b/c/d vì vậy không gắn sampler.
- **Full-round: 1/33 decode pha 1 có flush ≥ 6 s (3,0%)** — chỉ long #3 (flush 7,916 ms, decode 8,817 ms; demux 745 / feed 52 / asm 104 ms; load1 trong cửa sổ decode mean 4,95 / max 5,67, cpu max 89,4% — xem chi tiết dưới). **Flush chậm mọi pha: 1/48 = 2,1%** (pha 2: 0/15 chậm, flush max pha 2 là 4,705 ms ở long redecode).
- Đây là **flush chậm đầu tiên kể từ đợt 221** (222: 0/33; 221: 27/60 = 45%): early-rate 6,7% dự báo đúng bản chất đợt — đợt KHÔNG chậm bất thường (chỉ 1 decode đơn lẻ chậm do tải, không phải chậm hệ thống), nên quyết không chạy sampler vẫn đúng; sampler cũng không có gì để giải thích ngoài 1 mẫu đơn lẻ này.
- `flush-pool223.py` mục sampler: conc223-* n=0 mẫu cả 5 pass ("không tính") — đúng theo quyết, không phải thiếu dữ liệu. Script sampler `concurrency223.py` đã khôi phục từ `concurrency222.py` vào scratch P3 (sẵn sàng nếu luật kích hoạt ở đợt sau).

Chi tiết flush pool 208–223 (n=371 pha 1, 70 file):
- Lần đầu med 2,820 / mean 3,489 / max 12,685; rebuild pha 1 med 3,506 / mean 4,250 / max 12,506; tất cả pha 1 med 3,414 / mean 4,144 / max 12,685. Re-decode pha 2 (n=47) med 2,200 / mean 3,025 / max 11,486.
- flush~load1 r=+0,215; flush~cpu r=+0,319 (n=531; gần như 222: +0,205 / +0,315; 221: +0,184 / +0,335 — tương quan ổn định qua 5 đợt).
- Flush/tổng decode med 0,85 — flush vẫn chiếm áp đảo thời gian decode.
- Demux > 900 ms: 22 lần cộng dồn (KHÔNG ĐỔI so với 222); **+0 mới đợt 223** (demux max đợt này 765 ms ở long #5).

## §6. Drift clusters — CHỈ CHẨN ĐOÁN, KHÔNG VERDICT (theo (j3)-217)

| Pass | Cụm (223) | Cụm (222) | Bối cảnh tải/decode |
|---|---|---|---|
| long | **27** | 36 | decode đầu 3,324 s; load1 2,86–10,96 trong lúc decode |
| a | **15** | 15 | decode đầu 2,229 s (click 1,70) |
| b | **8** | 14 | decode đầu 2,640 s — click thấp nhất đợt trong 3 pass đầu (0,89) |
| c | **19** | 11 | decode đầu 2,277 s — nhanh thứ 2 đợt |
| d | **13** | 18 | decode đầu 1,988 s; pha 1 max 2,618 s |
| **Tổng** | **82** | 94 | bundle md5 y hệt 214–222 (`15532c1a` — xem §13) — code không đổi, số cụm giảm theo độ nhanh của đợt |

## §7. Re-decode pha 2

- [270,300] cùng trang: 223 **2/5 nhanh hơn** (chênh tổng: long +1,987 ms, a +101 ms, b −912 ms, c −327 ms, d +199 ms; median 5 cặp mới +101 ms). Cộng dồn 217+218+219+220+221+222+223: **35 cặp, 24/35 nhanh hơn** (222: 30 cặp, 22/30). Chênh flush lần 2 − lần 1: long +1,957 ms, a +71 ms, b −896 ms, c −167 ms, d +36 ms — lần chậm long do cả flush (+1,957 ms) lẫn load1@end vọt (2,63 → 12,20) trong pha 2; lần chậm a/d nhỏ (+71/+36 ms flush) trong biên nhiễu.
- Pha 2 rebuilds: long 2 (4,721 / 3,395 s), a 2 (3,628 / 1,828 s), b 2 (2,719 / 1,910 s), c 2 (2,130 / 3,832 s), d 2 (2,201 / 2,019 s) — tất cả được preload 15 s bao phủ; dài nhất đợt pha 2 là long redecode 5,311 s (flush 4,705 s) vs preload 15 s.

## §8. Luật cờ DECODE-MEASURING — thực thi ở 223 (theo (o2)-218)

Luật: luồng đo decode đặt file cờ `DECODE-MEASURING` trong hidden_files trước khi đo và gỡ sau khi xong; các luồng khác kiểm tra cờ trong cùng lệnh trước khi bắt đầu việc nặng và hoãn nếu cờ đang có.

- Thực thi: run script đặt cờ (`touch .../DECODE-MEASURING`) ngay trước khi launch probe và gỡ (`rm -f`) ngay sau khi probe xong. Tổng cộng **6 lần đặt/gỡ**: smoke 21:27–21:30; long 21:30–21:36; a 22:05–22:09; b 22:14–22:18; c 22:20–22:24; d 22:27–22:31.
- Kiểm chứng của P3-223: cờ **VẮNG MẶT** lúc 22:32:55Z (sau khi driver kết thúc 22:31:50Z — đã gỡ đúng) và lúc 22:37Z. Đối chiếu T4-223 (poller) thuộc T10/T4 — P3 không có số poller của mình đợt này; `round223-t4/` chưa tồn tại lúc P3 viết LIMITS này (T4-223 chưa công bố windows.md — xem §10).
- Lưu ý phương pháp (không phải vi phạm): probe teardown lag ~58–83 s sau khi ghi JSON (long: JSON 21:35 → exit 21:36:08; a: JSON 22:08 → exit 22:09:37; d: JSON 22:30 → exit 22:31:49) — `server.close()` chờ keep-alive; cờ DECODE-MEASURING ở lại trong lúc teardown nhưng không còn decode nào chạy — vô hại, ghi nhận để T10/T4 khỏi tưởng cờ kẹt.

## §9. Boot #167 — suốt đợt đo, KHÔNG reboot nào trong lúc P3 làm việc

- Mở đợt lượt cron 03:35 +07 01/12/2026 (= 20:35:51Z): brief gốc giao boot **#166**, nhưng reboot **#166 → #167 xảy ra 21:17:46Z** (14 s sau khi parent đóng §14.2-222 lúc 21:17:32Z), TRƯỚC khi P3 bắt đầu làm việc (~21:22Z). **Đính chính khẩn của parent (run 236): #166 CHẾT ~21:17:46Z (sống 7.345 s); boot MỚI #167 (btime 1796073466, boot_id `dfdcee41-39db-468f-be0a-752b4c070a38`)** — P3 được spawn SAU reboot nên không có phép đo nào bị reboot cắt ngang.
- **T01-223 survey XÁC NHẬN #167 — 11/11 nguồn độc lập** (btime 1796073466; boot_id `dfdcee41-…`; `uptime -s` 2026-11-30 21:17:46; journal/wtmp 1 boot duy nhất; xem LIMITS T01-223 §2). P3 kiểm lại độc lập: btime 1796073466 + boot_id `dfdcee41-39db-468f-be0a-752b4c070a38` KHÔNG ĐỔI lúc driver bắt đầu (21:30Z) và lúc viết LIMITS này (22:37Z).
- **Ghi boot từng phép đo:** tsc + suite + smoke + long + a/b/c/d + phân tích — **TẤT CẢ trên #167**. `boot.num=167` trong cả 6 JSON ĐÚNG, `bootId`/`btime` khớp — bootId/btime vẫn là chuẩn.
- **#166 chết ~21:17:46Z (sống 7.345 s); #165 chết ~19:15:21Z (sống 7.133 s).**

## §10. W1 — tự kiểm đối chiếu quét mtime (bài học đợt 213; F-217-T4-1 đợt 217)

- **T4-223 chưa công bố cửa W1 nào lúc P3 viết LIMITS này** (`round223-t4/` chưa tồn tại lúc 22:37Z; T01-223 §4 cũng ghi thư mục này chưa tồn tại lúc T01 ghi — T4-223 chưa mở cửa đo). Vì vậy P3 KHÔNG có `windows.md` đợt 223 để đối chiếu; đối chiếu đầy đủ thuộc T10/T4 sau khi T4-223 công bố.
- Tự kiểm của P3 (gate bằng marker `W1-ACTIVE` quét cả 3 đường repo-root + hidden_files + round223-t4 trước MỌI lần ghi/chạy: tsc 21:23Z, suite 21:24Z, smoke 21:27Z, driver 21:30Z, từng lần launch probe, từng lần chạy script phân tích, lần ghi LIMITS này 22:37Z): **marker KHÔNG TỒN TẠI ở bất kỳ lần kiểm nào**. Probe guard kiểm cả 3 đường trong lúc ghi (poll 250 ms/lần): cả 6 pass ghi `wroteDuringW1=false`, `abortedW1=false` (xem dòng KET LUAN từng probe log).
- Pass a chờ lâu (900 s + GOOD2) là do **tải cao kéo dài (load1 9–10 lúc 21:36–21:50Z, do các luồng khác nặng), KHÔNG phải do W1** — không có dòng log W1 nào trong probe-a (chỉ có dòng "kiem lai load sau cho-W1" là thông báo chuẩn của script sau lần kiểm W1 cuối, không phải bằng chứng W1 đã mở).
- P3 không ghi nhận luồng khác vi phạm luật cờ trong đợt này (không có việc nặng nào của luồng khác chồng lên cửa sổ decode của P3 mà P3 đo được; việc đối chiếu đầy đủ thuộc T10/T4).
- **Kết luận W1 của P3: 0 VI PHẠM, 0 NEAR-MISS.** (Đợt 222 P3 cũng 0/0 — chuỗi 0 vi phạm của riêng P3 giữ qua 2 đợt.)

## §11. Quan sát mới

1. **playFalse 0/6 pass — ĐỨT CHUỖI 222.** Sau 4 sự kiện/3 pass (220) → 0 (221) → 2 sự kiện/2 pass (222) → **0 (223)**. Đề xuất ở (b)-222 ("nếu 223 vẫn ≥2 pass thì hạ ngưỡng điều tra xuống 2 pass/đợt") KHÔNG kích hoạt — ngưỡng điều tra GIỮ ≥3 pass/đợt; theo dõi tiếp ở 224; nếu 224 cũng 0 thì đề xuất đóng hẳn mục theo dõi này (3/4 đợt gần nhất ở mức 0, 220 là outlier).
2. **Flush chậm đầu tiên kể từ 221 (long #3, flush 7,916 ms / decode 8,817 ms)** — đi kèm tải cao trong cửa sổ decode (load1 mean 4,95 / max 5,67, cpu max 89,4%; long chạy lúc các luồng khác nặng nhất, load1@end các rebuild sau đó leo tới 10,96). Đây là chậm do tranh chấp tải, không phải hồi quy decoder (cùng pass, 8 decode còn lại đều ≤ 5,430 ms; các pass a/b/c/d sau khi tải hạ đều ≤ 4,008 ms). Early-rate 6,7% vẫn dưới ngưỡng nên quyết không chạy sampler đứng vững.
3. **N11b: median ĐỔI lần đầu kể từ khi n=13 (2,610 → 2,601 s)** — cả 3 điểm mới đều rơi vào nửa nhanh của phân phối (1,988 / 2,277 / 2,640 s); mean 3,619 → 3,400 s; ĐẠT 16/18. b/c/d đều giữ được tải thấp qua khoảng launch→click (0,25–0,26 → 0,20–0,89); ngược lại a cho thấy khoảng này vẫn cắn (0,62 → 1,70) dù GOOD2 đã giữ 3 lần dưới ngưỡng.
4. **Ứng viên C siết biên mạnh nhất từ trước tới nay (0,345 s, tại 223-long #3)** — C (2×median 3 decode gần nhất + 1) suýt trượt ở chính decode chậm nhất đợt; J (biên 1,016 s) và J15 (biên 3,391 s) không hề hấn. C không phải luật đã chọn — chỉ ghi nhận để T10 biết biên an toàn của các ứng viên đang thu hẹp theo hướng decode chậm đơn lẻ.
5. **Smoke ở tải cực cao vẫn hoàn thành:** decode đầu 6,537 s ở loadPreClick 11,15 (222: 3,030 s ở 6,48) — chậm tỉ lệ với tải; mọi rebuild pha 2 của smoke (max 6,201 s) vẫn được preload 15 s bao phủ; redecode lần 2 nhanh hơn tới 3,202 ms.
6. **Đợt CHẬM VỀ LỊCH nhưng NHANH VỀ ĐO:** driver kéo dài 21:30–22:31Z (61 phút, chủ yếu chờ tải cho pass a: 900 s + GOOD2) nhưng khi tải hạ, b/c/d chạy gọn 6–7 phút/pass, att1 hết — không pass nào cần att2.

## §12. Nợ cho đợt 224

- (a) F-217-P3-9: luật cờ DECODE-MEASURING đã được chấp nhận ở (o2)-218 và thực thi ở 219 + 220 + 221 + 222 + 223 (§8) — P3 coi như xong phần mình; điều phối/parent giữ luật trong brief các đợt sau.
- (b) Theo dõi playFalse ph≈270,5 (0/6 pass đợt này — sau 2/5 pass đợt 222 và 0/6 pass đợt 221); ngưỡng điều tra GIỮ ≥3 pass/đợt (đề xuất hạ ngưỡng ở (b)-222 KHÔNG kích hoạt vì 223 chỉ 0 pass); nếu 224 cũng 0 thì đề xuất đóng hẳn mục theo dõi.
- (c) Sampler v2 + luật mới (f)-221: luật early-rate đã chứng minh đúng ở 222 (0% → 0%) và 223 (6,7% → 3,0% full-round). GIỮ NGUYÊN luật cho 224 (đo sau pass a, ngưỡng 15%). Script `concurrency223.py` đã khôi phục sẵn trong scratch P3; cờ `SAMPLER223-ON` chỉ bật khi early-rate vượt 15% (đợt này không bật).
- (d) rms=0 pha 1: 0/6 pass đợt này (nợ 221 đã hết từ 222). Theo dõi chung với (b); chỉ lo ngại nếu xuất hiện chuỗi ≥3 mẫu.
- (e) N11b: n=18, ĐẠT 16/18, median 2,601 s. Mẫu launch→click vọt tải vẫn nặng ở pass a (0,62 → 1,70) — P3-224 thử rút ngắn khoảng launch→click nếu được (ghi rõ nếu không làm được). Thuoc1/thuoc2: P3-223 không báo (không tái hiện được công thức 221 — xem §4).
- (f) Nguồn gốc aggregate: trong lúc P3 làm việc, GAP đổi md5 `3ea14bb0` → `fd26d473` lúc ~21:28Z — ĐÂY LÀ T01-223 VIẾT §150 HỢP LỆ (2.849 dòng / 1.494.938 B → 2.867 dòng / 1.509.298 B; T01-223 LIMITS §3/§5 xác nhận), KHÔNG phải viết lại trái phép; cả ba aggregate KHÔNG ĐỔI suốt lượt (kiểm md5 21:22Z / 21:30Z / 22:37Z đều khớp brief). MEMORY.md bị xóa rồi khôi phục 2 mục Đợt 219 + Đợt 220 trong lúc P3 làm việc (watcher báo thay đổi file ~22:0xZ) — P3 KHÔNG dùng MEMORY.md làm nguồn và KHÔNG sửa file này; T10/parent phán nguồn gốc. Tranh chấp tác giả §14.2-221/220 + ngưỡng OUTAGE + chuỗi ENOSPC + tổng điền sẵn VẪN CHƯA NGÃ NGŨ (theo (r)-222) — LIMITS này không khẳng định một narrative nào, chỉ làm theo quyết vận hành ở §14.2-222.

## §13. Hồ sơ + tệp

- Scratch: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round223-p3/` — scripts (`analyze223.py`, `r2p223.py`, `flush-pool223.py`, `jlive223.py`, `extract223.py`, `early-rate223.py`, `concurrency223.py`, `longA223-dive-223.mjs`, `run-all223.sh`, `run-normal-long223.sh`, `run-normal-once223-w1safe.sh`, `run-suite223.sh`, `run-smoke223.sh`), JSON probe (long/a/b/c/d + smoke), log probe (6), `analyze223-all.log`, `r2p223.log`, `flush-pool223.log`, `jlive223.log`, `extract223.log`, `early-rate223.log`, `longA223-dive-*.log`, cluster JSON (5), `driver-223.log` + `driver-223.out`, `suite223/` (17 log) + `suite223-run.log`.
- Probe: `~/workspace/repo-1/benchmarks/reverse223/audio-probe-223.mjs` (mới, copy từ `reverse222` — chỉ đổi thư mục ra round223-p3, tên file JSON, port/profile/env P223, W1 guard round223-t4, boot mặc định 167; logic đo giữ nguyên; `boot.num` đọc từ env `P223_BOOT_NUM`; guard W1 có timestamp; KHÔNG chạy sampler v2 kèm trừ khi có cờ SAMPLER223-ON).
- Thay đổi script so với 222 (ghi rõ): (1) đổi 222→223 toàn bộ (tên file, env P223, thư mục scratch, W1 guard round223-t4); (2) boot mặc định 165→167 (theo đính chính khẩn reboot); (3) SỬA LỖI do sed gây ra: `r2p223.py` + `flush-pool223.py` bị mất đợt 222 khỏi pool (sed đổi "222"→"223" cả trong danh sách pool) — đã thêm lại glob round222-p3 / số 222 vào tuple (xem §3: pool 374 = 346 + 28 khớp từng số; flush-pool n=371 ph1 = 338 + 33 khớp từng số); (4) không đổi logic đo nào khác.
- Nguồn quyết: aggregate-222 bản PARENT 47.705 B / md5 `1f78e6ba` + aggregate-221 49.381 B / md5 `4e2d74e6` + aggregate-220 40.370 B / md5 `82e10b4b` (đã kiểm size + md5 trên đĩa lúc 21:22Z, 21:30Z, 22:37Z — xem §12(f) về lần GAP đổi md5 giữa lượt) + GAP §150 1.509.298 B / md5 `fd26d473` (T01-223).
- Bundle dist: `apps/web/dist/assets/index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41` — KHỚP từng ký tự với bản 214–222 (kiểm 22:39Z); mtime 21:48Z (có lần build lại dist giữa đợt nhưng byte-identical, không ảnh hưởng đo — mọi pass đều ghi bundleBefore = bundleAfter).
- T4-223 LIMITS chưa có lúc P3-223 viết LIMITS này (đối chiếu §10 thuộc T10/T4 sau khi T4-223 công bố windows.md); P4-223 LIMITS chưa đóng lúc P3 viết (đối chiếu §4 thuộc P4/T10).

## §14. VERDICT

**CHẤP NHẬN CÓ ĐIỀU KIỆN.** J15 giữ vững ở cả hai thước (live 28/28, offline 0/374, biên 3,391 s không đổi — dù decode pha 1 dài nhất vọt lên 8,817 s do tải); N11b có 3 điểm mới (b-223: 2,640 s; c-223: 2,277 s; d-223: 1,988 s; n 15 → 18, median 2,610 → 2,601 s, mean 3,619 → 3,400 s, ĐẠT 16/18); playFalse 0/6 pass (đứt chuỗi 222); rms=0 pha 1 = 0 ở cả 6 pass; sampler v2 không chạy — ĐÚNG LUẬT MỚI (early-rate sau pass a 1/15 = 6,7% ≤ 15%, full-round 1/33 xác nhận); W1: 0 vi phạm, 0 near-miss. Điều kiện: nợ (a)–(f) ở §12 sang đợt 224.
