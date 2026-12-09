# PHASE9_ROUND246_T4_LIMITS.md — T4-246 (đo yên #111 + sổ đề xuất)

- Đợt: 246 (đợt thứ 54 thực chạy theo hướng mới — Editing Core, theo P1/P3-246)
- Luồng: T4 (đo yên #111 + sổ đề xuất)
- Boot lúc mở đợt: #204; boot lúc đo xong: #205 (reboot giữa đợt, xem F-246-T4-6). #204: btime 1796599715 = 23:28:35Z, boot_id `a7d0401f-4110-4479-873b-b7f0dada0c61` (xác minh trực tiếp từ /proc lúc mở đợt; khớp brief + T01-246 survey + T56-246 đọc trực tiếp). #205: btime 1796600721 = 23:45:21Z, boot_id `27c587da-14c8-4d8a-8c44-e6455b2fd292` (xác minh trực tiếp từ /proc 23:47:13Z; T56-246 xác nhận reboot lần 24).
- Hạn cứng: 02:35:51Z 07/12/2026 (epoch 1796610951); hạn cờ ~01:35Z; poller cắt 01:30:00Z 07/12 (đúng lệ 240/242/245: cắt trước hạn cứng 1h05m) — poller thoát 01:34:04Z sau khi hết ngân sách 3 attempt (exit 11, xem F-246-T4-8); T4 nộp cờ muộn ~01:45Z (sau hạn cờ ~10 phút vì attempt3 chạy tới 01:33:26Z + analyzer + quét DECODE).
- **CỬA YÊN ĐỢT 246: MỞ 3 LẦN (attempt1/2/3) — 0 LƯỢT HỢP LỆ.** Xem §7.3.
- Mốc đợt 245 (parent ĐÓNG, aggregate 111.389 B / `7fd5fc35`, 278 dòng, 17 bullet (a)–(q) — §14.2 TRỐNG khi T10 đóng và khi parent đọc, ĐỢT SẠCH #28; tổng điền sẵn GIỮ 39; (q) parent-245 = 25): yên #110 0/3 KHÔNG ĐẠT (0 attempt — lỗi setup ngày của T4 + cell trần #202); **P3' 69; median n 64, mean 48,125; gap 5; chuỗi 0-valid 1; labellag/lag5 chuỗi 2; sổ đề xuất 197/200 distinct, occ 296/315**; DECODE chuỗi 64 → 69; W1 chuỗi 0-vi-phạm 1. Các số nền T4-246 dùng dưới đây đều theo §14.2-245 bản parent thật (đã kiểm lại trên đĩa: agg-245 111.389 B / `7fd5fc35`, mtime 20:38:03Z; GAP §173 append 23:44:51Z theo đúng §14.2-245 — xem F-246-T4-15).

## §1. Verdict — Yên #111: 0/3 lượt hợp lệ — KHÔNG ĐẠT

- **F-246-T4-1: Yên #111 0/3 — KHÔNG ĐẠT.** Poller chạy 128 poll thật (2 instance), cửa mở 3 lần, 3 attempt đều exit 0 (probe 20/20) nhưng KHÔNG attempt nào hợp lệ: attempt1 **lớp B VI PHẠM** (B2 load — load1 max 4,54 trong lúc đo); attempt2 **lớp B ĐẠT 5/5 nhưng tickCost median 61,0 ms > 60** (fail-closed, cong F-146-T4-1); attempt3 **lớp B ĐẠT 5/5 nhưng tickCost median 64,0 ms > 60**. Hết ngân sách 3 attempt/đợt, poller thoát 01:34:04Z (exit 11). **P3' GIỮ 69; median n GIỮ 64, mean GIỮ 48,125; gap GIỮ 5; chuỗi 0-valid 1 → 2** (đợt thứ 2 liên tiếp 0 lượt hợp lệ — tiền lệ đợt 245: chuỗi 0-valid 0 → 1). **Chuỗi khớp (q) đề xuất: T10-246 = 26, parent-246 = 27** (parent-245 = 25 → T10-246 = 26 theo (q)-245 và handoff T56-246).
- Sổ đề xuất: **GIỮ 197/200 distinct, occ 296/315 — KHÔNG ĐỔI** (0 lượt hợp lệ, không có seq mới được thăng cấp; xem §3).
- Labellag (b) + lag5: **0 lượt hợp lệ → cả hai chuỗi GIỮ 2** (xem §4; tiền lệ (j)-243: đợt 0 lượt hợp lệ → chuỗi không tiến, không đứt — dù 3 attempt không hợp lệ có labellag (b) ≥5f là 0/8/6 và lag5 events 0/2/2, các số này KHÔNG được tính vào chuỗi).
- **F-246-T4-13: DECODE — 4 cửa marker (S1/D1/S2/D2); quét độc lập ghi nhận 15 file ngoài round246-p3 (P2 ×3 + T5 ×2 + T8 ×4 + T9 ×4 trong S1; P2 ×1 trong D1; P2 ×1 + P1 ×2 repo-1 trong S2; D2 0 file ngoài) + 2 bằng chứng birth-time mới (P1 test sinh trong S1; T2 adapt246.py sinh trong D2); khe G1/G2: 1 file mỗi khe (KHÔNG trong cửa).** T4 CHỈ GHI NHẬN, KHÔNG gán số vi phạm — T10/parent phán. T4 tự thân **0 lần ghi file trong cửa** (xem §7.4). Chuỗi DECODE vào đợt = 69 (parent (h)-245); parent quyết chuỗi sau đợt 246.
- **F-246-T4-9: W1 — 3 cửa** (attempt1/2/3, 01:17:06–01:33:26Z); quét độc lập ghi nhận **T9 ghi trong 2/3 cửa** (`b2-spikes.log` 01:19:15Z trong W1a; `PHASE9_ROUND246_T9_LIMITS.md` 01:30:59Z + `.done` 01:32:45Z trong W1c); W1b sạch. T4 CHỈ GHI NHẬN, KHÔNG gán số vi phạm — T10/parent phán. Chuỗi W1 0-vi-phạm vào đợt = 1; parent quyết chuỗi sau đợt 246.
- **F-246-T4-19: Thử nghiệm (A) — P3 mở DECODE đầu tiên (smoke1) 23:49:43Z = mở +13m52s (SAU 10 phút đầu đợt, ĐÚNG luật 10 phút).** T4 giữ cửa đóng + bỏ qua check-only đến 00:10Z theo thiết kế; check-only đầu tiên thực chạy ở poll #71 (00:38:35Z) vì cửa D2 chặn đến 00:38:18Z (không phải lỗi ngày — xem F-246-T4-14). (A) GIỮ làm lệ đứng hay không — parent quyết (cơ chế (A) phía P3 vẫn đúng luật; phía T4 chạy đúng thiết kế lần này).

## §2. Vì sao cửa chỉ mở 3 lần — 128 poll, 18 poll gần-mở

Gate cần ĐỒNG THỜI gate0 + gate A (load1<2, load5<2, RAM≥1024, lock, blockers=0, cây YES) + không DECODE + qua 00:10Z. 18/128 poll thỏa load1<2 + load5<2 + RAM≥1024 đồng thời:

| Poll | Giờ | load1/load5 | RAM | lock | blockers | gate0 | cây | DECODE | Kết quả |
|---|---|---|---|---|---|---|---|---|---|
| #32–#33 | 00:09:00–00:09:45Z | 0,49–0,61 / 1,76–1,92 | 1.217–1.282 MB | stale-boot | 0 | khong-dat (check-only chưa chạy lần nào) | MD5-KHAC 7b2fc204 | 1 (cửa D2) | Thiếu gate0 + DECODE + cây |
| #42 | 00:16:35Z | 0,49/1,80 | 1.365 MB | stale-boot | 0 | khong-dat | MD5-KHAC | 1 (D2) | Thiếu gate0 + DECODE + cây |
| #53 | 00:24:56Z | 1,12/1,93 | 1.192 MB | stale-boot | 0 | khong-dat | MD5-KHAC | 1 (D2) | Thiếu gate0 + DECODE + cây |
| #64–#65 | 00:33:15–00:34:01Z | 0,43–0,63 / 1,69–1,93 | 1.282–1.374 MB | stale-boot | 0 | khong-dat | MD5-KHAC | 1 (D2) | Thiếu gate0 + DECODE + cây |
| #107–#110 | 01:06:29–01:08:45Z | 0,40–0,66 / 1,33–1,89 | 1.742–2.369 MB | co (T8-246) | 5 | T4-check-only (pb_age 0–3) | YES 7b2fc204 | 0 | Thiếu lock + blockers |
| #120 | 01:16:20Z | 0,81/1,87 | 1.072 MB | co (T8-246) | 2 | T4-check-only (pb_age 3) | YES | 0 | Thiếu lock + blockers |
| #121 | 01:17:06Z | 0,65/1,67 | 1.667 MB | khong | 0 | T4-check-only (pb_age 0) | YES | 0 | **MỞ → attempt1** |
| #123 | 01:22:25Z | 1,06/1,77 | 2.988 MB | khong | 0 | T4-check-only (pb_age 2) | YES | 0 | **MỞ → attempt2** |
| #124–#127 | 01:26:45–01:29:01Z | 0,53–0,96 / 1,07–1,33 | 2.300–2.888 MB | co (T8-246) | 0 | T4-check-only (pb_age 0–3) | YES | 0 | Thiếu lock |
| #128 | 01:29:46Z | 0,66/1,00 | 2.132 MB | khong | 0 | T4-check-only (pb_age 3) | YES | 0 | **MỞ → attempt3 (13 s trước hạn cắt)** |

- 6/18 poll gần-mở rơi vào cửa D2 VÀ thiếu gate0 (check-only bị chặn trong DECODE + cây chưa cập nhật lúc đó); 7/18 poll bị chặn bởi lock `co` của T8-246 (vite port 5490, pid 38407) và/hoặc blockers>0 (vite P1/T8); 3 poll mở cửa thành attempt.
- Cây: ĐẠT 58/128 poll (5× 890955ed + 53× 7b2fc204); MD5-KHAC 70 poll (xem F-246-T4-16). Gate0: T4-check-only 58/128, khong-dat 70/128 (cờ T5 0/128 — xem F-246-T4-7).
- Check-only: chạy 15 lần, **PASS 15/15** (exit 0, 816 B / `72235df2` byte-identical): #71, #73, #77, #81, #85, #89, #93, #97, #101, #105, #109, #113, #117, #121, #125 — tất cả trên #205 sau khi cửa D2 đóng (xem F-246-T4-7). BỎ QUA 70 lần: 62 lần trong cửa DECODE + 8 lần khe tách-pha (trước 00:10Z); 43 lần còn lại là poll không đến lượt chạy check-only theo chu kỳ 4 poll (chỉ tăng PB_AGE, không ghi log).

## §3. Sổ đề xuất — GIỮ 197/200 distinct, occ 296/315 (không đổi)

- **F-246-T4-2: Sổ đề xuất GIỮ 197/200 distinct, occ 296/315.** Đợt 246 có 0 lượt hợp lệ nên không có seq mới được thăng cấp, không có occurrence mới. Ledger gốc `distinct-seq-ledger-244-proposed.json` (197/200 distinct, occ 296/315 — ĐÃ THĂNG CẤP theo (l)-244) KHÔNG đổi; KHÔNG ghi ledger đề xuất mới cho đợt 246 (không có dữ liệu hợp lệ để đề xuất). T4 kiểm tra rồi mới thăng cấp sổ cho đợt sau (quy ước helper) — đợt này không có gì để thăng cấp.
- Ghi nhận (không thăng cấp): stall analyzer trên 3 attempt KHÔNG hợp lệ cho thấy seq 371 (attempt1, P3' DAT) + seq 165/307 (attempt3, P3' DAT) + seq 310 (attempt3, P3' KHÔNG-DAT) — các seq này chỉ được ghi nhận, KHÔNG đưa vào sổ vì attempt không hợp lệ (tiền lệ 245: 0 lượt hợp lệ → không có seq mới).
- Đề xuất T10/parent khi đóng đợt 246: sổ **GIỮ 197/200 distinct, occ 296/315**.

## §4. Median chain / labellag / lag5

- **F-246-T4-3: Median chain — n GIỮ 64, mean GIỮ 48,125; min 39,0; max 60,0; over_60 0. P3' GIỮ 69; gap GIỮ 5.** Đợt 246 có 0 lượt hợp lệ nên chuỗi không thêm lượt nào. Script `build-median-chain-246.py` chạy 01:39Z: quét 212 attempt, hợp lệ 53 (không đổi so với đợt 245); summary mean 48,1604 (tập 53 lượt hợp lệ theo tiêu chí quét, khác verified_core).
- Ledger xcheck: khop 10/47, lech 2 (giống hệt 234/235/236/237/240/241/242/243/244/245); null/thieu 35; problems chỉ là các round 128–129 thiếu attempt-done (đã biết) + round 190/223/238/239 không có thư mục (238/239 MẤT LƯỢT) + round 128/129 tên tickcost dryrun (đã biết). Đợt 246 có 0 lượt hợp lệ (đã ghi trong danh sách "0 lượt hợp lệ (139–246)" — gồm 246; 245 vẫn nằm trong danh sách).
- verified_core: n=64, mean 48,125; claimed P3' 69; gap 5 KHÔNG ĐỔI. File: `median-chain-246.json` (ghi 01:39Z), `median-chain-246-out.txt`.
- **F-246-T4-3b: Labellag (b) + lag5 — 0 lượt hợp lệ; cả hai chuỗi GIỮ 2.** Analyzer chạy đủ trên cả 3 attempt (không hợp lệ) — kết quả chỉ để ghi nhận, KHÔNG tính vào chuỗi (tiền lệ (j)-243): labellag (b) phân phối đầy đủ ≥5f: attempt1 0, attempt2 8 (≥10f 4), attempt3 6 (≥10f 2); (c2) n=1/0/4, ≥5f: 0/0/2; lag5: attempt1 0 occurrence / 0 event, attempt2 8 occurrence / 2 event (lag max +6f, +12f), attempt3 6 occurrence / 2 event (lag max +5f, +13f). Stall P3': attempt1 DAT (1/1 seq), attempt2 không có seq ((c2)=0), attempt3 KHÔNG ĐẠT tròn (2/4 seq — seq 310 KHÔNG-DAT ×2). P1/P3-A1/P7: attempt1 P7 DUNG, attempt2 (c2)=0 (không có seq), attempt3 P7 DUNG.
- **F-246-T4-5: P1/P3-A1/P7 — xem trên (F-246-T4-3b).** F6' ĐÃ ĐÓNG: skiplatest pixel-verified 100,0% cả 3 attempt (xem §5).

## §5. B2 / spike — attempt1 VI PHẠM, attempt2/3 sạch

- **F-246-T4-4: Spike report — 3 attempt, sampler đủ cả 3.** `spike-report-246.py` chạy 01:39Z (ngưỡng load1 ≥ 3,0):
  - attempt1: n=107 mẫu; **39 spike ≥ 3,0; load1 max=4,54; 10 mẫu VƯỢT 4,0** (01:18:44–01:19:02Z, cả trong cửa đo lẫn sau khi JSON 20/20) → **B2 VI PHẠM** (xem classb dưới). Cửa đo (probe-start .. JSON 20/20): 01:17:09–01:18:51Z; cửa lặng: 01:18:51–01:20:48Z.
  - attempt2: n=105 mẫu; **0 spike ≥ 3,0; load1 max=2,02** — sạch.
  - attempt3: n=104 mẫu; **0 spike ≥ 3,0; load1 max=2,66** — sạch.
- LOP B chi tiết:
  - attempt1: B1 DAT (load5 cuối ≤2,5); **B2 VI PHẠM (load1 max 4,54)** — ps-before/after ghi nhận T9 `sampler-autotrigger.py` (pid 10422) + lệnh spawn watcher của T56-246 (pid 35687, exec heredoc dài) + vite của chính T4 (port 5187) đang chạy trong lúc đo (chỉ ghi nhận để parent đối chiếu, không kết luận nguyên nhân); B3/B4/B5 DAT; **LOP-B-TONG: VI PHẠM**.
  - attempt2: B1–B5 DAT; **LOP-B-TONG: DAT 5/5**.
  - attempt3: B1–B5 DAT; **LOP-B-TONG: DAT 5/5**.
- TickCost (cong F-146-T4-1, median tổng ≤60 ms mới hợp lệ): attempt1 n=508 median **64,0** (p90 92,0, max 171); attempt2 n=505 median **61,0** (p90 93,0, max 200; median hậu-flip 59,0 — nhưng verdict tính median tổng); attempt3 n=462 median **64,0** (p90 92,0, max 184). Cả 3 đều >60 — đây là lý do chính yên #111 0/3 dù 2/3 attempt đạt lớp B.
- Perpass (Pearson, mô tả — không kết luận nhân quả): attempt1 r=0,15/−0,03; attempt2 r=0,55/0,58; attempt3 r=−0,02/−0,43.
- C2coverage: attempt1 1/1 (100%); attempt2 (c2)=0; attempt3 4/4 (100%).
- Skiplatest: **F6' ĐÃ ĐÓNG — pixel-verified 100,0% cả 3 attempt** (bar ≥90%).
- Wallbands (wallMs): attempt1 62–70k median 73,0 / 70–80k median 61,0; attempt2 59,0 / 57,5; attempt3 72,0 / 72,0.

## §6. Boot / POSTBOOT / REDO / scripts

- **F-246-T4-6: Reboot #203→#204 lúc 23:28:35Z TRƯỚC đợt (lần thứ 23 liên tiếp); reboot #204→#205 lúc 23:45:21Z GIỮA ĐỢT (lần thứ 24 liên tiếp, 9m30s sau khi đợt mở).** #203 sống 13.552 s (1796599715 − 1796586163 — theo T56-246/T01-246). **#204 sống 1.006 s** (1796600721 − 1796599715 = 16m46s — boot ngắn thứ 2 sau #198 917 s). Reboot #204→#205 giết poller instance 2 sau poll #3 (23:45:26Z) + monitor-246.sh + lệnh chờ của T4; T4 phát hiện 23:46:47Z (poll log dừng ở #3, không còn process poll-wait; boot đã đổi sang #205) và khởi động lại poller 23:47:41Z với POLL_RESUME=3 (instance 3, pid 4281) + monitor (pid 6638) — 3 poll đầu BẢO TOÀN (append vào cùng poll-t4.log; stats tách instance theo dòng start). **Caveat 5 s (ghi rõ, chưa giải thích được):** poll #3 ghi 23:45:26Z trên boot cũ a7d0401f trong khi btime boot mới là 23:45:21Z — 5 s sau thời điểm kernel mới khởi động; có thể do lệch đồng hồ lúc boot VM (clock skew) — T4 ghi cả hai mốc để parent/T01 đối chiếu, KHÔNG tự kết luận.
- **F-246-T4-7: Gate0 — cờ T5 KHÔNG BAO GIỜ áp dụng đợt này; check-only của chính T4 là nguồn gate0 duy nhất — và PASS 15/15.** `round246-t56/POSTBOOT_PASS` KHÔNG tồn tại lúc nào trong đợt (T56-246 MONITOR-ONLY, không viết cờ — xem F-246-T56-13); `round245-t56/POSTBOOT_PASS` KHÔNG TỒN TẠI (T56-245 đề xuất FAIL cho cả #201/#202 nên không viết cờ). → `t5flag=chua-co` 128/128 poll. Check-only của T4: trên #204 chưa kịp chạy lần nào (khe tách-pha tới 00:10Z + cửa D2 + reboot 23:45:21Z trước khi check-only bắt đầu — poll #1–#3 đều "BO QUA (khe tach-pha)"); trên #205 BỎ QUA 62 lần trong cửa DECODE (#7–#18, #20–#70) + 8 lần khe tách-pha (#1–#6, #19 — xem §2), rồi **PASS 15/15 lần chạy** (#71, #73, #77, #81, #85, #89, #93, #97, #101, #105, #109, #113, #117, #121, #125 — exit 0, 816 B / `72235df2` byte-identical, "KET LUAN: DU DIEU KIEN chay WebKit"). Tổng gate0=T4-check-only: 58/128 poll đạt (58 = 15 lần chạy × tuổi ≤3 poll cộng dồn); khong-dat 70/128. **T4 KHÔNG tự chạy --repair** (không cần — cell đã đủ điều kiện; việc khôi phục libs thuộc T56/host replay — tiền lệ F-197-T4-2).
- **F-246-T4-17: POSTBOOT #203 = UNDETERMINED (FINAL ĐỀ XUẤT của T56-246); POSTBOOT #204 = FAIL (ĐỀ XUẤT của T56-246, caveat: không có poll chính thức — selfcheck T01-246 FAIL-signature + đọc trực tiếp T56-246 + chết trần ở boot+16m46s; parent có thể giữ UNDETERMINED, tiền lệ (g)-237); POSTBOOT #205 = PASS (ĐỀ XUẤT của T56-246).** T4 chỉ cung cấp bằng chứng gate0 độc lập cho #205: check-only T4 PASS 15/15 (exit 0, 816 B / `72235df2`) — corroboration cho đề xuất PASS #205 của T56 (cùng poll0/poll1 byte-identical PASS của T56 + watcher check-only poll0 byte-identical). Caveat của T56 cho #205 (quan sát tới boot+~1h03m) được ghi nhận; replay #205 đã hoàn thành từ boot+8m54s (dpkg đóng băng 48+ phút) nên replay muộn đã loại trừ — khác caveat #202 ở 245. POSTBOOT #200 = UNDETERMINED (FINAL — parent (g)-245); POSTBOOT #201/#202 = FAIL (FINAL — parent (g)-245). Parent quyết #203/#204/#205.
- **F-246-T4-18: Replay #205 CHẠY và HOÀN THÀNH (khác #204).** Trên #204: replay os-intent ĐANG CHẠY (preflight-opportunistic pid 814 + apt-get update pid 835 từ 23:35:40Z — T01-246 §2 quan sát) nhưng tới lúc chết dpkg.log VẪN 2 dòng (đọc lần cuối 23:44Z) — chưa cài gói nào. Trên #205: replay chạy 23:47:29–23:54:15Z (boot+2m08s → boot+8m54s); dpkg.log 2 → 40 → 136 → 305 → 1.519 dòng, md5 `7d38994f`, đóng băng từ 23:54:15Z; cache 175, lists 37, gst_sys 269 (watcher-246 polls liên tục từ 00:42:36Z, 0 proc apt/dpkg). T4 quan sát dpkg_lines qua poll: instance 2: 2 → 2; instance 3: 40 → 1.519.
- **F-246-T4-8: Poller 2 instance thật (128 poll) + 3 attempt + 0 test; + 1 instance GIẢ do monitor khởi động lại sau verdict (xem F-246-T4-20).** Instance 2 (pid 5016): 3 poll #1–#3, 23:43:55–23:45:26Z, boot a7d0401f, chết theo reboot. Instance 3 (pid 4281, khởi động lại 23:47:41Z): 125 poll #4–#128, 23:47:41Z–01:29:46Z, boot 27c587da. KHÔNG CHẠY POLL_TEST — bỏ qua có ý để tránh tải WebKit trong khe tách pha P2 (thử nghiệm (A), parent (n)-235; như đợt 237/240/241/242/243/244/245). Instance 1 = poll-test (KHÔNG CHẠY — nhãn dành sẵn, như đợt 242/243/244/245).
- **F-246-T4-10: Lỗi ngày F-245-T4-14 ĐÃ SỬA — KHÔNG tái diễn.** `check-files-246.sh` PASS trước setup (23:42Z — mọi md5 khớp: probe 4291e539, b.json 078938cf, vite config e3e874e1, 10 analyzer; preview.tsx 890955ed == tree-md5.txt lúc setup — cây KHÔNG đổi lúc setup) — quy tắc đợt 158 đã tuân thủ. DEADLINE_S/PHASE_SPLIT_END_S/END_S đã kiểm bằng `date -d` NGAY SAU KHI sed (23:42Z): DEADLINE 2026-12-07T01:30:00Z, PHASE_SPLIT_END 2026-12-07T00:10:00Z, monitor END 2026-12-07T01:35:00Z — đúng ngày UTC 07/12 (không nhầm +07/UTC như đợt 245). Poller KHÔNG gọi lại check-files giữa đợt trừ trước attempt (check-files chỉ gọi trước attempt — cả 3 attempt đều PASS).
- **F-246-T4-11: 5 script T4-227 md5 nguyên** (f9b49ec0 run-attempt-227.sh, ca232bcc run-analyzers-227.sh, 65d26aa2 distinct-seq-227.py, adadb0d5 spike-report-227.py, 9825de19 check-files-227.sh — kiểm lại trong `round227-t4/` lúc 23:42Z). **Caveat setup (tự báo):** lệnh `sed 's/245/246/g'` hàng loạt đã làm hỏng 2 chỗ — (a) `check-files-246.sh`: md5 `1245071c` (analyze-t4-perpass.py) thành `1246071c` → check-files FAIL lần đầu, đã sửa lại `1245071c` và chạy lại PASS; (b) `distinct-seq-ledger-244-proposed.json`: 3 số `245` trong ledger thành `246` → đã khôi phục byte-identical từ bản gốc (`fd36fb50`, kiểm lại md5 sau khi copy). Bài học: **sed hàng loạt 245→246 KHÔNG được chạy trên file dữ liệu (JSON ledger) và literal md5 — chỉ sed trên file script, rồi kiểm lại md5 từng file.**
- REDO: T4 không kiểm thêm trong đợt này (F-226-T8-9 ĐÃ ĐÓNG WONTFIX-by-design bởi parent (k)-233).
- **F-246-T4-16: tree-md5.txt ĐÃ CẬP NHẬT 890955ed → 7b2fc204 giữa đợt (00:42:04Z, sau khi ổn định 50+ poll — xem §7.4); cây ĐẠT 58/128 poll.** Chi tiết đổi cây: 890955ed (setup, 501.148 B, mtime 19:11:41Z) → **7b2fc204 (poll #6 23:49:13Z, mtime 23:48:51Z)**. T4 cập nhật tree-md5.txt lên 7b2fc204 lúc 00:42:04Z (gate CLEAR trước khi ghi; cây ổn định 7b2fc204 từ poll #6 đến #75, 50+ poll — vượt quy tắc 10 poll ổn định của đợt 245). Cây ĐẠT 58/128 poll (5× 890955ed + 53× 7b2fc204); MD5-KHAC 70 poll (70× 7b2fc204-khi-kyd-890955ed, từ poll #6 đến #75). **tree-md5.txt nằm NGOÀI repo-1** (`hidden_files/round246-t4/tree-md5.txt`, đường dẫn tuyệt đối) → LOẠI khỏi paths/new theo lệ r228 (entry loại trừ thứ 6), chỉ đếm trong entries — xem §8. (Khác đợt 245: ở đó cây đổi 2 lần giữa đợt; ở đây cây đổi 1 lần giữa đợt do P1 sửa preview.tsx trong lúc làm sản phẩm — T4 cập nhật 1 lần, sau khi ổn định.)

## §7. Poll / W1 / DECODE

### §7.1 Poller

- Instance 2 (3 poll, #204): 23:43:55–23:45:26Z, boot a7d0401f; RAM 1.129–2.191 MB (≥1024: 3/3; <500: 0); load1<2 0/3, load5<2 0/3, blockers>0: 2, apt>0: 3; gate0 khong-dat 3/3; lock stale-boot 3; dpkg 2 → 2.
- Instance 3 (125 poll, #205): 23:47:41Z–01:29:46Z, boot 27c587da; RAM 525–3.853 MB (≥1024: 107/125; 500–1023: 18/125; <500: 0/125); load1<2 55/125, load5<2 26/125, blockers>0: 52, apt>0: 9; gate0 T4-check-only 58, khong-dat 67; lock co 52, khong 4, stale-boot 69; dpkg 40 → 1.519; chuỗi RAM<500 dài nhất: 0 poll.
- Tổng poll thật: 128. RAM toàn phiên: min 525, max 3.853 MB, ≥1024: 110/128, <500: 0/128.
- Không có instance test (F-246-T4-8).
- Poll "gần-mở" (load1<2 + load5<2 + RAM≥1024): 18/128 — #32, #33, #42, #53, #64, #65 (6 poll, tất cả trong cửa D2 và thiếu gate0) + #107–#110 (4 poll, blockers=5 + lock co) + #120 (blk=2 + lock co) + #121/#123/#128 (3 poll MỞ CỬA) + #124–#127 (4 poll, lock co) — xem §2.
- Cửa DECODE quan sát trong phiên poll (poll flag): **#1 23:49:59–23:55:20Z (~321 s) + #2 23:56:05–23:59:08Z (~183 s) + #3 23:59:54–00:38:35Z (~2.321 s)** — xem `decode-windows-246.txt`. Poller KHÔNG phân biệt được khe G1 (23:53:04–23:53:44Z, 40 s — ngắn hơn chu kỳ poll 45 s) nên gộp S1+D1 thành 1 cửa; P3 §13 tách thành 4 cửa marker (xem §7.2).
- Sau khi poller thoát (01:34:04Z): T4 không quan sát thêm cửa DECODE nào (không còn phiên poll); marker DECODE-MEASURING vẫn vắng lúc kiểm cuối 01:44:33Z.

### §7.2 Quét DECODE — 15 file ngoài round246-p3 trong 4 cửa (ghi nhận, parent phán) + 2 bằng chứng birth-time mới + 0 lần ghi của chính T4 trong cửa

- **F-246-T4-13 (tiếp): Quét độc lập của T4** (`find -newermt` biên theo marker P3 §13 + biên theo poller; quét 374.733 file, chạy 01:39–01:41Z — KHỚP quét của P3-245 từng file theo giờ tường ở S1/D1/S2, TRỪ 2 điểm birth-time mới + khe G1 — xem dưới; P3 đã nộp LIMITS lúc T4 kiểm nên đối chiếu theo driver-246.log + LIMITS P3):
  - **Cửa S1 — smoke lần 1 (marker 23:49:43–23:53:04Z; poll 23:49:59–23:55:20Z gộp với D1):**
    - **P2 `round246-p2/pan246b-results-crosscheck.json` (mtime 23:50:42Z)** — +59 s sau khi marker lên.
    - **T5 `round246-t5/apt-history-205-live-2350Z.txt` + `dpkg-log-205-live-2350Z.txt` (mtime 23:50:29Z)** — +46 s sau khi marker lên; T5-246 §7 TỰ BÁO vi phạm (lệnh kiểm thấy marker HIỆN nhưng `cp` vẫn chạy vô điều kiện).
    - **T8 (4 file):** `round246-t8/extract-246t8.py`, `test-o8gate-glob-246t8.sh`, `test-waiter-glob-246t8.sh`, `wait-gate-246t8.sh`.
    - **T9 (4 file):** `round246-t9/autotrigger-nohup2.out`, `b2watch-nohup2.out`, `driver-nohup2.out`, `sampler-nohup2.out`.
    - **Tổng S1: 11 file ngoài round246-p3 (P2 ×1 + T5 ×2 + T8 ×4 + T9 ×4) — KHỚP P3 §13 từng file.**
    - **Birth-time S1 (mới — P3 chỉ quét mtime): 13 file, gồm P1 `repo-1/apps/web/src/lib/stabilizePreview246P1.test.ts` SINH 23:49:56Z trong S1** (mtime 23:58:16Z — trong S2; P1 tạo file test trong lúc smoke1 rồi sửa tiếp trong smoke2) + 2 file smoke của chính P3 (chủ cửa) + 8 file trùng mtime-list trên + 2 file T8 (test-waiter/wait-gate sinh trong S1).
    - **Repo-1 mtime trong S1: 0 file.**
  - **Cửa D1 — driver run 1 (marker 23:53:44–23:55:08Z; poll gộp trong cửa #1):**
    - **P2 `round246-p2/pan246b-results-crosscheck2.json` (mtime 23:54:07Z)** — +23 s sau khi marker lên.
    - **Tổng D1: 1 file ngoài round246-p3 — KHỚP P3 §13.**
    - **Birth-time D1: 4 file** (3 file của P3 chủ cửa: `driver-246-nohup.out`, `driver-246.log`, `probe-246-longA-normal-long.log` + 1 file P2 trên).
    - **Repo-1: 0 file trong D1.**
  - **Cửa S2 — smoke lần 2 (marker 23:55:36–23:58:50Z; poll 23:56:05–23:59:08Z):**
    - **P1 (2 file repo-1):** `repo-1/apps/web/src/lib/stabilizePreview.ts` (mtime 23:57:21Z) + `stabilizePreview246P1.test.ts` (mtime 23:58:16Z) — công việc sửa stabilize của P1 trong lúc smoke2.
    - **P2 `round246-p2/pan246b-results-crosscheck3.json` (mtime 23:56:28Z)** — +52 s sau khi marker lên.
    - **P3 (chủ cửa, 1 file):** `audio-probe-246-longA-300s-gop300-720p-smoke.json` — công việc đo của P3.
    - **Tổng S2: 3 file ngoài round246-p3 (P2 ×1 + P1 ×2 repo-1) + 1 file chủ cửa — KHỚP P3 §13** (P3 đếm 3 ngoài; file smoke JSON của P3 là của chủ cửa nên không đếm vào 3).
    - **Birth-time S2: 1 file** (P2 crosscheck3 — P1/P3 files sinh trước đó).
    - **Repo-1: 2 file trong S2** (cả hai của P1).
  - **Cửa D2 — driver run 2 (marker 23:59:21–00:38:18Z; poll 23:59:54–00:38:35Z):**
    - **P3 (chủ cửa, 14 file):** `early-rate246.log`, `driver-246-nohup.out`, `probe-246-longA-normal-long.log`, `audio-probe-...-normal-long.json`, `probe-246-longA-normal-a.log`, `audio-probe-...-normal-a.json`, `probe-246-longA-normal-b.log`, `SAMPLER246-ON`, `audio-probe-...-normal-b.json`, `conc246-b.log`, `probe-246-longA-normal-c.log`, `audio-probe-...-normal-c.json`, `conc246-c.log`, `audio-probe-...-normal-d.json` — công việc đo của P3.
    - **Tổng D2: 0 file ngoài round246-p3 (mtime) — KHỚP P3 §13.**
    - **Birth-time D2 (mới — P3 chỉ quét mtime): 13 file, gồm T2 `round246-t2/adapt246.py` SINH 00:00:54Z trong D2** (mtime 00:39:08Z — sau khi cửa đóng; T2 tạo file trong lúc driver run2 chạy, sửa tiếp sau khi cửa đóng) + 12 file của chính P3 (chủ cửa).
    - **Repo-1: 0 file trong D2.**
  - **Khe G1 (23:53:04–23:53:44Z, KHÔNG trong cửa): 1 file theo quét của T4** (P2 `watch-pan-b.log` 23:53:14Z). P3 §13 ghi G1 có 3 file (thêm T9 `driver.out` + `headroom-log.txt`) — T4 kiểm trực tiếp: 2 file T9 này có mtime **01:05:50Z** lúc T4 quét (01:39Z), tức T9 đã ghi đè lại SAU khi P3 quét; P3 ghi đúng theo thời điểm quét của P3, T4 ghi đúng theo thời điểm quét của T4 — không mâu thuẫn, chỉ khác thời điểm quan sát.
  - **Khe G2 (23:55:08–23:55:36Z, KHÔNG trong cửa): 1 file** (P2 `watch-pan-b2.log` 23:55:31Z — TRƯỚC khi marker S2 lên 23:55:36Z) — KHỚP P3 §13 (P3 đã đính chính file này không thuộc S2).
  - **Tổng trong 4 cửa: 15 file ngoài round246-p3 (mtime) — KHỚP P3 §13 từng file; cộng 2 bằng chứng birth-time mới (P1 test sinh trong S1, T2 adapt246.py sinh trong D2).**
  - File của chính T4 trong 4 cửa: KHÔNG CÓ (xem §7.4).
  - **T4 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm** — T10/parent phán (tiền lệ 241/242/243/244/245). Chuỗi DECODE vào đợt 246 = 69 (parent (h)-245); parent quyết chuỗi sau đợt 246 + có gán số vi phạm cho các file trên hay không.
- Thử nghiệm (A) — xem §7.1/F-246-T4-19: T4 giữ cửa đóng + bỏ qua check-only đến 00:10Z theo thiết kế (poll #1–#19, 0 vi phạm của T4 trong khe); P3 mở DECODE đầu tiên (smoke1) 23:49:43Z = mở +13m52s, SAU 10 phút đầu đợt (hết 23:45:51Z) nên ĐÚNG luật 10 phút (tiền lệ (A)-243: +42m10s; (A)-244: +10m10s; (A)-245: +23m00s — đợt này +13m52s). Lưu ý: check-only đầu tiên của T4 chạy ở poll #71 (00:38:35Z) — muộn hơn mốc 00:10Z vì cửa D2 chặn đến 00:38:18Z, không phải do lỗi setup (khác đợt 245).

### §7.3 W1 — 3 cửa (attempt1/2/3); T9 ghi trong 2/3 cửa

- **Cửa W1a — attempt1 (01:17:06–01:20:59Z):** quét độc lập (374.733 file): **1 file ngoài round246-t4: T9 `round246-t9/b2-spikes.log` (mtime 01:19:15Z)** — rõ ràng trong cửa (cách mép mở 2m09s, cách mép đóng 1m44s — không phải vùng biên). Birth-time: 11 file, tất cả của chính T4 (check-only #121, ps-before/after, dpkg-lines-before, apt-history-before, marker-t4, vite-5187 log, sampler log, run-webkit log, JSON, stop-sampler). Repo-1: 0 file.
- **Cửa W1b — attempt2 (01:22:26–01:26:10Z): SẠCH.** 0 file mtime ngoài round246-t4; repo-1: 0 file; birth-time: 10 file, tất cả của chính T4.
- **Cửa W1c — attempt3 (01:29:47–01:33:26Z):** quét độc lập: **2 file repo-1: T9 `docs/PHASE9_ROUND246_T9_LIMITS.md` (mtime 01:30:59Z, 36.419 B) + `PHASE9_ROUND246_T9_LIMITS.md.done` (mtime 01:32:45Z, 0 B)** — T9 nộp cờ trong lúc attempt3 của T4 đang chạy; cả hai đều rõ ràng trong cửa (LIMITS cách mép mở 1m12s, .done cách mép đóng 41 s — không phải vùng biên). Birth-time: 12 file (2 file T9 trên + 10 file của chính T4). Hidden_files ngoài round246-t4: 0 file.
- **Biên cửa W1:** dùng [giờ CUA YEN MO của poller, giờ attempt-done] — marker-t4-attempt* sinh đúng giờ CUA YEN MO (01:17:06.781Z / 01:22:26.242Z / 01:29:47.328Z, kiểm trực tiếp); marker W1-ACTIVE được gỡ trong trap EXIT TRƯỚC khi ghi attempt-done nên cửa thật hẹp hơn biên dùng để quét tối đa vài giây — các file T9 ghi nhận đều cách mép ≥41 s nên không bị ảnh hưởng bởi sai số biên này.
- **T4 CHỈ GHI NHẬN sự kiện, KHÔNG gán số vi phạm** — T10/parent phán. Chuỗi W1 0-vi-phạm vào đợt = 1 (parent (i)-245); parent quyết chuỗi sau đợt 246.
- Ghi chú: P3-246 §13 và T56-246 §15 đều ghi "0 cửa W1 quan sát được / không biết T4 có mở cửa sau khi P3/T56 viết LIMITS" — vì T4 mở cửa muộn (01:17Z trở đi), sau khi P3 (00:53Z) và T56 (~00:48Z) đã nộp cờ. T4 ghi rõ để T10/parent khỏi tưởng P3/T56 đã xác nhận toàn đợt.

### §7.4 DECODE — 0 lần ghi của chính T4 trong cửa + quy trình gate + lỗi monitor mới

- **F-246-T4-13 (tóm): DECODE — T4 tự thân 0 lần ghi file trong cả 4 cửa.** Kiểm chứng độc lập bằng `find -newermt` trên toàn bộ `round246-t4/`: 0 file có mtime trong S1/D1/S2/D2. Các lần ghi của T4 đều có kiểm gate CLEAR riêng và đều rơi NGOÀI mọi cửa: setup (mkdir + copy + sed, 23:42–23:43Z, trước cửa S1); NHAP (23:43:55Z); cập nhật tree-md5.txt (00:42:04Z — sau khi cửa D2 gỡ 00:38:18Z); stats/median-chain/spike (01:39Z); quét DECODE (01:39–01:41Z); LIMITS này (01:44Z). Khởi động lại poller 23:47:41Z (TRƯỚC cửa S1) và monitor dùng redirect `/dev/null` — 0 lần chạm file trong cửa. Check-only BỎ QUA ở mọi poll trong cửa DECODE (62 lần); không có file blockers-ps/list-#20–#70 hay postboot-gate0wait-#20–#70 nào trên đĩa — kiểm chứng độc lập (blockers files hiện có: #2, #3, #4, #6 trước S1 + #71–#120 sau D2; postboot logs: #71–#125 sau D2).
- **F-246-T4-12 (quy trình gate của T4):** kiểm tay 6 marker 23:40:42Z (CLEAR) trước mkdir/copy setup + kiểm gate246.sh CLEAR 23:42:48Z trước khi viết tree-md5.txt + kiểm gate246.sh CLEAR riêng trước MỌI lần ghi/sửa hậu xử lý (cập nhật tree-md5.txt 00:42:04Z, sửa stats/scan-windows 01:39Z, stats 01:39Z, median-chain 01:39Z, spike 01:39Z, scan-windows 01:39Z, LIMITS này 01:44:33Z) + kiểm tay 6 marker 23:47:13Z (phát hiện boot đã đổi sang #205 — T4 khởi động lại poller + monitor). 0 lần kiểm THẤY marker HIỆN trước khi ghi; 0 BLOCKED.
- **F-246-T4-20 (MỚI — lỗi monitor của chính T4, tự báo): Monitor khởi động lại poller SAU KHI poller đã thoát có verdict.** Poller chính thoát 01:34:04Z sau eval attempt3 (hết ngân sách 3/3, exit 11 — xem F-246-T4-1). Monitor-246.sh (END_S 01:35:00Z) ở lần kiểm ~01:34:36Z thấy không còn process poller và khởi động lại instance mới (POLL_RESUME=128, POLL_INST=i3) — vì monitor chỉ chặn khởi động lại khi thấy chuỗi "HET HAN CHO 01:30Z" trong poll-t4.log, mà poller thoát có verdict (exit 0/11) KHÔNG ghi chuỗi đó. Instance giả thoát ngay 01:34:36Z (exit 5) sau khi ghi 3 dòng log rác vào poll-t4.log/chain-t4.log: dòng start 01:34:36Z + "HET HAN CHO 01:30Z — GATE DO LUC HET HAN (poll cuoi #128): gate0(co-T5=chua-co,postboot_exit=chua-chay) gateA-RAM(0MB<1024) load1(9) load5(9) cay(?)" (giá trị mặc định rác — instance mới chưa poll lần nào đã chạm deadline) + "HET HAN CHO 01:30Z — 0 attempt" (SAI cho cả đợt — chỉ là bộ đếm của instance mới). Instance giả cũng ghi đè `decode-windows-246.txt` (cùng nội dung 3 cửa, chỉ khác timestamp "poller thoat 01:34:36Z"). Thiệt hại: 0 poll sai (instance giả 0 poll; stats-246.py loại instance rỗng); 3 dòng log rác cần T10/parent bỏ qua khi đọc. Bài học + sửa cho 247: **monitor phải chặn khởi động lại khi poller đã thoát có verdict — kiểm thêm các chuỗi "LUOT HOP LE" / "DA HET 3 ATTEMPT" / "thoat poller" trong poll-t4.log, không chỉ "HET HAN CHO".**
- **F-246-T4-14 (ĐÃ SỬA — lỗi ngày đợt 245 không tái diễn):** xem F-246-T4-10 — dates verified bằng `date -d` ngay sau sed; poller chạy đúng hạn cắt 01:30:00Z; check-only chạy đúng chu kỳ sau 00:10Z.
- **F-246-T4-15: GAP đổi TRONG LÚC T4 đo — ghi nhận, KHÔNG phán nguồn gốc (đã xác minh là công việc hợp lệ).** GAP: lúc T4 mở đợt: 1.841.544 B / `7406061483257a75819d4e229b0b0b52`; lúc T4 kiểm 01:39Z: GAP **1.857.586 B / `5df1eb145ef54bb29603ebc934060c10`**, mtime **23:44:51Z** (+16.042 B) — T01-246 append **§173 (Đợt 245)** theo §14.2-245 bản parent thật (nguồn ghi rõ ở §173 dòng đầu: append sau khi kiểm agg-245 111.389 B / `7fd5fc35`; KHÔNG trích narrative giả; KHÔNG tự phán đợt sạch/pre-fill). Lần ghi 23:44:51Z rơi vào lúc T4 đang chạy poll #1–#3 (giữa lúc poller chạy và lúc reboot); không có cửa DECODE nào mở lúc đó nên không ảnh hưởng quét DECODE. (Khác đợt 245: ở đó GAP đổi 17:45:34Z trong lúc T4 setup; ở đây đổi 23:44:51Z trong lúc T4 đang poll.)

## §8. Nguồn / F-numbers / handoff cho T10 và parent

### F-numbers T4-246 (tóm tắt)

| Số | Nội dung |
|---|---|
| F-246-T4-1 | Yên #111 0/3 — KHÔNG ĐẠT (3 attempt exit 0: att1 lớp B VI PHẠM, att2/3 tickCost 61,0/64,0 >60); P3' GIỮ 69; median n GIỮ 64, mean GIỮ 48,125; gap GIỮ 5; chuỗi 0-valid 1 → 2 |
| F-246-T4-2 | Sổ đề xuất GIỮ 197/200 distinct, occ 296/315 (0 lượt hợp lệ, không đổi) |
| F-246-T4-3 | Median chain GIỮ (verified_core n 64, mean 48,125, gap 5); labellag/lag5 GIỮ 2 (0 lượt hợp lệ; số attempt không hợp lệ chỉ ghi nhận) |
| F-246-T4-4 | Spike/B2 — att1 B2 VI PHẠM (load1 max 4,54, 10 mẫu >4,0); att2/3 sạch (max 2,02/2,66) |
| F-246-T4-5 | P1/P3-A1/P7 — att1 P7 DUNG, att2 (c2)=0, att3 P7 DUNG; F6' ĐÃ ĐÓNG (skiplatest 100% ×3) |
| F-246-T4-6 | Reboot #204→#205 lúc 23:45:21Z giữa đợt (lần thứ 24 liên tiếp); #204 sống 1.006 s; poller+monitor chết theo reboot, KHỞI ĐỘNG LẠI (POLL_RESUME=3); caveat 5 s (poll #3 23:45:26Z vs btime 23:45:21Z) |
| F-246-T4-7 | Gate0: cờ T5 không áp dụng lần nào; check-only T4 PASS 15/15 (816 B / 72235df2 byte-identical); T4 KHÔNG tự --repair |
| F-246-T4-8 | Poller 2 instance thật (128 poll) + 3 attempt + 0 test; khởi động lại sau reboot (POLL_RESUME=3); 0 poll mất (3 poll đầu bảo toàn) |
| F-246-T4-9 | W1: 3 cửa; T9 ghi trong W1a (b2-spikes.log 01:19:15Z) + W1c (LIMITS 01:30:59Z + .done 01:32:45Z); W1b sạch; T4 KHÔNG gán số vi phạm; chuỗi 0-vi-phạm vào đợt = 1, parent quyết |
| F-246-T4-10 | Không lỗi setup ngày (đã sửa F-245-T4-14 — dates verified bằng date -d); check-files PASS trước setup |
| F-246-T4-11 | 5 script T4-227 md5 nguyên; sed hàng loạt làm hỏng 2 chỗ (md5 perpass + ledger JSON) — đã sửa/khôi phục byte-identical |
| F-246-T4-12 | Quy trình gate của T4: kiểm 6 marker trước MỌI lần ghi; cập nhật tree-md5 00:42:04Z gate CLEAR; 0 lần ghi trong cửa DECODE; 0 BLOCKED |
| F-246-T4-13 | DECODE — quét độc lập 374.733 file: S1 11 + D1 1 + S2 3 ngoài (+1 chủ cửa) + D2 0 ngoài (+14 chủ cửa); repo-1: 2 file (P1, S2); birth-time mới: P1 test sinh trong S1, T2 adapt246.py sinh trong D2; khe G1 1 + G2 1; T4 tự thân 0 lần ghi trong cửa; T4 KHÔNG gán số vi phạm |
| F-246-T4-14 | Lỗi ngày F-245-T4-14 ĐÃ SỬA (dates verified, poller đúng hạn, check-only đúng chu kỳ) |
| F-246-T4-15 | GAP đổi 23:44:51Z (+16.042 B — T01-246 append §173 theo §14.2-245 bản parent thật), hợp lệ |
| F-246-T4-16 | tree-md5.txt ĐÃ CẬP NHẬT 890955ed → 7b2fc204 (00:42:04Z); cây ĐẠT 58/128 poll; file nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228 entry loại trừ thứ 6) |
| F-246-T4-17 | POSTBOOT #203 UNDETERMINED / #204 FAIL / #205 PASS (đề xuất của T56-246; T4 corroboration #205 bằng check-only PASS 15/15; parent quyết) |
| F-246-T4-18 | Replay #205 chạy 23:47:29–23:54:15Z, dpkg 1.519 dòng md5 7d38994f đóng băng từ 23:54:15Z; #204 replay chết trước khi cài xong (dpkg 2 dòng) |
| F-246-T4-19 | Thử nghiệm (A): P3 mở DECODE đầu +13m52s (ĐÚNG luật 10 phút); T4 giữ cửa đóng đến 00:10Z theo thiết kế; check-only đầu tiên poll #71 (00:38:35Z) do D2 chặn |
| F-246-T4-20 | Monitor khởi động lại poller SAU verdict (lỗi mới): instance giả 01:34:36Z, 0 poll, 3 dòng log rác + ghi đè decode-windows-246.txt (cùng nội dung); sửa cho 247: monitor chặn cả khi poller thoát có verdict |

### Trạng thái nộp cờ (lúc T4 đóng, ~01:45Z)

- 11 cờ đã nộp trước T4 (P1, P2, P3, P4, T01, T2, T56, T5, T7, T8, T9 — đều có LIMITS + `.done`; T8 nộp muộn — LIMITS 01:39:09Z, 45.107 B / `7fcf89b5`); T4 là cờ thứ 12. T10 chưa có `.done` lúc T4 kiểm (01:44Z).
- Đề xuất T10/parent khi đóng đợt 246:
  - (a) Yên #111 0/3 — **KHÔNG ĐẠT** (3 attempt exit 0, 0 lượt hợp lệ: att1 lớp B VI PHẠM, att2 tickCost 61,0 ms, att3 tickCost 64,0 ms — cả hai đều >60); **P3' GIỮ 69; median n GIỮ 64, mean GIỮ 48,125; gap GIỮ 5; chuỗi 0-valid 1 → 2.**
  - (b) Sổ đề xuất **GIỮ 197/200 distinct, occ 296/315** (0 lượt hợp lệ, không có gì để thăng cấp; seq stall của attempt không hợp lệ chỉ ghi nhận).
  - (c) Phán chuỗi labellag (b) 0-occ và chuỗi lag5 0-event: 0 lượt hợp lệ → **cả hai GIỮ 2** (tiền lệ (j)-243; số attempt không hợp lệ: labellag (b) ≥5f 0/8/6, lag5 events 0/2/2 — không tính vào chuỗi).
  - (d) W1: **3 cửa** (attempt1/2/3); T9 ghi trong W1a (`b2-spikes.log` 01:19:15Z) + W1c (LIMITS 01:30:59Z + `.done` 01:32:45Z); W1b sạch; chuỗi W1 0-vi-phạm vào đợt = 1 — **parent quyết chuỗi sau đợt 246 + có gán số vi phạm cho T9 hay không**.
  - (e) Phán F-246-T4-6 (reboot #204→#205 giữa đợt, lần thứ 24 liên tiếp; #204 sống 1.006 s; caveat 5 s poll #3 vs btime) và F-246-T4-7 (gate0 chỉ dựa được vào check-only của chính T4 và PASS 15/15; cờ T5 không áp dụng lần nào) và F-246-T4-17 (**POSTBOOT #203 = UNDETERMINED / #204 = FAIL / #205 = PASS** — đề xuất của T56-246, parent quyết; T4 corroboration cho #205 bằng check-only PASS 15/15 byte-identical; caveat replay muộn của T56 cho #205 đã loại trừ được) và F-246-T4-18 (replay #205 hoàn thành, #204 chết trước khi cài xong — có cần parent can thiệp gì cho đợt 247 không?).
  - (f) Ghi nhận cây đổi 1 lần giữa đợt (890955ed → 7b2fc204, mtime 23:48:51Z) và T4 cập nhật tree-md5.txt lên 7b2fc204 lúc 00:42:04Z sau 50+ poll ổn định (F-246-T4-16); cây ĐẠT 58/128 poll; tree-md5.txt nằm NGOÀI repo-1 → LOẠI khỏi paths/new (lệ r228 entry loại trừ thứ 6).
  - (g) Ghi nhận thử nghiệm tách pha (A): P3 mở DECODE đầu tiên +13m52s (ĐÚNG luật 10 phút); T4 giữ cửa đóng đến 00:10Z theo thiết kế, check-only đầu tiên chạy poll #71 (00:38:35Z) do cửa D2 chặn; (A) GIỮ làm lệ đứng hay không — parent quyết.
  - (h) Ghi nhận DECODE đợt 246: 4 cửa marker (S1 smoke1 23:49:43–23:53:04Z + D1 run1 23:53:44–23:55:08Z + S2 smoke2 23:55:36–23:58:50Z + D2 run2 23:59:21–00:38:18Z; poller quan sát KHỚP trong độ phân giải 45 s, trừ khe G1 40 s bị gộp S1+D1); quét độc lập của T4 — S1 11 file (P2 ×1 + T5 ×2 tự báo vi phạm + T8 ×4 + T9 ×4) + D1 1 file (P2 ×1) + S2 3 file ngoài (P2 ×1 + P1 ×2 repo-1) + D2 0 file ngoài (14 file chủ cửa P3) + **2 bằng chứng birth-time mới** (P1 test sinh trong S1, T2 adapt246.py sinh trong D2) + khe G1 1 file / G2 1 file (KHÔNG trong cửa) + **0 lần ghi file của chính T4 trong cửa**; repo-1: 2 file (P1, S2); chuỗi DECODE vào đợt = 69 (parent (h)-245) — parent quyết chuỗi sau đợt 246 + có gán số vi phạm cho các file trên hay không.
  - (i) Ghi nhận GAP đổi 23:44:51Z trong lúc T4 đang poll (F-246-T4-15) — công việc T01-246 (append §173 theo §14.2-245 bản parent thật), hợp lệ.
  - (j) Ghi nhận lỗi monitor khởi động lại poller sau verdict (F-246-T4-20 — instance giả 01:34:36Z, 0 poll, 3 dòng log rác; T10/parent bỏ qua 3 dòng này khi đọc poll-t4.log) + lỗi ngày F-245-T4-14 đã sửa (F-246-T4-14) + caveat sed hàng loạt làm hỏng md5/ledger đã khôi phục (F-246-T4-11).
  - (k) Chuỗi khớp (q) đề xuất: T10-246 = 26, parent-246 = 27 (parent-245 = 25; không có T10-238/239 trong chuỗi).

### Nguồn

- GAP: `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md` (lúc mở đợt 246: 1.841.544 B / `7406061483257a75819d4e229b0b0b52`; lúc T4 kiểm 01:39Z: 1.857.586 B / `5df1eb145ef54bb29603ebc934060c10`, mtime 23:44:51Z — T01-246 append §173 theo §14.2-245 bản parent); aggregate-245 bản parent: `docs/PHASE9_ROUND245_LIMITS.md` (111.389 B / `7fd5fc35`, 278 dòng, 17 bullet, mtime 20:38:03Z — parent đóng lượt 03:20 +07 07/12, đợt sạch #28).
- Thư mục làm việc: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round246-t4/` (xem Phụ lục B).
- Bằng chứng DECODE: `decode-windows-246.txt` (3 cửa theo poll; ghi đè bởi instance giả 01:34:36Z — cùng nội dung) + `scan-windows-246-out.txt` (quét 374.733 file) + driver-246.log của P3 (mốc marker) + LIMITS P3-246 §13 (4 cửa marker + quét đối chiếu) + LIMITS T56-246 (1 cửa gộp 23:55:36–00:38:18Z — T56 không phân biệt khe G2).
- Bằng chứng gate0: `postboot-t4-246-gate0wait-i3-*.log` (15 file: #71, #73, #77, #81, #85, #89, #93, #97, #101, #105, #109, #113, #117, #121, #125 — tất cả exit 0, 816 B / `72235df2`, "KET LUAN: DU DIEU KIEN chay WebKit") + T56-246 LIMITS (POSTBOOT #203/#204/#205 đề xuất; poll0/poll1 #205 byte-identical 816 B / `72235df2`).
- Bằng chứng cây: poll #1–#5 tree=YES:md5=890955ed → poll #6 MD5-KHAC:7b2fc204 (23:49:13Z) → poll #76 tree=YES:md5=7b2fc204 (00:42:32Z, sau khi T4 cập nhật tree-md5.txt 00:42:04Z); `preview.tsx` mtime 23:48:51Z (7b2fc204).
- Bằng chứng reboot: btime/boot_id trực tiếp từ /proc (23:40:42Z + 23:47:13Z) + poll #3→#4 đổi boot + T56-246/T01-246 đồng thuận (lần 23 + 24).

## Phụ lục A — Poll stats

- Instance 2 (3 poll, #204): 23:43:55–23:45:26Z, boot a7d0401f; RAM 1.129–2.191 MB (≥1024: 3/3; <500: 0/3); load1<2 0/3, load5<2 0/3, blockers>0: 2, apt>0: 3; gate0 khong-dat 3/3; lock stale-boot 3; dpkg 2 → 2; chuỗi RAM<500 dài nhất: 0 poll.
- Instance 3 (125 poll, #205): 23:47:41Z–01:29:46Z, boot 27c587da; RAM 525–3.853 MB (≥1024: 107/125; 500–1023: 18/125; <500: 0/125); load1<2 55/125, load5<2 26/125, blockers>0: 52, apt>0: 9; gate0 T4-check-only 58, khong-dat 67; lock co 52, khong 4, stale-boot 69; dpkg 40 → 1.519; chuỗi RAM<500 dài nhất: 0 poll.
- Tổng poll thật: 128. RAM toàn phiên: min 525, max 3.853 MB, ≥1024: 110/128, <500: 0/128.
- Instance 4 (giả, do monitor khởi động lại sau verdict): 0 poll — stats loại (xem F-246-T4-20).
- Không có instance test (F-246-T4-8).
- Poll "gần-mở" (load1<2 + load5<2 + RAM≥1024): 18/128 — #32, #33, #42, #53, #64, #65 (trong cửa D2 + thiếu gate0) + #107–#110 (blockers=5 + lock co) + #120 (blk=2 + lock co) + #121/#123/#128 (MỞ CỬA) + #124–#127 (lock co) — xem §2.
- File: `stats-246-out.txt`, `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `decode-windows-246.txt`, `postboot-t4-246-gate0wait-i3-*.log` (15 file), `scan-windows-246-out.txt`.

## Phụ lục B — Danh sách file round246-t4/ (tham chiếu — chỉ file text, KHÔNG binary)

- Script: `gate246.sh`, `poll-wait-t4-246.sh`, `run-attempt-246.sh`, `run-analyzers-246.sh`, `check-files-246.sh`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `analyze-t4-*.py` (10), `distinct-seq-246.py`, `spike-report-246.py`, `stats-246.py`, `build-median-chain-246.py`, `scan-windows-246.py`, `scan-windows-246-outer.py`, `monitor-246.sh`, `tree-md5.txt` (7b2fc204), `probe121t3-ghost-k7.webkit.mjs`, `b.json`, `vite.t4-temp.config.mjs`.
- Ledger: `distinct-seq-ledger-244-proposed.json` (197/200 distinct, occ 296/315 — ĐÃ THĂNG CẤP theo (l)-244, KHÔNG đổi đợt này; KHÔNG ghi ledger đề xuất mới cho đợt 246).
- Output: `poll-t4.log`, `poll-t4.err.log`, `chain-t4.log`, `stats-246-out.txt`, `median-chain-246.json` + `median-chain-246-out.txt`, `spike-report-246-out.txt`, `decode-windows-246.txt`, `postboot-t4-246-gate0wait-i3-*.log` (15 file), `blockers-ps/list-*.txt` (51 bộ — KHÔNG có file #20–#70, đúng luật không lưu snapshot trong cửa DECODE), `NHAP-246-T4.txt` (nháp làm việc), `scan-windows-246-out.txt`, `monitor-246.log` (0 byte — monitor ghi ra /dev/null).
- Attempt: 3 attempt (attempt1/2/3-27c587da, đều exit 0): `attempt-done-attempt*-27c587da` (3 file) + `preview-b-f3-flip-webkit-t4-attempt*-27c587da.json` (2.810.338 / 2.766.815 / 2.587.644 B) + `classb-t4-attempt*-27c587da.txt` (17.745 / 17.754 / 17.752 B) + `analyze-t4-attempt*-27c587da-*.txt` (10 analyzer × 3 attempt) + `load-mid-t4-attempt*-27c587da.log` (8.954 / 8.843 / 8.755 B) + `ps-before/after`, `dpkg-lines-before`, `apt-history-before`, `vite-5187-*.log`, `run-webkit-*.log`, `marker-t4-attempt*`, `stop-sampler-t4-attempt*`.
- KHÔNG stage: không có file binary nào trong batch T4; JSON đo là dữ liệu attempt (nằm trong hidden_files, không đưa vào repo-1).
