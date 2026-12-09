# PHASE9 — ROUND 236 — P3 LIMITS (J live / J15 / N11b / drift / playFalse / RMS)

P3-236, đợt 236 (đợt thứ 46 theo hướng mới; Editing Core — Audio Mixer), mở lượt cron 15:35 +07 05/12/2026 (run `917d0ef6`), boot #186 (btime 1796455733 = 07:28:53Z) lúc mở đợt. Hạn cờ ~11:00Z, hạn cứng 11:35:51Z 05/12/2026. KHÔNG PUSH — chỉ stage.

## §0. Bối cảnh + provenance (đọc trước)

- **Nền dùng: §14.2-235 bản 19 bullet (a)–(s), aggregate-235 79.738 B / `69282eb7`** — P3 tự kiểm trực tiếp trên đĩa lúc **10:13:15Z** (md5 khớp; mtime 10:07:09Z). Các số nền P3 dùng (J live 29/29; J15 0/757, biên 0,318 s; N11b n=39, median 2,475 s, ĐẠT 35/39; PFR 0/195; DECODE chuỗi 37; W1 chuỗi 0; marker 124; CA #66; OUTAGE #18; GAP 1.668.249 B / `5f602483` theo bản đọc trước) **trùng khớp cả hai bản §14.2-235** (T4-236 §7.3 xác minh độc lập) — đo P3 KHÔNG ảnh hưởng bởi tranh chấp nguồn gốc dưới đây.
- **Tranh chấp nguồn gốc §14.2-234/235 + GAP trong lúc P3 làm việc — P3 GHI LẠI, KHÔNG PHÁN (parent/T10 quyết lúc đóng 236):**
  - Lúc P3/T4 đọc baseline (~09:00Z): agg-234 61.380 B / `3ecd4bd9`; agg-235 79.738 B / `69282eb7` (19 bullet); GAP 1.662.337 B / `917a7a44` (trước §164) — sau đó T01 append §164 08:59:44Z → GAP 1.664.426 B / `c191d6fc`, 3.021 dòng.
  - 09:00:57Z: agg-234 → 61.789 B / `006b7c5d` (17 bullet); 09:01:47Z GAP → 1.668.249 B / `5f602483` (append "ĐÍNH CHÍNH §163"). 09:09:02Z khôi phục #1 → agg-234 61.380 B / `3ecd4bd9`, GAP 1.664.426 B / `c191d6fc`. 09:09:44Z lật #2 → `006b7c5d`/`5f602483`. 09:11:18Z khôi phục #2 → `3ecd4bd9`/`c191d6fc`. 09:16:22Z lật #3 → agg-234 `006b7c5d`; 09:16:29Z GAP `5f602483`. 09:23:41Z agg-235 → 82.393 B / `bb7c312c` (17 bullet (a)–(q)). (Dòng thời gian theo T2-236 §0; T2 kiểm agg-235 vẫn 79.738 B lúc 09:22:38Z.)
  - **~10:07:02–10:07:09Z: cả ba file TRỞ LẠI bản parent đã xác minh** — agg-234 61.380 B / `3ecd4bd9`, GAP 1.664.426 B / `c191d6fc`, agg-235 79.738 B / `69282eb7` (P3 tự kiểm md5 lúc 10:13:15Z; agg-231/232/233 không đổi: `2b4fdcbf` / `cfb24880` / `e2b8822a`).
  - MEMORY.md ghi 2 mục nói §14.2-234/235 trên đĩa là GIẢ MẠO (pre-fill #36/#37) và parent đã đóng lại trong "phiên proactive 16:08 +07 05/12" (= 09:08Z) — **mâu thuẫn với thời gian trên đĩa**: agg-235 vẫn là bản 79.738 B lúc T2 kiểm 09:22:38Z và chỉ đổi lúc 09:23:41Z; các lần ghi 09:16:22Z/09:16:29Z khớp đúng mtime của lần lật #3 theo T2 (không phải "khôi phục 09:16:19Z/09:16:26Z" như mục đó viết). P3 chỉ ghi lại mâu thuẫn này; parent quyết.
  - **Ghi chú cho T10/parent:** P1-236 §0 (đọc 10:04–10:06Z) thấy agg-235 = 82.393 B và ghi "19 bullet (a)–(s)" — P3 tự đếm trực tiếp lúc 10:13:15Z: bản 79.738 B có 19 bullet (a)–(s); bản 82.393 B lúc T2 đọc có 17 bullet (a)–(q). Số bullet của P1 có thể là lỗi đọc; parent đối chiếu lại nếu cần.
- **Bundle đổi trong đợt:** dist `index-B1Jbdgz2.js` md5 `15532c1a53ee3ff2818811b5298c1b41` (kiểm 09:00:51Z, không đổi từ đợt 214) → P1-236 rebuild → `index-Be6dw1tm.js` md5 `741a2b93f309a4d6904336a908ededae` (render.js + audio.ts đổi md5 09:03:17–09:03:21Z; P2 render lại byte-identical). **MỌI pass P3 đều chạy trên Be6dw1tm** (trường `bundle` trong JSON xác nhận) — smoke từ 09:13:23Z trở đi.
- **Reboot #186→#187 lúc 09:29:46Z** (btime 1796462986, boot_id `d41699ba-d4d8-48df-bc43-8e76beb67bc0`; #186 sống 7.253 s; KHÔNG lên kế hoạch, lần thứ 6 liên tiếp theo P1-236 §0): giết driver P3 giữa long att1 (pha 2, 11 s vào); long JSON mất (probe chỉ ghi JSON khi kết thúc); smoke JSON còn nguyên (đã kiểm parse lại, 4.412 record). Driver khởi động lại 09:31:26Z trên #187; mọi pass normal chạy lại từ đầu, tất cả att1, tất cả trên #187; smoke trên #186. Không mất dữ liệu đo nào khác.

## §1. Verdict đề xuất: CHẤP NHẬN CÓ ĐIỀU KIỆN — FULL PASS KHÔNG

- **J live 28/28, 0 trượt; J15 0/785, biên 0,318 s KHÔNG ĐỔI; N11b ĐẠT 38/42; RMS=0 (A) 0 mẫu trên mọi pass — SẠCH; PFR 0/201; drift cải thiện (cluster 69, over-bar 411, đều giảm so với 235).**
- **Điều kiện:** (1) playFalse 1 hit (long ph1, §7 — cùng ph=270.5333 với hit của 235); (2) N11b median ĐỔI 2,475 → 2,474 s (§4 — đổi rất nhỏ, 0,001 s); (3) reboot giữa đợt giết driver, long phải chạy lại (dữ liệu sau reboot sạch, att1); (4) P2 tone 1/56 VƯỢT (0,049112 dB) — FULL PASS đã KHÔNG từ phía P2 (xem §15).
- Suite tsc 0 lỗi; **139/139 PASS, 0 bad, exit=0** (09:10–09:12:09Z).

## §2. J live — 28/28 rebuild, 0 trượt

Long 8 + a/b/c/d mỗi pass 5 rebuild (235: 29 với long 9 — đợt này long 8 vì reboot giết att1 pha 2, chạy lại att1 đủ 8). Decode đầu (ms): long 2623, a 2008, b 2530, c 1994, d 2098. Max decode ph1 (ms): long 2840 (#6), a 2660 (#3), b 2530 (đầu), c 2724 (#4), **d 3172 (#5 — lớn nhất đợt)**. Biên hẹp nhất 11,828 s (d #5: decode 3172 ms so với preload 15 s). Không rebuild nào trượt ngưỡng.

## §3. J15 — 0/785, biên 0,318 s KHÔNG ĐỔI (đợt thứ 3 liên tiếp ở 0,318 s)

Pool 135 file, 785 rebuild (757 + 28 mới). J15>15s: 324 (+0), phân biệt thật 5 (không đổi). J12>12s: 400 (+0), phân biệt thật 16 (không đổi). D12 2/785 (0 mới — 2 miss cũ: 224-a #1 12,484 s; 226-c #7 17,497 s); D15 1/785; D18 0/785. R2-gốc (A) 27/785 (+0); B 10/785 (+0); C 14/785 (+0); E 24/785 (+0); F 9/785 (+0); G 10/785 (+0); H 9/785; I 4/785; J 0/785. Vượt >2×: 49 (+0). H2 0/785 (nâng preload 411/785 = 52,4%); H3 0/785 (nâng 245/785 = 31,2%). **28 rebuild mới đợt 236 đều PASS D12/H3/H2 — 0 miss mới.**
## §4. N11b — n 39 → 42, median 2,475 → 2,474 s (ĐỔI), mean 3,159 → 3,091 s, ĐẠT 35/39 → 38/42

- Baseline (đợt 235, P3): n=39, tổng 123,193, mean 3,159, median 2,475, ĐẠT 35/39.
- Điểm mới đợt 236: **a 2,008 s** (loadPreClick 0,40, TINH), **b 2,530 s** (0,96, TINH), **d 2,098 s** (0,60, TINH) — cả 3 đều ĐẠT. **c 1,994 s LOẠI** (loadPreClick 2,45 > 1,2 — tải tăng vọt giữa lần kiểm cuối của driver và lúc click, cùng mẫu với a/b đợt 235); **long 2,623 s KHÔNG đủ điều kiện** (loadPreClick 1,78 > 1,2).
- Sau đợt: n=42, tổng 129,829, mean 3,091, median **2,474 s (ĐỔI — giảm 0,001 s, trung bình hai giá trị giữa)**, ĐẠT 38/42.
- Tham chiếu (P3, theo định nghĩa chuẩn): long không đủ điều kiện → không có điểm phụ → trùng với chuẩn (n=42). P4 dùng định nghĩa tham chiếu khác (nền n=42 mang lịch sử long → n=45 sau 236) — chỉ khác tham chiếu, CHUẨN khớp tuyệt đối (xem §12).

## §5. Sampler v2 — TẮT (early-rate 0/15 = 0,0%; đợt thứ 4 liên tiếp TẮT: 233, 234, 235, 236)

- Early-rate watcher KHÔNG chạy (không có `early-rate236.log`; có thể chết cùng phiên exec khởi động nó — nguyên nhân chưa xác nhận). P3 chạy `early-rate236.py` thủ công 09:49:23Z (đã kiểm W1: không có W1 lúc đó; pass c đã khởi động 09:49:09Z): **0/15 = 0,0% ≤ 15% → sampler v2 TẮT**. Quyết định TẮT không phụ thuộc watcher (dù watcher chạy thì kết quả vẫn TẮT) — không ảnh hưởng kết quả đo. P3 báo lỗi watcher trung thực tại đây; parent quyết có cần sửa watcher đợt 237 không.

## §6. Flush / playClamped / playOk

- Flush ≥6 s: **0/33 ph1, 0/48 mọi pha** (235: 0/34, 0/49 — ít hơn 1 decodeEnd ph1 vì long đợt này 8 rebuild thay vì 9). Flush max mỗi pass (ms): long 2793, a 2353, b 2120, c 2118, d 2711. Demux >900 ms: **0 trong đợt 236** (lũy kế pool giữ 40).
- playClamped: ph1 32 (long 7, a 7, b 7, c 6, d 5), ph2 20 (long 5, a 3, b 4, c 4, d 4); smoke 4/4. (235: ph1 32, ph2 29.)
- playOk ph1: long 406, a 248, b 245, c 245, d 239 = **1.383** (235: 1.437 — giảm 54 do long ít hơn 1 rebuild); ph2 122 mỗi pass; smoke 114.

## §7. playFalse — 1 hit (long ph1)

- **long ph1 idx 1754, t=54.499,5 ms, ctxT=35,7616 s, ph=270,5333, rms 0,2721, holdBranchRestart Δ=1.** a/b/c/d/smoke: 0 hit.
- **ph=270,5333 TRÙNG Y HỆT hit của 235** (c ph1 idx 1694 @270,5333) — cùng một vị trí ph, hai đợt liên tiếp, hai pass khác nhau (235: c; 236: long). P3 ghi nhận trùng lặp; parent/T10 quyết có cần điều tra sâu vị trí 270,5333 không.
- Lũy kế: 7 hit (231–233) + 0 (234) + 1 (235) + 1 (236) = **9 hit / 6 đợt**.

## §8. RMS=0 (A) — 0 mẫu trên MỌI pass, kể cả smoke — SẠCH

First-sound idx: long 128, a 144, b 156, c 158, d 168, smoke 185. (235 có 1 mẫu ở b ph1 — chuỗi 1-mẫu đó đứt; đợt sạch mới bắt đầu từ 236.)

## §9. Re-decode [270,300] — 3/5 nhanh hơn; a CHẬM đợt thứ 3 liên tiếp

- Nhanh hơn: long −828 ms, b −525 ms, d −71 ms. Chậm hơn: **a +201 ms** (đợt thứ 3 liên tiếp a chậm: 234 +141, 235 +22, 236 +201 — đà tăng), c +215 ms.
- Lũy kế: 69/95 + 3/5 = **72/100**.

## §10. Drift S2 — cải thiện so với 235 (cluster 69, over-bar 411)

- Cluster: **69** (long 21, a 15, b 6, c 8, d 19) — giảm 21 so với 90 đợt 235. Over-bar: **411** (long 147, a 84, b 38, c 39, d 103) — giảm 103 so với 514 đợt 235.
- THO med/p90/max: long 0,107/0,348/0,937; a 0,130/0,348/0,719; b 0,130/0,322/0,763; c 0,119/0,300/0,611; d 0,130/0,381/0,637; smoke 0,115/0,241/0,696.
- Analyze FROZEN over-bar: long 142, a 82, b 34, c 38, d 101 (tổng 397); MOVING over-bar: long 5, a 2, b 4, c 1, d 2. S2 kept: long 7521 (stale 5, lag 9), a 4511 (4, 8), b 4574 (1, 1), c 4630 (4, 8), d 4699 (5, 9).
- Ghi nhận: over-bar S2 (411) CAO HƠN analyze-FROZEN (397) đúng 14 — ngược dấu với 235 (analyze cao hơn 2). Khác biệt định nghĩa (S2 hiệu chỉnh lag vs analyze trong-pass), không đổi verdict; P3 ghi lại để đời sau khỏi tưởng sai số.
## §11. PFR — 0/201

0/195 sau 235 + 6 lần load đợt 236; đã kiểm độc lập: 0 record `pfr` trong cả 6 JSON (smoke + long + a/b/c/d).

## §12. Đối chiếu P4-236 — CHUẨN khớp tuyệt đối (chỉ tham chiếu khác định nghĩa)

P4-236 chưa nộp LIMITS lúc P3 viết, nhưng P3 đã đối chiếu trực tiếp file scratch của P4 (`hidden_files/round236-p4/scratch/`): **N11b CHUẨN khớp tuyệt đối** (n=42, tổng 129,829, mean 3,091, median 2,474, ĐẠT 38/42; nền n=39 khớp; điểm mới a/b/d; c loại 2,45; long không đủ điều kiện 1,78); **drift khớp tuyệt đối từng con số** (THO, overBar, số FROZEN/MOVING mỗi pass); **flush khớp** (slow 0); **playFalse khớp** (long 1, các pass khác 0). Tham chiếu P4 khác định nghĩa (nền n=42 mang lịch sử long → n=45 sau 236; P3 n=42 vì long không đủ điều kiện) — chỉ mang tính tham khảo, không ảnh hưởng CHUẨN.

## §13. Gate + DECODE/W1 — tự báo (P3: 0 vi phạm của chính P3)

### 13.1. Cửa marker DECODE của P3 (giờ chính xác, để parent/T9 đối chiếu)

| Cửa | Mở (Z) | Đóng (Z) | Pass | Ghi chú |
|---|---|---|---|---|
| Smoke | 09:13:17 | 09:16:13 | smoke | exit=0 |
| Driver #186 | 09:26:18 | 09:29:46 | long att1 | **bị reboot giết** giữa pha 2, 11 s vào |
| Stale gap | 09:29:46 | 09:31:26 | — | marker còn sót, KHÔNG có probe nào chạy |
| Driver #187 | 09:31:26 | 09:59:02 | long att1 + a + b + c + d | long OK 09:36:34; a OK 09:42:29; b OK 09:47:55; c OK 09:52:52; d OK 09:59:02 |

- **Bài học đợt 235 ĐÃ ÁP DỤNG VÀ ĐÃ KIỂM CHỨNG:** `run-all236.sh` đặt marker MỘT lần lúc driver khởi động (ghi giờ đặt, cảnh báo nếu marker cũ còn sót) và chỉ gỡ khi TOÀN BỘ driver xong, kèm trap EXIT gỡ marker nếu driver bị giết; đã gỡ bỏ `touch`/`rm -f` theo từng pass khỏi `run-normal-long236.sh` và `run-normal-once236-w1safe.sh` (kiểm 0 tham chiếu DECODE-MEASURING còn lại). Marker gỡ 09:59:02Z ("GO (driver-236 ket thuc binh thuong)" + dòng trap). Khoảng hở duy nhất là stale gap do reboot giết driver (09:29:46–09:31:26Z) — không có probe nào chạy trong gap đó; P3 ghi reboot note vào `driver-236.log` lúc 09:31:26Z trong lúc marker cũ còn hiện (ghi log, không phải đo).
- **Lần kiểm gate của P3:** smoke CLEAR 09:13:17Z; driver-start BLOCKED 09:16:49Z (W1-ACTIVE hiện — T4 W1a — P3 chờ, đúng luật); analysis CLEAR 10:02:54Z (10:02:54–10:04:03Z, mọi bước exit=0). Suite 09:10–09:12:09Z (chuẩn bị chỉ đọc, không cần gate).

### 13.2. Quét cửa DECODE (quét đĩa `find -newermt`, kiểm bằng `stat`; đồng hồ các luồng lệch ~±33 s)

- **Cửa smoke 09:13:17–09:16:13Z:** T2 `t2-236-pin185.py` + `__pycache__/t2-236-pin185.cpython-312.pyc`, mtime 09:15:06Z — **F-236-T2-1, T2 TỰ BÁO VI PHẠM** (tạo script trong cửa DECODE; T2 đề xuất parent phán VI PHẠM, 1 lần — file .py + .pyc cùng 1 sự kiện 09:15:06Z). P3 không phán thay parent; chỉ xác nhận quét đĩa của P3 khớp đúng mtime T2 tự báo.
- **Cửa driver 09:26:18–09:59:02Z:** T4 `scan-windows-236-out.txt` 09:26:20Z + `scan-windows-236-outer-out.txt` 09:26:55Z + 5 file distinct-seq ledger 09:29:09Z — **F-236-T4-13, T4 TỰ BÁO VI PHẠM** (hậu xử lý ghi trong cửa); T9 `sampler-nohup2.out` / `b2watch-nohup2.out` / `driver-nohup2.out` / `autotrigger-nohup2.out` 09:31:17Z (daemon khởi động lại sau reboot, trong stale gap — không có probe chạy; **ứng cử viên miễn trừ theo quy tắc đứng về daemon T9, parent quyết**); T9 `b2-spikes.log` 09:58:02Z (daemon append trong cửa driver #2 — cùng mẫu 235, ứng cử viên miễn trừ, parent quyết).
- **Không file nào khác** (ngoài `round236-p3/` của chính P3) được ghi trong 2 cửa DECODE của P3. P1 rebuild (09:03:17–09:03:21Z) trước cửa smoke.

### 13.3. Cửa W1 (T4: W1a 09:16:39–09:18:37Z, W1b 09:18:39–09:22:21Z)

- **P3 KHÔNG ghi file nào trong cả hai cửa W1** (kiểm bằng `find` trên `round236-p3/`: 0 kết quả; smoke kết thúc 09:16:13Z, trước W1a 26 s; driver khởi động 09:26:18Z, sau W1b đóng 09:22:21Z).
- **Tự phán của P3: 0 vi phạm của P3 trong đợt 236.** Các vi phạm F-236-T2-1 / F-236-T4-13 là của T2/T4 (đã tự báo); các append của T9 chờ parent phán miễn trừ.

## §14. Thử nghiệm tách pha (A) — VỀ MẶT CƠ CHẾ ĐẠT; tiêu chí đồng hồ KHÔNG ĐẠT → điều kiện CẦN, chưa đủ

- **P3 KHÔNG mở DECODE trong 10 phút đầu đợt:** marker DECODE đầu tiên của P3 lúc 09:13:17Z (14,6 phút sau khi luồng spawn 08:58:40Z; khe 10 phút đầu 08:58–09:08Z). P3 chờ đến 09:10Z mới chạy suite (P2 xong đo nặng 09:06Z).
- **P2 đo 5 lần nặng đều trong khe:** pan236a 09:00:11–09:00:58Z, pan236b 09:01:18–09:02:06Z, pan236c 09:02:26–09:03:13Z, pan236d 09:03:37–09:04:25Z + render — **0 chồng lấn DECODE, 0 phút chờ** (P2-236 §4.3; T2-236 §9).
- **Tiêu chí:** (1) 0 lần chạy P2 chồng lấn DECODE ✓; (2) 0 phút P2 chờ DECODE ✓; (3) cả 4 pass P2 ≥0,90× mọi case ✗ — **pass d 0,57–0,84× dù 0 chồng lấn** (P2-236 §4) → **F-227-P2-2 GIỮ MỞ**; (4) tiêu chí phía P3: 0 pass P3 chờ >5 phút vì tải luồng khác ✓ — long/a/b/c/d đều att1, không chạy lại; thời gian chờ poll mỗi pass chỉ ~1–2 phút (a khởi động ~09:38:41Z sau long OK 09:36:34Z; b ~09:44:30Z; c 09:49:09Z; d ~09:55Z).
- **Kết luận:** (A) tách pha thành công về cơ chế (P2 đo nặng sạch, không tranh DECODE), nhưng KHÔNG đủ để đóng F-227-P2-2 (pass d chậm do nguyên nhân khác, không phải DECODE). P3 đề xuất GIỮ (A) làm lệ đứng (khe 10 phút đầu bảo vệ P2) — parent quyết.
## §15. Bối cảnh vòng (từ LIMITS các luồng khác — P3 chỉ ghi nhận, đã kiểm trên đĩa; parent phán)

- **P1-236 (10:05Z): sidechain EQ ĐẠT 3/3** — tùy chọn mới `ducking.sidechainHpHz` (highpass trên bản sao sidechain trước sidechaincompress); rumble không còn kích hoạt ducking khi bật HP; độ sâu ducking giọng thật không méo (trong 0,03 dB). Không chạy E24 (E23 đã hoàn chỉnh — nhãn "E24" đợt 235 là sai, P1 không chạy E24 đợt này).
- **P2-236 (09:10Z): tone 1/56 VƯỢT** — max |Δ| chính xác **0,049112 dB** (pass d, mp3 pan −0,5 R, vượt 0,000112 dB; lần chạy SẠCH, không chồng lấn — tính vào verdict); vid 0/28 ĐẠT (max 0,078828 dB, biên 0,041 dB — HẸP HƠN 235: 0,061 dB, đà tăng 3 đợt). Chuỗi tone 0/56 GIỮ 0 (đã đứt ở 235). Cửa sổ đầu vid 4/4 PASS SẠCH — RAMP không tái diễn, đợt sạch thứ 7 liên tiếp.
- **T4-236 (10:02Z): yên #103 1/1 ĐẠT** (attempt2 hợp lệ 20/20, LOP B 5/5, tickCost median 51,0 ms; attempt1 wedged exit 2, retry theo luật). P3' 65 → 66 (đề xuất); median chain n 60 → 61, mean 48,0917 → 48,1393 ms; chuỗi 0-valid GIỮ 0; sổ đề xuất 187/190 distinct, occ 276/295 — CHƯA THĂNG CẤP; labellag (b) + lag5 chuỗi 0.
- **T2-236 (09:25Z): ENOSPC #185 FINAL = UNDETERMINED** (đề xuất, fail-closed); blind #77 ĐỨNG; EPERM #153 sóng TẮT (lần thứ 17 liên tiếp); hole #33 0 hole mới; evidence #100 0/6; (m) #56 attempt 77 +0 (lần thứ 16 liên tiếp), tổng GIỮ 222.
- **T5-236 (09:05Z): Replay #185 FULL** (verify 46/47 PASS; 1 FAIL duy nhất là tiêu chí strict no-stall do khe 846 s trước-cài — parent phán); pin #185 KHÔNG GHIM (đối chiếu T9 20/20 MATCH); fold GIỮ #17.
- **T7-236 (09:07Z): CA #67 KHÔNG TÍNH** (đề xuất — NHẠY; run c1d8e8b8 TIMEOUT, cf-cuối 18 s < 60); OUTAGE không có mới; **(m) #186 thô 46,728 / 46,798 / 46,826 ms** (3 legs — → T2-237 FINAL #186).
- **T01-236 (08:59Z): survey #186 12/12 khớp**; GAP §164 đã append 08:59:44Z (1.664.426 B / `c191d6fc`); **marker đề xuất 124 → 125** (cách đọc A — đếm boot mới khi khảo sát).
- **T56-236 (09:04Z): POSTBOOT #186 đã nộp.**
- **T8/T9/P4 chưa nộp LIMITS lúc P3 viết** (10:18Z). T9 đã có `t9-236-pin185.out` 09:02Z (đối chiếu pin #185, T2-236 §9); P4 đã đối chiếu qua scratch (§12).
- **FULL PASS đợt 236: KHÔNG** (P2 tone 1/56 vượt đã đủ loại; T8 chưa nộp cờ lúc P3 viết).

## §16. Evidence + deliverables

- **Deliverables (stage, không push):** file LIMITS này + `.done` + paths file `phase9-round236-p3.txt` (chỉ 3 entry: LIMITS + `.done` + `benchmarks/reverse236/audio-probe-236.mjs` — theo lệ đợt 235).
- **JSON đo (6 file, `hidden_files/round236-p3/`):** smoke 5.189.311 B / 4.412 record; long 11.998.527 B; a 8.506.055 B; b 8.565.807 B; c 8.651.777 B; d 8.859.946 B. Tất cả ghi `bundle: index-Be6dw1tm.js`, `abortedW1: false`.
- **Scratch (`hidden_files/round236-p3/`):** script probe/analysis/driver (`*236.py/*.sh/*.mjs`), `driver-236.log` (ghi reboot + khởi động lại), `probe-236-*.log`, `*236-out.txt` (jlive/pf/extract/analyze/drule/r2p/final/flush-pool/5 dives), `longA236-normal-*-clusters.json` (5 file), `longA236-dive-*.log`, `suite236-run.log` (139/139), `analysis236.log`, `write-limits236.sh`.
- **Probe:** `repo-1/benchmarks/reverse236/audio-probe-236.mjs`. Video: `~/workspace/tmp-round195-p3/longA-300s-gop300-720p.mp4`. Profile: `~/workspace/tmp-round236-p3-profiles/`.
- **Nguồn đối chiếu:** `docs/PHASE9_ROUND235_LIMITS.md` (79.738 B / `69282eb7`, kiểm 10:13:15Z), `docs/PHASE9_ROUND235_P3_LIMITS.md`, `docs/PHASE9_ROUND236_T4_LIMITS.md`, `docs/PHASE9_ROUND236_T2_LIMITS.md`, `docs/PHASE9_ROUND236_P2_LIMITS.md`, `docs/PHASE9_ROUND236_P1_LIMITS.md`, `docs/PHASE9_ROUND236_T01_LIMITS.md`, `hidden_files/round236-p4/scratch/`.
- **Đồng hồ:** đồng hồ các luồng lệch ~±33 s (ghi chú đứng từ 235) — mọi so sánh mtime giữa luồng mang sai số này.
