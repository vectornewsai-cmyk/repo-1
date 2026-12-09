# LIMITS — Phase 9 đợt 206, T9: HEADROOM 0/0/0 + CỬA SỔ THOÁNG #140 KHÔNG QUAN SÁT ĐƯỢC + E-247: #140 0 CEIL NHƯNG THIẾU 25 PHÚT ĐẦU BOOT + ENOSPC #140 = 117 + live-check #25 KHÔNG ĐẠT

## 0. Tóm tắt

- **HEADROOM: 3 lần đo, 1 boot — 0 / 0 / 0** (open 0 lúc 11:38:24Z boot+~25m + mid-late 0 lúc 12:50:08Z + close 0 lúc 13:45:10Z; trần inotify **63.737 KHÔNG ĐỔI**). **Cửa sổ thoáng #140 (11:14:27–11:14:58Z) ĐÃ ĐÓNG trước khi T9 spawn (11:37Z)** — KHÔNG quan sát được (như #137/#139). Không có probe postboot trong cửa sổ đợt này.
- **BALLOON — E-247: #140 0 CEIL / 129 mẫu chính + 0 CEIL / 128 mẫu live — KHÔNG GHIM.** Balloon max 5.891.972 kB (< 6M; 0 mẫu ≥6M); **0 đợt ghim**. Phủ boot+25m03s → boot+2h33m; **thiếu ~25 phút đầu boot** (spawn muộn do reboot) — **T9 đề xuất KHÔNG tính #140 là boot sạch thứ 2/3 (chuỗi GIỮ 1) — xem §2.1 F-206-T9-6**. **Sàn 6.050.608 kB: 0 lần — tổng GIỮ 5. Sag 6.247.216 kB: 0 lần — tổng GIỮ 9.**
- **ENOSPC #140 = 117 lúc đóng (3 lúc mở → 62 lúc mid → 66 lúc mid-late → 115 lúc close → 117 lúc đóng; cả hai grep KHỚP từng lần). Chuỗi đợt có lỗi thật 52 → 53 (ĐỀ XUẤT).** Dòng đầu 11:16:30Z = boot+~184s; dòng cuối 13:46:20Z. Nhịp ~0,9 dòng/phút — nhanh gần gấp đôi #139 (0,47).
- **Guard: 0 mẫu ≥ guard 6.291.456 kB — max avail 3.248.476 kB. 0 lần chạy birefnet — lần thứ 58 liên tiếp.**
- **Auto-trigger: LIVE 128 mẫu đợt này, tất cả `trigger=watch consec=0`, 0 FIRE. Tổng live từ 03:14Z 25/11: 2.128 mẫu (2.000 tới hết đợt 205 + 128 đợt 206), 0 FIRE.**
- **REBOOT #140 TRONG KHOẢNG MỞ ĐỢT (btime 11:13:26Z, sau khi đợt 205 đóng 11:12Z, trước khi T9 spawn 11:37Z).** Gap #139→#140 = 7.156 s (1h59m16s — KHỚP T01/T7/T56). T9 chạy trọn trên 1 boot #140, KHÔNG reboot thêm (max gap sampler 61 s).
- **RAM: 129 mẫu chính + 128 mẫu live, 11:38:29–13:46:44Z, 1 boot.** Max 3.248.476 kB; min **451.628 kB** (chính 12:22:34Z) / 390.276 kB (live 12:18:43Z); KHÔNG phá kỷ lục thấp nhất 325.284 kB (đợt 204). Gate A 75/129 (chính) / 70/128 (live). Load1 <4,0: 91/129 (chính) / 92/128 (live). Load1 max 14,97 / 14,99.
- **Lượt yên #74 (T4): 0/3 attempt hợp lệ — KHÔNG CÓ LƯỢT HỢP LỆ (chuỗi GIỮ 0 — đã 0 từ #73); kiểm chứng live lần 25: KHÔNG ĐẠT — T9 xác nhận độc lập (KHÔNG có cửa sổ hợp lệ) — chuỗi live ĐẠT GIỮ 0.**
- **B2: 563 spike THẬT (tất cả trên #140)** — spike cuối 13:37:39Z. `ps` 0 lần đứng đầu.
- **0 VI PHẠM phía T9 theo luật đứng — NHƯNG T9 tự báo 1 điểm mới (xem §6 F-206-T9-2):** ghi `w1-check-mid.log` trong W1c lúc 12:44:53Z (chính là lần kiểm W1 đã cứu mid probe khỏi chồng lấn) + daemon append log đo lường trong cả 3 W1 (mẫu đứng, parent đã phán KHÔNG VI PHẠM ở (p)-205). T9 đóng ~13:55Z — TRONG hạn cờ ~14:00Z / hạn cứng 14:35:51Z. Không push, không sửa production, không chạy birefnet.

## 1. Headroom inotify (probe K8, cap 30.000)

| Thời điểm (UTC) | Headroom | Boot | Trần | Bối cảnh |
|---|---|---|---|---|
| 11:38:24Z | **0** | #140 fc4892ae | 63.737 | probe open-206 (boot+~25m) |
| 12:50:08Z | **0** | #140 | 63.737 | probe mid-206-late (bằng tay, sau khi W1c kết thúc — xem F-206-T9-4) |
| 13:45:10Z | **0** | #140 | 63.737 | probe close-206 (driver; boot+2h31m44s) |

- **CỬA SỔ THOÁNG #140: KHÔNG QUAN SÁT ĐƯỢC.** Boot btime 11:13:26Z; cửa sổ boot+61–92s (11:14:27–11:14:58Z) ĐÃ ĐÓNG trước khi T9 spawn (11:37Z) — T9 spawn muộn vì reboot xảy ra giữa lúc đợt 205 đóng và khi lượt cron giao việc. Như #137/#139.
- Headroom cuối phiên: 0 (cạn hoàn toàn — cả 3 lần đo đều 0, đợt đầu tiên cả 3 lần đều 0 kể từ khi đo headroom). Trần KHÔNG ĐỔI trong đợt (63.737 cả 3 lần đo). Không có dữ kiện cửa sổ thoáng mới đợt này.
- Chẩn đoán đứng (đợt 204): cạn kiệt là host-side (~61k watch giữ ngoài cell; đếm trực tiếp trong cell chỉ vài fd/watch).

## 2. RAM khả dụng (tổng 8.124.900 kB; swap 1.048.572 kB) — sampler 129 mẫu chính + 128 mẫu live, 11:38:29–13:46:44Z, 1 boot

`/proc/meminfo` MemTotal 8.124.900 kB; guard 6.291.456 kB. Sampler mỗi 60 s; **gap lớn nhất 61 s** (không có gap reboot — phiên sạch). **Log live TÁCH RIÊNG** (lựa chọn (a) F-200-T9-1).

| Phạm vi | n | min (kB) | max (kB) | mean (kB) | gate A | ghim trần | load1 max | <512k |
|---|---|---|---|---|---|---|---|---|
| #140 chính | 129 | 451.628 | 3.226.220 | 1.344.183,9 | 75/129 | 0 | 14,97 | 5 |
| #140 live | 128 | 390.276 | 3.248.476 | 1.332.411,6 | 70/128 | 0 | 14,99 | 6 |
| **Toàn phiên** | **129+128** | **451.628 / 390.276** | **3.248.476** | **1.344.183,9 / 1.332.411,6** | — | **0 / 0** | **14,99** | **5 / 6** |

- **RAM <300.000 kB: 0 mẫu** (như đợt 201–205). Swap: SwapFree 635.328 → 557.588 kB (**−77.740 kB** trong ~2h08m).
- Trũng RAM đợt này: min chính **451.628 kB (12:22:34Z, balloon 5.378.248, load1 0,69)**; live min 390.276 kB (12:18:43Z — trũng khác, sớm hơn 3m51s; cùng lớp F-204-T9-7 nhưng không cùng trũng).
- Số từ script `t9-206-analyze.py` / `t9-206-live-analyze.py` chạy trên log đóng băng (129/128 dòng — KHÔNG tính tay; weighted mean check KHỚP cả hai script).

### 2.1 Balloon virtio — #140 0 CEIL / 129+128 mẫu, 0 đợt ghim — E-247 KHÔNG ĐƯỢC TÍNH BOOT SẠCH THỨ 2? (parent quyết)

- `/proc/meminfo` có trường `Balloon` trong **mọi mẫu đo**. Trần balloon **6.443.824 kB** (0 mẫu chạm).
- **Boot #140: 0 CEIL / 129 mẫu (chính) + 0 CEIL / 128 mẫu (live) — HAI SAMPLER KHỚP.** Balloon #140 dao động 2.637.416–5.891.972 kB; ≥6,0M: 0 mẫu cả hai luồng. **0 đợt ghim.** Balloon tụt sâu giữa phiên (min 2.637.416 kB lúc ~12:37Z — avail vọt 3.226.220 kB) rồi leo lại 4,5–5,9M cuối phiên. **Balloon = 0: 0 lần** (như đợt 192–205). **Sàn 6.050.608 kB: 0 lần — tổng GIỮ 5. Sag 6.247.216 kB: 0 lần — tổng GIỮ 9.**
- **E-247 — CHUỖI KHÔNG-PIN GIỮ 1 (ĐỀ XUẤT, CHỜ PARENT QUYẾT).** Chuỗi boot: #129/#130/#131/#134/#136/#138 đều GHIM → **#139 0 CEIL (đã được parent tính là boot sạch 1/3 ở (h)-205)** → **#140 0 CEIL / 129+128 (đợt này)**. Điều kiện đóng (3 boot liên tiếp không pin). **Caveat quyết định (xem F-206-T9-6):** sampler T9 phủ từ boot+25m03s (chính, 11:38:29Z) / boot+26m16s (live, 11:39:42Z) — thiếu ~25 phút đầu boot, VƯỢT ngưỡng tiền lệ #135/#137 (thiếu 22 phút → KHÔNG được tính là boot sạch). Lần ghim sớm nhất từng quan sát (#138) bắt đầu boot+11m53s — NẰM TRONG khoảng mù 25 phút này, nên không thể loại trừ đã có ghim trước khi sampler chạy. T56 watcher cũng chỉ bắt đầu 11:39:30Z (boot+26m04s) — không có sampler nào phủ boot+0–25m. **T9 đề xuất KHÔNG tính #140 là boot sạch thứ 2/3 (chuỗi GIỮ 1); parent quyết cuối.** **E-247 GIỮ MỞ.**
- **Xác minh độc lập 2 sampler:** live bắt đúng **min avail 390.276 kB lúc 12:18:43Z** (chính: 451.628 kB lúc 12:22:34Z — trũng khác); balloon tại cùng timestamp KHỚP TỪNG SỐ; 0 CEIL cả hai.

### 2.2 Lượt yên WebKit #74 (T4) — 0/3 HỢP LỆ — chuỗi GIỮ 0 (T9 đối chiếu LIMITS T4, không phán thay T4)

- **#74 KHÔNG CÓ LƯỢT HỢP LỆ:** attempt1 20/20 + B2 vi phạm (24 spike, max 5,16) + tickCost median 93,0 ms; attempt2 20/20 + B2 vi phạm (21 spike, max 5,27) + tickCost median 85,0 ms; attempt3 20/20 + lớp B ĐẠT 5/5 NHƯNG tickCost median 85,0 ms > 60. **Chuỗi lượt yên hợp lệ GIỮ 0 (ĐỀ XUẤT — parent quyết cuối; đã 0 từ #73 đợt 205).**
- **Kiểm chứng live lần 25: KHÔNG ĐẠT** (T9 xác nhận độc lập — xem §3.2). **Chuỗi live ĐẠT GIỮ 0 (ĐỀ XUẤT).**
- **P3' cộng dồn KHÔNG ĐỔI — 57 lượt hợp lệ** (không có lượt hợp lệ mới; xem T4-206 LIMITS).
- **FULL PASS: KHÔNG CÓ** (chân harness 6/6 ✓ + chân yên #74 KHÔNG lượt hợp lệ ✗ + chân O8 3/3 ✓ — O8 lần đầu chạy và PASS) — **chuỗi GIỮ 0.**

### 2.3 Dữ kiện sampler T9 trong cửa sổ T01/T4/T8 (độc lập, cadence 60 s)

| Cửa sổ (UTC) | Boot | load1 | RAM | Ghi chú |
|---|---|---|---|---|
| T4 W1a 12:32:33–12:36:28Z | #140 | 1,50–4,65 (4 mẫu live) | 1,49–1,55 MB | **24 spike B2** (khớp T4); attempt1 20/20, B2 vi phạm + tickCost 93,0 ms |
| T4 W1b 12:37:58–12:41:45Z | #140 | 1,10–4,74 (4 mẫu live) | 2,09–2,25 MB | **21 spike B2** (khớp T4); attempt2 20/20, B2 vi phạm + tickCost 85,0 ms |
| T4 W1c 12:43:12–12:46:57Z | #140 | 0,85–2,21 (4 mẫu live) | 2,09–2,24 MB | **0 spike B2** (khớp T4); attempt3 20/20, lớp B 5/5, tickCost 85,0 ms |
| T8 harness ~13:09–13:27Z | #140 | 0,53–14,99 | 0,39–3,25 MB | **Harness 6/6** (lần thứ 2 liên tiếp); O8 3/3 lần đầu; 0 kẹt mới |

- T01-206: **#140 ỨNG VIÊN, XÁC NHẬN 9 nguồn TƯƠI** (survey 11:37:49Z + 11:38:08Z; btime 11:13:26Z, epoch 1795864406 — KHỚP T9); gap #139→#140 = 7.156 s; **(m) #140 THÔ = 0** (requeue +50,082 s, ngoài biên trên 0,282 s — mỏng nhất từng đo); marker 88 → 89 nếu #140 xác nhận.
- T2-206: **(m) #138 FINAL DƯƠNG** (+37,550242 s) + **#139 FINAL 0**; n ứng viên 63/68 → 64/70; **(m) #140 THÔ 0** (đề xuất FINAL 0, KHÔNG ROBUST — drift tươi straddle biên); **FULL179 n=179; B-#134 = TRUE** cả hai cách đọc (chuỗi B GIỮ 1 đề xuất).
- T4-206: #74 0/3 hợp lệ; live-check #25 KHÔNG ĐẠT (T9 xác nhận §3.2); B2 dữ kiện #18 (W1a 24 / W1b 21 / W1c 0 spike — KHỚP T9 từng số); cây đổi 2 lần trước attempt đầu do P2-206 ship R3 (preview.tsx → ccaf93b2).
- T5-206: **KHÔNG CÓ repair #139**; reseed #140 silenced ĐÚNG (lần thứ 6 liên tiếp); replay #140 DONE 172/173.
- T56-206: watcher-206 pid 49109 START 11:39:30Z; **POSTBOOT_PASS #140 CÓ 11:39:31Z** (poll=0, replay-day-du); **#140 KHÔNG GIẾT holder (chuỗi 15 → 16 đề xuất)**; suite 9/9 × 6 (chuỗi 86 → 87 đề xuất); khoảng không-watcher 1.564 s.
- T7-206: **run 216 SUCCEEDED 11:19:04Z, cf 85 s → CA MỚI #37 (CÓ CAVEAT: claimed đã viết lại sau reboot; tính từ claimed GỐC cf 9.522 s → KHÔNG phải CA — parent/T10 quyết giữ hay bỏ)**; run 217 RUNNING (đợt 206); **lặng GIẢ 1.580,017 s (HB→feed-pulse, đúng như F-205-T7-4 dự báo — KHÔNG tính OUTAGE mới)**; **cửa slot LÀNH (chuỗi 1 → 2 đề xuất)**.
- T8-206: **harness 6/6 trên #140** (lần thứ 2 liên tiếp); **O8 3/3 — LẦN ĐẦU TIÊN CHẠY VÀ PASS** (T8 chủ duy nhất theo (b)-205); **0 kẹt mới — cộng dồn GIỮ 33**; 84l10 chuỗi 2 → 3 đề xuất; **86n2-P1 chuỗi 26 → 27 đề xuất**; V2 8/8 + V4 5/5 = 13/13, 0 FP trên 56 log sạch; **V5 GIỮ LIVE**; B1 live 0 trigger — chuỗi sạch 1 → 2 đề xuất; B2 vùng mới 0 trigger — chuỗi sạch 2 → 3 đề xuất; T8 0 vi phạm trong W1.
- P1-206: gap parity đo lại trên 243 khung giọng thật — **KHÔNG SỬA CODE** (render −0,35 / preview 2,38, gap 2,73 dB, cả hai dưới bar); headed JSON P1-205 đã publish (giống hệt từng field JSON P1-204). P2-206: **SHIP quy tắc răng cưa R3** (7/7 khung high-noise CHƯA → ĐẠT; tally 41 → 42; guard 11,5 GIỮ NGUYÊN); **F-205-T4-1: hold-guard KHÔNG phải nguyên nhân** chậm/wedged. P3-206: **hold-branch restart ĐÃ SHIP**; N11b normal2 ĐẠT 4.804 ms. P4-206: harness **54/55 ĐẠT** (chỉ N2a, đợt thứ 10 liên tiếp); N12a-wide 20/20 trên headed JSON P1-206 (thực chất 40 điểm).

### 2.4 B2 — 563 spike THẬT (tất cả trên #140); W1a 24 / W1b 21 / W1c 0 (khớp T4 từng số); `ps` 0 lần

Watcher cadence 2 s, ngưỡng load1 ≥ 3,0. **563 spike THẬT (đếm bằng `grep '^=== SPIKE'` = 563, tất cả boot fc4892ae):** spike đầu 11:38:29Z; spike cuối 13:37:39Z — **sau 13:37:39Z không còn spike nào tới lúc đóng** (9 phút yên). **load1 đỉnh đợt (watcher, cadence 2 s): 15,22.**

| Nhóm (top comm, đã lọc `ps`) | n | Ghi chú |
|---|---|---|
| chrome | 202 | P1/P3 headless + renderer |
| MainThread | 153 | node (tsc/test/vite) |
| WebKitWebProces | 132 | T4 yên + T8 WebKit |
| hatch | 33 | runtime |
| find | 18 | T4/T8 quét cây? |
| python3 | 11 | Lẻ tẻ |
| ffmpeg | 6 | P3/render |
| privsep-test-fu | 2 | Lẻ tẻ |
| gst-plugin-scan | 1 | T8 selfcheck |
| esbuild | 1 | Lẻ tẻ |
| npm | 1 | Lẻ tẻ |
| ffprobe | 1 | Lẻ tẻ |
| awk | 1 | Lẻ tẻ |
| MiniBrowser | 1 | T4 probe |

Tổng 202+153+132+33+18+11+6+2+1+1+1+1+1+1 = 563 — KHỚP. **`ps`: 0 lần đứng đầu** (bộ lọc F-198-T9-5 hoạt động). Phân theo giờ: 11:xx 198 spike; 12:xx 148 spike; 13:xx 217 spike.
- **W1a (12:32:33–12:36:28Z): 24 spike** (KHỚP T4; max 5,16 lúc 12:33:49Z); **W1b (12:37:58–12:41:45Z): 21 spike** (KHỚP T4; max 5,27 lúc 12:39:25Z); **W1c (12:43:12–12:46:57Z): 0 spike** (KHỚP T4). Đếm theo [marker, inner-end]; T4 đếm theo [marker, attempt-done] cũng ra 24/21/0 — không có spike nào trong khoảng inner-end→attempt-done.
- **B2 dữ kiện #18** cho quyết tách (cách đếm (j)-200: mỗi đợt = 1 dữ kiện): **KHÔNG CÓ W1 HỢP LỆ** (W1a/W1b đều có spike; W1c 0 spike nhưng attempt không hợp lệ do tickCost). T9 chỉ báo số, KHÔNG tự quyết tách (luật B2 KHÔNG TÁCH vẫn đứng cho tới khi parent quyết).

## 3. Birefnet guard + auto-trigger (cơ chế (a) — GUARD KHÔNG MỞ LẠI; LIVE TIẾP TỤC THEO QUYẾT (o) §14.2-201; 0 FIRE)

- **GUARD KHÔNG MỞ: 0 mẫu ≥ guard (6.291.456 kB) cả đợt** — max avail 3.248.476 kB (live) / 3.226.220 kB (chính). **KHÔNG có lần chạy birefnet nào** — đúng, vì guard không mở. **0 lần chạy birefnet — lần thứ 58 liên tiếp (147–201 trừ 190 + 195, + 202, + 203, + 204, + 205, + 206).**
- **QUYẾT (o) §14.2-201: AUTO-TRIGGER GIỮ LIVE.** Ba điểm đứng từ (o) §12.3-188: (i) fixture **clip1.mp4** (104.028 B, 8,0 s, 240 frames, md5 5dfbd515...); (ii) **CÓ giới hạn load1 < 4,0**; (iii) **KHÔNG "hẹn chạy sau attempt"** (ghi MISSED-WINDOW).
- **QUY TRÌNH KHỞI ĐỘNG LIVE CỦA T9-206:** live TIẾP TỤC từ đợt 205 (không flip mới) — T9 kiểm lại đầy đủ trước khi khởi động: đọc aggregate 205 §14.2 bản parent (74.724 B, md5 `ba445baaf92ff68f919637b95693978b` — NGUỒN QUYẾT DUY NHẤT; §14.2 ĐIỀN SẴN — lần điền sẵn thứ 20); clip1.mp4 104.028 B md5 `5dfbd51551392d2a6773d61b7087409b` KHỚP T9-189..205; `server/bgremove/.venv/bin/python` + `bgremove.py` 23.500 B + `~/.u2net/birefnet-general.onnx` 972.666.916 B + `~/.u2net/u2net.onnx` 175.997.641 B đều tồn tại, không đổi. Code sampler-autotrigger.py KHÔNG ĐỔI so với đợt 205 (diff IDENTICAL; `FIXTURE`=clip1.mp4, `LOAD1_MAX`=4.0, `GUARD_KB`=6291456, `CONSEC_NEEDED`=2). Khởi động live 11:39:42Z (pid 51176) với env đúng (xem F-206-T9-1: lần đầu bị từ chối do thiếu env). **LỰA CHỌN (a) F-200-T9-1 — ÁP DỤNG: `--round-dir .../round206-t9/autotrigger-live`** (log live tách riêng).
- **LIVE PHASE ĐỢT 206: 128 mẫu, 11:39:42–13:46:44Z (tất cả trên #140), TẤT CẢ `trigger=watch consec=0`, max avail 3.248.476 kB, load1 <4,0: 92/128 (71,9%) — 0 FIRE / 0 WOULD-FIRE / 0 DEFER / 0 MISSED-WINDOW.** Không có file `birefnet-trigger.log` (0 sự kiện). Live chạy suốt 3 cửa sổ T4, 0 FIRE trong W1a/W1b/W1c. **Khoảng mù live: 0 s trong phiên** (không reboot thêm; live bắt đầu boot+26m16s — xem F-206-T9-6).
- **TỔNG LIVE TỪ 03:14Z 25/11: 2.128 mẫu (2.000 tới hết đợt 205 + 128 đợt 206), 0 FIRE.**
- **Điểm yếu đứng (a)/(b) đợt 147:** (a) đã có prototype LIVE + kiểm offline 17/17 (đợt 188) + dry-run 2 đợt + live 2.128 mẫu; (b) lần FIRE thật đầu tiên **vẫn chưa verify end-to-end** (0 lần chạy trong 58 đợt đếm).

### 3.2 Kiểm chứng live lần 25 (đợt 206) — T9 XÁC NHẬN ĐỘC LẬP: KHÔNG ĐẠT (đồng ý với T4)

- **LIVE-CHECK #25 (đợt 206): KHÔNG ĐẠT — T9-206 xác nhận độc lập từ log live + log B2 của mình, KHỚP T4 TỪNG SỐ.** Không có cửa sổ hợp lệ nào: W1a 24 spike B2 (attempt1 20/20 nhưng B2 vi phạm + tickCost 93,0 ms); W1b 21 spike B2 (attempt2 20/20 nhưng B2 vi phạm + tickCost 85,0 ms); W1c 0 spike B2 (attempt3 20/20 + lớp B 5/5 nhưng tickCost median 85,0 ms > 60). Áp định nghĩa (p)-192 — **0 cửa sổ hợp lệ** nên KHÔNG ĐẠT. **Chuỗi live ĐẠT GIỮ 0 (ĐỀ XUẤT) — T9 ĐỒNG Ý với verdict T4.**
- Số live trong cửa sổ (đếm trực tiếp từ log live đóng băng — KHỚP T4, từng mẫu): W1a 4 mẫu trong (12:32:43 load1 2,26; 12:33:43 load1 4,65; 12:34:43 load1 3,21; 12:35:43 load1 1,50; avail max 1.491.160 kB); W1b 4 mẫu (12:38:43 load1 3,98; 12:39:43 load1 4,74; 12:40:43 load1 2,35; 12:41:43 load1 1,10; avail max 2.096.888 kB); W1c 4 mẫu (12:43:43 load1 1,71; 12:44:43 load1 1,25; 12:45:43 load1 0,85; 12:46:43 load1 2,21; avail max 2.086.088 kB) — **tất cả `trigger=watch consec=0`, 0 FIRE**; max avail mọi cửa sổ < guard.
- Toàn log live 206: 128 mẫu, 0 dòng trigger != watch consec=0.

## 4. ENOSPC trong journal (đếm trực tiếp — 1 boot, journal còn nguyên tới lúc đóng)

- **#140: đếm trực tiếp 3 dòng lúc mở 11:38:24Z → 62 dòng lúc mid 12:44:53Z → 66 dòng lúc mid-late 12:50:08Z → 115 dòng lúc close 13:45:11Z → 117 dòng lúc đóng 13:47:01Z (cả hai grep KHỚP từng lần: 3=3, 62=62, 66=66, 115=115, 117=117)** — dòng đầu **11:16:30Z (boot+~184s — mẫu ~110–120s như các boot trước, lần này trễ hơn ~1 phút)**; dòng cuối lúc đếm **13:46:20Z**. Nhịp ~0,9 dòng/phút. Toàn bộ các dòng đều là `home-assistant-ensure.service: Failed to add control inotify watch descriptor ... No space left on device`.
- **#139 CHỐT: 40 lúc 10:51:51Z (đợt 205)** — journal mất theo reboot #140, KHÔNG đếm lại được, không ngoại suy.
- **Tổng phiên (1 boot, đếm trực tiếp): #140 = 117 lúc đóng. Chuỗi đợt có lỗi thật: 52 → 53 (ĐỀ XUẤT).**
- **Phương pháp chuẩn 6 điểm (parent CHỐT đợt 183, F-183-T9-4 — T9-206 áp dụng ĐẦY ĐỦ, KHÔNG lặp F-203-T9-2/F-204-T9-2):** đếm TRƯỚC mỗi lần sleep dài (mở 11:38:24Z + mid 12:44:53Z + mid-late 12:50:08Z + close 13:45:11Z + đóng 13:47:01Z); hai grep khớp; ghi timestamp + dòng đầu/cuối (boot+giây); journal còn nguyên tới lúc đóng nên số 117 là số cuối đời boot tới lúc đóng (không phải cận dưới do mất journal — khác #137 đợt 204). Caveat: số vẫn tăng lúc đóng (115 → 117 trong 89 s — xem F-206-T9-7).

## 5. Boot / quan sát khác (đối chiếu)

### 5.1 Một reboot trong khoảng mở đợt (trước khi T9 spawn; T9 bắt trực tiếp hậu quả)

- **#140 (fc4892ae-7ad1-45f0-9adc-b235e81b9e9b, btime 11:13:26Z, epoch 1795864406; ỨNG VIÊN — T01-206 survey 9 nguồn TƯƠI 11:37:49Z + 11:38:08Z, parent quyết (e)-206).** Sampler T9 trên #140 đợt 206: 11:38:29Z–13:46:44Z (129+128 mẫu). Gap #139→#140 = **7.156 s** (1h59m16s — KHỚP T01-206/T7-206/T56-206; tính bằng python từ epoch thô, không tính tay — bài học F-204-T9-4).
- **Khoảng không-sampler giữa hai đợt: ~47 phút** (mẫu cuối T9-205 10:51:31Z → mẫu đầu T9-206 11:38:29Z — gồm reboot #140; watcher-205 chết theo reboot #140, không ai respawn). **Khoảng không-watcher: 1.564 s** (11:13:26Z → watcher-206 START 11:39:30Z — T56-206). **Khoảng không-sampler trong phiên: 0 s** (không reboot thêm sau khi daemon chạy).
- **#139 ĐÃ CÓ CỜ POSTBOOT** (09:37:01Z, watcher-205 — xem (c)-205). **#140 CÓ CỜ POSTBOOT** (11:39:31Z, watcher-206 — T56-206).
- **(m) #138 FINAL DƯƠNG + #139 FINAL 0** (T2-206); **(m) #140 THÔ 0** (FINAL thuộc T2-207 hoặc parent — biên mỏng 0,282 s).

### 5.2 Các luồng khác — 11/11 cờ đã đóng lúc T9 đóng (P1/P2/P3/P4/T01/T2/T4/T5/T56/T7/T8); T9 là cờ cuối (trừ T10 tổng hợp)

- Xem §2.3 (mỗi luồng 1–3 dòng). T10-206 tổng hợp sau T9.

## 6. Sai số / caveat (F-206-T9-*)

- **F-206-T9-1 — LIVE SAMPLER KHỞI ĐỘNG ĐẦU BỊ TỪ CHỐI (MỚI — ĐÃ SỬA, MẤT 73 s PHỦ LIVE ĐẦU PHIÊN).** Lần khởi động live đầu (11:38Z) in `LIVE refused: T9_AUTOTRIGGER_LIVE=1 not set` và thoát ngay (pid không sống): nguyên nhân — T9 chạy `sampler-autotrigger.py --live` mà không đặt env `T9_AUTOTRIGGER_LIVE=1` (bảo vệ trong code, dòng 270). T9 phát hiện lúc kiểm `.out` ngay sau khởi động (~11:39Z) và khởi động lại có env đúng (pid 51176, 11:39:42Z, `dry_run=False guard=6291456 consec=2`). Hậu quả: live bắt đầu boot+26m16s, chậm 73 s so với sampler chính (boot+25m03s) — 1 mẫu live thiếu ở đầu phiên (live 128 mẫu vs chính 129 mẫu). Bài học: kiểm `.out` của live sampler NGAY sau khởi động (đã làm — như F-205-T9-1, kiểm `ps` + `.out` ngay).
- **F-206-T9-2 — GHI LOG TRONG W1 (MỚI — T9 TỰ BÁO, PARENT PHÁN (p)-206).** T4-206 (F-206-T4-2) liệt kê chồng lấn W1 đợt này: **W1a 0 file theo mtime + b2-spikes.log append ×24; W1b 0 file + append ×21; W1c 3 file theo mtime** (trong đó `round206-t9/w1-check-mid.log` 12:44:53Z là của T9). Sự thật đầy đủ từ log đóng băng của T9: (i) B2 watcher append trong W1a ×24 + W1b ×21 + W1c ×0 — daemon đo lường đứng, cùng mẫu đã phán KHÔNG VI PHẠM ở (p)-204/(p)-205; (ii) sampler chính + live sampler append mỗi loại ×4 trong MỖI cửa W1a/W1b/W1c (cadence 60 s) — cùng mẫu đứng, phương pháp mtime của T4 không thấy vì mtime cuối (13:46Z) nằm ngoài cửa sổ; (iii) **ĐIỂM MỚI: `w1-check-mid.log` ghi 12:44:53Z TRONG W1c** — đây là file kiểm W1 + đếm ENOSPC mid do T9 tự viết trong lúc W1c đang mở (12:43:12–12:47:01Z), chính lần kiểm này đã phát hiện W1-ACTIVE tồn tại và cứu mid probe 12:45Z khỏi chồng lấn (xem F-206-T9-4). T9 KHÔNG giấu: ghi rõ ở đây để parent phán — VI PHẠM NHẸ hay KHÔNG VI PHẠM (log đo lường/kiểm tra, như daemon đứng — nhưng là file ghi tay, không phải append daemon tự động). Chuỗi 0 vi phạm chung: GIỮ 0 nếu parent phán có vi phạm.
- **F-206-T9-3 — MEMORY.md MẤT 3 MỤC TRONG LÚC ĐỢT 206 ĐANG CHẠY (MỚI — T9 KHÔNG SỬA MEMORY.md).** Lúc 11:50:14Z (mtime, T9 đo trực tiếp bằng `stat` lúc 12:31Z), MEMORY.md mất 3 mục "Đợt 202" + "Đợt 203" + "Đợt 204" (chỉ còn "Đợt 205" ở dòng 21) — tiếp nối F-205-T9-3 (đợt 205 mất 202/203, parent đã khôi phục; nay mất lại cả 3, thêm 204). T9 KHÔNG sửa MEMORY.md (cấm) và KHÔNG dùng MEMORY.md làm nguồn quyết — nguồn quyết duy nhất của T9 là aggregate thật. T2-206 (F-206-T2-MEM) và T7-206 (F-206-T7-5) đã flag độc lập cùng sự việc (T7 ghi "~12:29Z" là lúc phát hiện, mtime đĩa là 11:50:14Z). Nội dung không mất (nhật ký ngày 28/11 + file khôi phục đợt 205 + aggregate 204 THẬT). Parent/main agent xử lý; T9 chỉ ghi nhận làm bằng chứng.
- **F-206-T9-4 — MID PROBE SUÝT CHẠY TRONG W1c (MỚI — ĐÃ NGĂN KỊP, KHÔNG CHỒNG LẤN).** Driver đặt mid probe 12:45Z; T4 mở W1c (attempt3) lúc 12:43:12Z — trùng giờ probe. T9 kiểm W1 lúc 12:44:30Z (trước probe 30 s), thấy `hidden_files/round206-t4/W1-ACTIVE` TỒN TẠI, và **kill driver (pid 41564) lúc 12:44:39Z — 21 s trước khi probe bắn**; headroom log xác nhận mid probe KHÔNG chạy lúc 12:45Z. Mid probe chạy bằng tay lúc **12:50:08Z** (sau khi W1c kết thúc 12:47:01Z + poller T4 thoát 12:48:04Z + kiểm lại cả hai đường W1 đều vắng) — ghi là `mid-206-late`. Driver close mới (pid 247997, chỉ còn close 13:45Z) khởi động 12:50:08Z, chạy đúng giờ, tự thoát sau close. Bài học: kiểm W1 SÁT giờ probe (30 s trước vẫn kịp ngăn), không chỉ kiểm sớm cả tiếng.
- **F-206-T9-5 — SỐ load1_max W1c CỦA T4 KHÔNG PHẢI SỐ CỦA T9 (CÙNG LỚP F-205-T9-5).** T4-206 §3 viết "W1c load1_max 2,31 — KHỚP T9 từng số". Số của T9 trong W1c: sampler chính max 2,07 / live max 2,21 (4 mẫu mỗi luồng); 2,31 là số từ poller riêng của T4 (cadence 45 s), không phải từ log T9. Cùng bậc, không mâu thuẫn — nhưng không phải "khớp từng số" với sampler T9 theo nghĩa đen. W1a/W1b thì khớp thật (max B2 watcher 5,16/5,27 = số T4). T9 ghi rõ để T10 không trích 2,31 thành số T9.
- **F-206-T9-6 — #140 THIẾU 25 PHÚT ĐẦU BOOT CHO CHUỖI E-247 (MỚI).** Sampler T9 phủ từ boot+25m03s (chính) / boot+26m16s (live) — thiếu ~25 phút đầu boot (gồm cửa sổ thoáng + toàn bộ giai đoạn boot sớm). Tiền lệ #135/#137 (thiếu 22 phút) KHÔNG được tính là boot sạch; đợt này thiếu NHIỀU HƠN (25 phút) và lần ghim sớm nhất từng quan sát (#138, boot+11m53s) nằm TRONG khoảng mù. T56 watcher cũng chỉ bắt đầu boot+26m04s. **T9 đề xuất KHÔNG tính #140 là boot sạch thứ 2/3 (chuỗi GIỮ 1)** — khác đề xuất đợt 205 (#139 thiếu 6m17s, được tính 1/3). Parent quyết cuối (xem §2.1).
- **F-206-T9-7 — SỐ ENOSPC VẪN TĂNG LÚC ĐÓNG (MỚI).** 115 lúc close probe 13:45:11Z → 117 lúc đóng 13:47:01Z (+2 trong 89 s, nhịp ~1,3 dòng/phút cuối phiên). Số báo cáo (117) là số đếm lúc đóng cờ; số sau đó còn tăng tiếp theo nhịp boot (journal vẫn còn, không phải cận dưới do mất journal). T10/parent dùng 117 làm số chốt đợt 206.

- **Caveat đứng:** probe cap 30.000 (headroom 0/0/0 là đo thật, không censored); sampler cadence 60 s không bắt được guard crossing dưới 60 s (điểm yếu (a) đợt 147 — nay đã có live autotrigger + kiểm offline 17/17 + live 2.128 mẫu); lần FIRE birefnet thật đầu tiên vẫn chưa verify end-to-end (điểm yếu (b) đợt 147); cửa sổ thoáng #140 KHÔNG quan sát được (đóng trước khi spawn); số hiệu #140 là ỨNG VIÊN (parent quyết (e)-206); E-247: #140 0 CEIL nhưng thiếu 25 phút đầu boot — T9 đề xuất KHÔNG tính là boot sạch thứ 2/3 (parent quyết); FULL PASS KHÔNG CÓ (yên #74 0/3); MEMORY.md mất 3 mục trong lúc đợt chạy (F-206-T9-3 — T9 không sửa).

---

## Phụ lục — log đóng băng (không kèm nội dung đầy đủ — xem file, md5 dưới)

Log sampler đóng băng (129 dòng, #140, 11:38:29–13:46:40Z): `hidden_files/round206-t9/ram-sampler-FROZEN.log` — md5 `5a170b196af254f36e6b243c18f3f9c1`. Log live đóng băng (128 dòng, tách riêng): `hidden_files/round206-t9/autotrigger-live/ram-sampler-FROZEN.log` — md5 `086fa28c80dd423bbd4849602b6fc794`. Log B2 đóng băng (563 spike): `hidden_files/round206-t9/b2-spikes-FROZEN.log` — md5 `0a9beed13157ae2e476becc441f66d36`. Log headroom đóng băng (3 lần đo): `hidden_files/round206-t9/headroom-log-FROZEN.txt` — md5 `b56b56f31750da21ab5a6118038b16ed`. Phân tích: `t9-206-analyze.py` + `t9-206-live-analyze.py` + `t9-206-b2-analyze.py` (output `t9-206-*-output.txt`). Baseline: `t9-206-baseline-notes.md` (lựa chọn (a) F-200-T9-1 + reboot #140 + kiểm kép W1-ACTIVE + ENOSPC mở 3). Kiểm W1 trước mid probe: `w1-check-mid.log` (ghi 12:44:53Z trong W1c — xem F-206-T9-2). Auto-trigger: `sampler-autotrigger.py` + `birefnet-autotrigger-DESIGN.md` + `test-autotrigger-offline.py` (17/17 PASS đợt 188, không chạy lại — code không đổi). Driver: `t9-206-driver.sh` (đã kill trước mid — xem F-206-T9-4) + `t9-206-driver-close.sh` (close 13:45Z). B2 watcher bản 206 (`b2watch.sh` — lọc `ps` + ghi `boot=` mỗi spike). T10 đọc log đóng băng trực tiếp khi cần.
