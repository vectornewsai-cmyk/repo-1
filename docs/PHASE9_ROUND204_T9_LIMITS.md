# LIMITS — Phase 9 đợt 204, T9: CỬA SỔ THOÁNG #138 KHÔNG QUAN SÁT ĐƯỢC (0 trong cửa sổ; 30.000 TRƯỚC cửa sổ) + E-247 VẪN MỞ (#138 GHIM 25 CEIL / 47 mẫu, 5 đợt, VẪN GHIM lúc đóng) + ENOSPC #137 ≥30 / #138 31 + live-check #23 ĐẠT (xác nhận độc lập)

## 0. Tóm tắt

- **HEADROOM: 6 lần đo, 2 boot — 0 / 0 / 30.000 / 0 / 0 / 0.** open 0 (#137, boot+22m18s) + mid 0 (#137) + **postboot 30.000 = CAP (#138, boot+44s — TRƯỚC cửa sổ thoáng)** + **postboot-inwin 0 (#138, boot+86s — TRONG cửa sổ 07:14:17–07:14:48Z)** + recheck 0 (#138, boot+130s) + close 0 (#138, boot+46m53s). Trần inotify **63.737 KHÔNG ĐỔI**. **Cửa sổ thoáng #138 KHÔNG QUAN SÁT ĐƯỢC — lần đầu tiên probe trong cửa sổ cho 0** (#134: 28.421; #136: 30.000). Headroom cao chỉ tồn tại trước cửa sổ.
- **BALLOON — E-247 VẪN MỞ: #138 GHIM 25 CEIL / 47 mẫu chính (25/47 live) — 5 đợt ghim, VẪN GHIM lúc đóng.** Ghim khi máy yên (load1 0,06–0,79 phần lớn; max 2,96) — ghim host-side, như #129/#130/#131/#134/#136. **#138 LÀ BOOT CÓ PIN — chuỗi không-pin GIỮ 0. GIỮ MỞ.** #137: 0 CEIL / 91 mẫu — nhưng 22 phút đầu boot (05:20:43–05:43:18Z) KHÔNG có dữ kiện T9 nên KHÔNG tính là boot sạch cho chuỗi (cùng quy tắc #135 đợt 203, #133 đợt 202).
- **Sàn 6.050.608 kB: 0 lần — tổng GIỮ 5. Sag 6.247.216 kB: 1 lần (07:42:09Z, cả hai sampler) — tổng 8 → 9.** Balloon = 0: 0 lần.
- **ENOSPC: #137 ≥30 (6 lúc mở → 30 lúc mid; journal mất sau reboot #138 — số cuối là cận dưới, xem F-204-T9-2); #138 = 31 lúc đóng (0 lúc 07:14:42Z → 29 lúc close 08:00:10Z → 31 lúc 08:02:11Z). Chuỗi đợt có lỗi thật 50 → 51.** Dòng đầu #137 05:36:41Z = boot+15m58s (LỆCH mẫu ~110s — xem §4); dòng đầu #138 07:15:00Z = boot+104s — VỀ LẠI mẫu ~110s.
- **Guard: 0 mẫu ≥ guard 6.291.456 kB cả đợt** — max avail 3.137.976 kB (chính) / 3.156.064 kB (live). **0 lần chạy birefnet — lần thứ 56 liên tiếp (147–201 trừ 190 + 195, + 202, + 203, + 204).**
- **Auto-trigger: LIVE 138 mẫu đợt này, tất cả `trigger=watch consec=0`, 0 FIRE / 0 WOULD-FIRE / 0 DEFER / 0 MISSED-WINDOW.** Tổng live từ 03:14Z 25/11: **1.908 mẫu (1.770 tới hết đợt 203 + 138 đợt 204), 0 FIRE.** Lần FIRE thật đầu tiên VẪN CHƯA XẢY RA.
- **HAI REBOOT TRONG KHOẢNG ĐO (một trong phiên).** #137 btime 05:20:43Z (trước khi lượt mở — cửa sổ thoáng #137 đã đóng trước lượt mở 05:35:51Z, KHÔNG quan sát được) và #138 btime 07:13:16Z giữa phiên (giết daemon T9 + exec sleep; gap đo 167/170 s; T9 tỉnh boot+43s, probe trước + trong cửa sổ #138).
- **RAM: 138 mẫu chính + 138 mẫu live, 05:43:18Z–08:02:10Z, HAI boot.** Max **3.137.976 kB**; min **325.284 kB** (chính 07:00:21Z, #137, load1 1,08) — **THẤP NHẤT TỪNG ĐO** (cũ: 361.072 kB live đợt 201); live min **325.644 kB** (07:00:19Z); mean chính 1.109.118,1 kB; gate A **59/138** (chính) / **60/138** (live). Load1 <4,0: 128/138 mẫu (92,8%) cả hai luồng.
- **Lượt yên #72 (T4): 1/3 attempt hợp lệ (attempt3) — CÓ LƯỢT HỢP LỆ (chuỗi 0 → 1 ĐỀ XUẤT); kiểm chứng live lần 23: ĐẠT — T9 xác nhận độc lập (W1c hợp lệ, 0 spike B2, 0 FIRE) — chuỗi live ĐẠT 0 → 1 (ĐỀ XUẤT).**
- **B2: 146 spike THẬT (146 trên #137 + 0 trên #138)** — spike cuối 06:48:31Z — **sau đó không còn spike nào tới lúc đóng** (74 phút yên). `ps` 0 lần đứng đầu.
- **0 VI PHẠM phía T9.** Không probe nào của T9 chạm W1 (kiểm CẢ HAI đường W1-ACTIVE trước mid probe — xem §6/F-204-T9-6); live autotrigger 0 FIRE nên không tạo tải bgremove; sampler/B2 watcher chỉ đọc /proc. **T9 đóng ~08:15Z — SAU hạn cờ ~08:00Z nhưng TRONG hạn cứng 08:35:51Z** (tiền lệ T9-203). Không push, không sửa production, không chạy birefnet.

## 1. Headroom inotify (probe K8, cap 30.000)

Phương pháp như đợt 183–203 (ctypes inotify, mask 0xfff, mỗi watch một thư mục riêng); probe-once.py copy nguyên từ 203.

| Thời điểm (UTC) | Headroom | Boot | Trần | Bối cảnh |
|---|---|---|---|---|
| 05:43:01Z | **0** | #137 a7ca9a1b | 63.737 | probe open-204 (boot+22m18s) |
| 06:55:01Z | **0** | #137 | 63.737 | probe mid-204 (boot+1h34m18s; driver) |
| 07:14:00Z | **30.000** | #138 c19e6a98 | 63.737 | probe postboot-204 (boot+44s — TRƯỚC cửa sổ) |
| 07:14:42Z | **0** | #138 | 63.737 | probe postboot-204-inwin (boot+86s — TRONG cửa sổ) |
| 07:15:26Z | **0** | #138 | 63.737 | probe postboot-204-recheck (boot+130s) |
| 08:00:09Z | **0** | #138 | 63.737 | probe close-204 (boot+46m53s; driver) |

- **CỬA SỔ THOÁNG #138: KHÔNG QUAN SÁT ĐƯỢC — headroom=0 TRONG cửa sổ (boot+86s).** Boot btime 07:13:16Z; cửa sổ boot+61–92s (07:14:17–07:14:48Z). Reboot giết phiên exec sleep của T9 (SIGTERM ~07:13Z); T9 tỉnh lúc 07:13:59Z = boot+43s, chạy probe NGAY ở exec đầu tiên sau khi xác nhận boot đổi (chỉ `cat boot_id` + `uptime -s` trước probe — đúng F-201-T9-1); probe postboot-204 07:14:00Z = boot+44s, TRƯỚC cửa sổ: **headroom=30.000**. Probe lại trong cửa sổ 07:14:42Z = boot+86s: **headroom=0**; kiểm lại 07:15:26Z = boot+130s: **headroom=0**. Lần đầu tiên probe TRONG cửa sổ cho 0 — cửa sổ thoáng KHÔNG phải lúc nào cũng xuất hiện (đợt 202: 28.421; đợt 203: 30.000).
- **CỬA SỔ THOÁNG #137: KHÔNG QUAN SÁT ĐƯỢC.** Boot btime 05:20:43Z; cửa sổ boot+61–92s (05:21:44–05:22:15Z) ĐÃ ĐÓNG trước khi lượt cron mở (05:35:51Z = boot+15m08s). Như #135 đợt 203.
- **CHẨN ĐOÁN SẬP +44s→+86s (MỚI — xem §6 F-204-T9-1):** `inotify_add_watch` trên thư mục mới vẫn ENOSPC (errno 28) lúc 07:15Z dù đếm trực tiếp chỉ có **5 inotify fd / 14 watch trong cell** (systemd 14) — cạn kiệt là **host-side** (ghi chú đứng: ~61k watch giữ ngoài cell). Sập headroom là host-side ramp, không phải tải guest.
- **Headroom cuối phiên: 0** (close 08:00:09Z, #138 boot+46m53s). Trần **KHÔNG ĐỔI trong đợt (63.737 cả 6 lần đo)**.
- **Ngưỡng báo user < ~1.800: VẪN DƯỚI NGƯỠNG lúc đóng (0)** — đợt này KHÔNG có dữ kiện cửa sổ thoáng mới (0 trong cửa sổ #138).

## 2. RAM khả dụng (tổng 8.124.900 kB; swap 1.048.572 kB) — sampler 138 mẫu chính + 138 mẫu live, 05:43:18Z–08:02:10Z, HAI boot

`/proc/meminfo` MemTotal 8.124.900 kB; guard 6.291.456 kB = 6.144 MiB. Sampler mỗi 60 s một mẫu; **gap lớn nhất 167 s (chính) / 170 s (live)** — reboot #138 + khởi động lại tay 07:16:09Z; các gap còn lại ≤61 s. **Log live TÁCH RIÊNG** (lựa chọn (a) F-200-T9-1): `autotrigger-live/ram-sampler.log` 138 dòng.

| Giai đoạn (UTC) | Boot | RAM | Ghi chú |
|---|---|---|---|
| 05:43:18Z–07:13:22Z | #137 | 325.284–3.137.976 kB | 91 mẫu chính + 91 live; **0 CEIL**; gate A 55/91 (chính) |
| 07:16:09Z–08:02:10Z | #138 | 404.316–1.375.460 kB | 47 mẫu chính + 47 live; **25 CEIL (cả hai luồng)**; gate A 4/47 |

- **Gate A ≥1024 MiB: 59/138 mẫu chính (60/138 live)**; **0 mẫu ≥ guard** (xem §3); load1 max (sampler) **8,25** (trên #137, 05:49:19Z); load1 <4,0: **128/138 mẫu (92,8%)** cả hai luồng; **RAM <512.000 kB: 38 mẫu chính** (39 live) — 11 mẫu trên #137 (06:54:21Z–07:11:22Z) + 27 mẫu trên #138 (07:24:09Z–, trùng đợt ghim); **RAM <300.000 kB: 0 mẫu** (như đợt 201–203).
- Swap: #137 SwapFree 694.192 → 585.744 kB (**−108.448 kB** trong ~90 phút); #138 SwapFree 838.208 → 618.616 kB — giảm **219.592 kB trong ~46 phút** (xả swap trên boot mới — cùng nhịp #131/#134/#136 các đợt trước).
- Trũng RAM đợt này: min **325.284 kB (chính 07:00:21Z, #137, balloon 5.839.352, load1 1,08)**; live min 325.644 kB (07:00:19Z) — **THẤP NHẤT TỪNG ĐO** (cũ: 361.072 kB live đợt 201).

**Bảng tổng hợp số RAM (từ script `t9-204-analyze.py` chạy trên `ram-sampler-FROZEN.log`, 138 dòng — KHÔNG tính tay; live từ `t9-204-live-analyze.py` trên `autotrigger-live/ram-sampler-FROZEN.log`, 138 dòng):**

| Phạm vi | n | min (kB) | max (kB) | mean (kB) | gate A | ghim trần | load1 max | <512k |
|---|---|---|---|---|---|---|---|---|
| #137 chính | 91 | 325.284 | 3.137.976 | 1.372.885,9 | 55/91 | 0 | 8,25 | 11 |
| #137 live | 91 | 325.644 | 3.156.064 | 1.380.182,8 | 56/91 | 0 | 8,25 | 11 |
| #138 chính | 47 | 404.316 | 1.375.460 | 598.418,6 | 4/47 | 25 | 2,96 | 27 |
| #138 live | 47 | 404.296 | 1.351.276 | 597.866,1 | 4/47 | 25 | 2,96 | 28 |
| **Toàn phiên** | **138+138** | **325.284** | **3.137.976** | **1.109.118,1 / 1.113.741,6** | — | **25 / 25** | **8,25** | **38 / 39** |

- **Mean chính 1.109.118,1 kB / live 1.113.741,6 kB — weighted mean check KHỚP cả hai script.**

### 2.1 Balloon virtio — #138 GHIM 25 MẪU, 5 ĐỢT (CÓ PIN) — E-247 VẪN MỞ, chuỗi không-pin GIỮ 0

- `/proc/meminfo` có trường `Balloon` trong **mọi mẫu đo**. Trần balloon **6.443.824 kB** (xác nhận lại: 25 mẫu chính + 25 mẫu live đúng bằng trần).
- **Boot #138: GHIM 25/47 mẫu (sampler chính) + 25/47 mẫu (live) — HAI SAMPLER KHỚP TỪNG ĐỢT GHIM.** Balloon #138 dao động 5.383.540–6.443.824 kB; ≥6,0M: 40 mẫu (cả hai luồng). **5 đợt ghim (chính): 07:25:09–07:31:09Z n=7; 07:38:09–07:41:09Z n=4; 07:45:09Z n=1; 07:49:09–08:00:10Z n=12; 08:02:10Z n=1 — VẪN GHIM lúc đóng** (live: cùng 5 đợt, n=7/4/1/12/1, mẫu cuối 08:02:09Z). Khác #136 đợt 203 (1 đợt duy nhất n=33 liên tục): #138 dao động quanh trần — balloon chạm trần rồi tụt nhẹ xuống 6,09–6,40M giữa các đợt (07:32–07:33Z, 07:42–07:44Z, 07:46–07:48Z, 08:01:10Z). Avail trong đợt ghim chỉ 404–~500 MB. **Đợt ghim xảy ra khi máy YÊN (load1 max 2,96 cả boot; mẫu CEIL load1 0,06–0,79 phần lớn)** — ghim KHÔNG do tải guest (cùng mẫu #129/#130/#131/#134/#136). Đợt ghim đầu bắt đầu 07:25:09Z — SAU khi mọi luồng đã đóng (.done: T8 07:25Z là muộn nhất; T4 ~06:40Z; P1–P4/T01/T2/T5/T56/T7 trước đó) — lúc ghim chỉ còn T10 tổng hợp + T9 đo lường.
- **E-247 — GIỮ MỞ, CHUỖI KHÔNG-PIN GIỮ 0.** Chuỗi boot: #127/#128 0 CEIL (đợt 198/199) → **#129 10 CEIL / 82 (đợt 199, GHIM — chuỗi 2 → 0)** → **#130 30 CEIL / 136 (đợt 200, GHIM)** → **#131 27 CEIL / 117 (đợt 201, GHIM)** → **#134 45 CEIL / 116 (đợt 202, GHIM)** → **#136 33 CEIL / 52 (đợt 203, GHIM)** → **#138 25 CEIL / 47 (đợt này, GHIM — chuỗi GIỮ 0)**. Điều kiện đóng (3 boot liên tiếp không pin) CHƯA ĐỦ (0/3) — **T9-205 theo dõi tiếp từ #138/#139.** #137: 0 CEIL / 91 mẫu — nhưng 22 phút đầu boot không có dữ kiện T9 nên KHÔNG tính là boot sạch cho chuỗi (cùng quy tắc #135 đợt 203). #132: T9 không đo — không dữ kiện CEIL.
- **Balloon = 0: 0 lần đợt này** (như đợt 192–203). **Sàn 6.050.608 kB: 0 lần — tổng GIỮ 5** (đọc trực tiếp lúc mở: 5.569.144 kB; max #137 5.956.268 kB). **Sag 6.247.216 kB: 1 lần (07:42:09Z, cả hai sampler) — tổng 8 → 9.**
- **Xác minh độc lập 2 sampler:** live bắt **cùng 5 đợt ghim** trên #138 (n=25 vs chính n=25 — KHỚP TỪNG ĐỢT, không chênh mẫu nào — khác F-203-T9-4 đợt trước); live cũng bắt đúng **min avail 325.644 kB lúc 07:00:19Z** (chính: 325.284 kB lúc 07:00:21Z — cùng trũng RAM, chênh do lệch pha lấy mẫu 2 s). Balloon tại cùng timestamp KHỚP TỪNG SỐ.

### 2.2 Lượt yên WebKit #72 (T4) — 1/3 HỢP LỆ (attempt3) — chuỗi 0 → 1 (T9 đối chiếu LIMITS T4, không phán thay T4)

- **#72 CÓ LƯỢT HỢP LỆ — attempt3 20/20 + lớp B ĐẠT 5/5 + tickCost median 47,0 ms ≤ 60.** Attempt1 20/20 nhưng lớp B VI PHẠM (B1/B2/B5); attempt2 20/20 nhưng B2 VI PHẠM + tickCost median 90,0 ms > 60. **Chuỗi lượt yên hợp lệ 0 → 1 (ĐỀ XUẤT — parent quyết cuối)** — nối lại sau khi đứt ở #71 (đợt 203).
- **Kiểm chứng live lần 23: ĐẠT** (T9 xác nhận độc lập — xem §3.2). **Chuỗi live ĐẠT 0 → 1 (ĐỀ XUẤT).**
- **Labellag (b): 0 occ ≥5f trên lượt hợp lệ → chuỗi 0 occ 0 → 1 (ĐỀ XUẤT)** (T4).
- **P3' cộng dồn MỚI 57 lượt hợp lệ: P1 249/253, P2 244/244, P3-A1 213/253, P3' 211/225 occ = 151/154 distinct-seq, P7 147/147** (xem T4-204 LIMITS).
- **FULL PASS: KHÔNG CÓ** (chân harness 5/6 ✗ + chân yên #72 CÓ lượt hợp lệ ✓ + chân O8 2/3 ✗ — cả 3 chân cùng boot #137, không tách boot) — **chuỗi GIỮ 0.**

### 2.3 Dữ kiện sampler T9 trong cửa sổ T01/T4/T8 (độc lập, cadence 60 s)

| Cửa sổ (UTC) | Boot | load1 | RAM | Ghi chú |
|---|---|---|---|---|
| T01 O8 #137 05:46:17–05:52:48Z | #137 | 1,44–8,25 (7 mẫu) | 1,05–3,14 MB — **gate A 6/7** | **O8 2/3** (WebKit att1 FAIL pre-repair + att2 PASS + Chromium PASS); load1 max đợt 8,25 trong cửa sổ |
| T4 W1a 06:05:07–06:08:35Z | #137 | 1,02–5,26 (4 mẫu live) | 0,93–1,38 MB — gate A 2/4 | **24 spike B2** (khớp T4); attempt1 20/20 nhưng lớp B vi phạm |
| T4 W1b 06:12:49–06:16:34Z | #137 | 1,27–4,25 (4 mẫu live) | 1,11–1,45 MB — gate A 4/4 | **15 spike B2** (khớp T4); attempt2 20/20 nhưng B2 vi phạm + tickCost 90 ms |
| T4 W1c 06:17:48–06:21:12Z | #137 | 1,07–2,25 (3 mẫu live) | 1,58–1,87 MB — gate A 3/3 | **0 spike B2** (khớp T4); attempt3 HỢP LỆ |
| T8 harness 06:44:51–07:11:31Z | #137 | 0,22–3,23 (27 mẫu) | 0,33–1,91 MB — gate A 6/27 | **KẸT #33** (86n2 WebKit @125s; 84l10 PASS, 86n2 FAIL); 8 spike B2 trong cửa sổ |

- T01-204: **#137 ỨNG VIÊN, XÁC NHẬN 9 nguồn TƯƠI** (survey 05:43:22Z + 05:45:31Z); **#136 ỨNG VIÊN, KHÔNG survey tươi được nữa** (journal mất theo reboot #137); **POSTBOOT_PASS #137 CÓ 05:51:57Z**; #136 KHÔNG CÓ CỜ; O8 2/3 trên #137.
- T2-204: **(m) #135 DƯƠNG (CUỐI)** +39,567879 s thô (hiệu chỉnh 39,23–39,33 s); **(m) #136 THÔ DƯƠNG + #137 THÔ 0** (phân loại CUỐI thuộc T2-205); **FULL177 n=177** (FULL176a + 12.527 s); **B-#132 TRUE** (chuỗi B GIỮ 1); #100 0/6; sóng EPERM tắt.
- T4-204 ĐÃ đóng: #72 CÓ lượt hợp lệ; live-check #23 ĐẠT (T9 xác nhận §3.2); B2 dữ kiện #16 (W1c HỢP LỆ).
- T5-204 ĐÃ đóng: repair #135 ĐÚNG (fold → compacted ts 1795823718); reseed #137 silenced ĐÚNG; KHÔNG CÓ repair #136.
- T56-204 ĐÃ đóng: POSTBOOT_PASS #137 CÓ 05:51:57Z; watcher-204 pid 4146 (CHẾT theo reboot #138); **#136 + #137 KHÔNG GIẾT holder (chuỗi 11 → 13 đề xuất)**; suite 9/9 × 6 (84 → 85); (A) lần 53; marker 85 → 86 đề xuất; **T56 0 vi phạm**; prune 78 xóa 4 file NGOÀI W1.
- T7-204 ĐÃ đóng: **run 213 TIMEOUT cf 121 s → CA #34; run 214 FAILED cf 2.882 s → CA #35**; họ CA 33 → 35; **S12 = 7.783,786 s → đề xuất OUTAGE #10**; **cửa slot KHÔNG LÀNH** (chuỗi 1 → 0); **run 214 KHÔNG mở đợt 204 — đợt 204 mở ở run 215**; chuỗi SUCCEEDED GIỮ 0.
- T8-204 ĐÃ đóng: **KẸT #33** (86n2 WebKit, V2 bắt @125s); harness 5/6 trên 1 boot #137; 84l10 PASS chuỗi 0 → 1; **86n2-P1 chuỗi 24 → 25 (cả 2 engine)**; V2 8/8 + V4 5/5 = 13/13; **V5 5/5 — GIỮ LIVE**; B1 live 1 trigger — đợt KHÔNG sạch; B2 vùng mới 0 trigger — chuỗi sạch 0 → 1 đề xuất; **T8 0 vi phạm trong W1** (kiểm kép CẢ HAI đường).
- P1-204 ĐÃ đóng: **CỜ ĐÃ FLIP** (`PSOLA_MINUS12_USE_FALLBACK` true → false sau khi P4 xác nhận N12a-wide 20/20); Mai Anh dH3 4,59 → 2,38 (bar ≤3); 4 thước worklet ĐẠT.
- P2-204 ĐÃ đóng: 1 sửa SHIP + 1 sửa đã đo sẵn cho đợt 205 (đồng bộ harness σ̂ theo dải + 5 khung w4s).
- P3-204 ĐÃ đóng: gap tick-đói TÁI HIỆN ĐƯỢC (2 gap 116–181 ms + ~155 ms); **schedule-ahead KHÔNG TRIỂN KHAI đợt này** (giữ làm nợ); N11b-longA dưới tải thường ĐẠT (4.984 ms ≤ bar 5.000 ms).
- P4-204 ĐÃ đóng: **N12a-wide 20/20 trên headed JSON P1-203** (cơ sở flip cờ P1); phán longA-202 theo luật cụm; N2a CHƯA 8 đợt liên tiếp (xem LIMITS P4-204).

### 2.4 B2 — 146 spike THẬT (146 #137 + 0 #138); W1a 24 / W1b 15 / W1c 0 (khớp T4 từng số); `ps` 0 lần

Watcher cadence 2 s, ngưỡng load1 ≥ 3,0. **146 spike THẬT (đếm bằng `grep '^=== SPIKE'` = 146): #137: 146** (05:49:15Z–06:48:31Z) **+ #138: 0** (load1 max #138 chỉ 2,96 < ngưỡng 3,0 — 0 spike là ĐÚNG). **load1 đỉnh đợt (watcher, cadence 2 s): 9,63.**

| Nhóm (top comm, đã lọc `ps`) | n | Ghi chú |
|---|---|---|
| MainThread | 69 | node (tsc/test/vite) |
| hatch | 24 | runtime |
| WebKitWebProces | 22 | T4 yên + T8 WebKit |
| chrome | 16 | P1 headless + Chrome khác |
| apt-get | 5 | T56 replay/postboot |
| find | 5 | Lẻ tẻ (build/prune) |
| ffmpeg | 2 | P3/render |
| dpkg-preconfigu | 1 | T56 replay |
| dpkg | 1 | T56 replay/postboot |
| esbuild | 1 | Lẻ tẻ |

Tổng 69+24+22+16+5+5+2+1+1+1 = 146 — KHỚP. **`ps`: 0 lần đứng đầu** (bộ lọc F-198-T9-5 hoạt động). Phân theo giờ: 05:xx 72 spike; 06:xx 74 spike; **07:xx 0 spike; 08:xx 0 spike**. Spike đầu 05:49:15Z; spike cuối 06:48:31Z — **sau 06:48:31Z không còn spike nào tới lúc đóng** (74 phút yên: mọi luồng đã đóng, chỉ còn T10 + T9; reboot #138 không sinh spike nào).
- **W1a (06:05:07–06:08:35Z): 24 spike** (đếm trực tiếp từ `b2-spikes-FROZEN.log`, KHỚP T4); **W1b (06:12:49–06:16:34Z): 15 spike** (KHỚP T4); **W1c (06:17:48–06:21:12Z): 0 spike** (KHỚP T4).
- **B2 dữ kiện #16** cho quyết tách (cách đếm (j)-200: mỗi đợt = 1 dữ kiện): **W1c HỢP LỆ** (lần đầu có W1 hợp lệ kể từ đợt 202). T9 chỉ báo số, KHÔNG tự quyết tách (luật B2 KHÔNG TÁCH vẫn đứng cho tới khi parent quyết).

## 3. Birefnet guard + auto-trigger (cơ chế (a) — GUARD KHÔNG MỞ LẠI; LIVE TIẾP TỤC THEO QUYẾT (o) §14.2-201; 0 FIRE)

- **GUARD KHÔNG MỞ: 0 mẫu ≥ guard (6.291.456 kB) cả đợt** — max avail 3.137.976 kB (sampler chính, #137) / 3.156.064 kB (live, #137). **KHÔNG có lần chạy birefnet nào** — đúng, vì guard không mở. **0 lần chạy birefnet — lần thứ 56 liên tiếp (147–201 trừ 190 + 195, + 202, + 203, + 204 — xem §3.1 đợt 203).**
- **QUYẾT (o) §14.2-201: AUTO-TRIGGER GIỮ LIVE.** Ba điểm đứng từ (o) §12.3-188: (i) fixture **clip1.mp4** (104.028 B, 8,0 s, 240 frames, md5 5dfbd515...); (ii) **CÓ giới hạn load1 < 4,0**; (iii) **KHÔNG "hẹn chạy sau attempt"** (ghi MISSED-WINDOW).
- **QUY TRÌNH KHỞI ĐỘNG LIVE CỦA T9-204:** live TIẾP TỤC từ đợt 203 (không flip mới) — T9 kiểm lại đầy đủ trước khi khởi động: đọc aggregate 203 §14.2 bản parent (77.820 B — NGUỒN QUYẾT DUY NHẤT, §14.2 dòng 165, tiêu đề "lượt handoff 09:37 +07", khớp bản sao lưu `hidden_files/round203-parent-verify/my142-203.md` theo brief); clip1.mp4 104.028 B md5 `5dfbd51551392d2a6773d61b7087409b` KHỚP T9-189..203; `server/bgremove/.venv/bin/python` + `bgremove.py` 23.500 B + `~/.u2net/birefnet-general.onnx` 972.666.916 B + `~/.u2net/u2net.onnx` 175.997.641 B đều tồn tại, không đổi. Code sampler-autotrigger.py KHÔNG ĐỔI so với đợt 203 (copy nguyên từ round203-t9; `FIXTURE`=clip1.mp4, `LOAD1_MAX`=4.0, `GUARD_KB`=6291456, `CONSEC_NEEDED`=2). Khởi động 05:43:18Z (pid 3348) với env đúng ngay lần đầu; **khởi động LẠI 07:16:09Z (pid 6025) sau reboot #138** — cùng tham số. **LỰA CHỌN (a) F-200-T9-1 — ÁP DỤNG: `--round-dir .../round204-t9/autotrigger-live`** (log live tách riêng).
- **LIVE PHASE ĐỢT 204: 138 mẫu, 05:43:18Z–08:02:09Z (91 mẫu #137 + 47 mẫu #138), TẤT CẢ `trigger=watch consec=0`, max avail 3.156.064 kB, load1 <4,0: 128/138 (92,8%) — 0 FIRE / 0 WOULD-FIRE / 0 DEFER / 0 MISSED-WINDOW.** Không có file `birefnet-trigger.log` (0 sự kiện). Live chạy suốt 3 cửa sổ T4, 0 FIRE trong W1a/W1b/W1c. **Khoảng mù live: 170 s do reboot #138** (mẫu live cuối #137 07:13:19Z → mẫu đầu #138 07:16:09Z; daemon chết cùng reboot, khởi động lại tay — KHÔNG có mù nào khác; đợt 203: mù 81 s).
- **TỔNG LIVE TỪ 03:14Z 25/11: 1.908 mẫu (1.770 tới hết đợt 203 + 138 đợt 204), 0 FIRE.**
- **Điểm yếu đứng (a)/(b) đợt 147:** (a) đã có prototype LIVE + kiểm offline 17/17 (đợt 188) + dry-run 2 đợt + live 1.908 mẫu; (b) lần FIRE thật đầu tiên **vẫn chưa verify end-to-end** (0 lần chạy trong 56 đợt đếm). **Lưu ý mới:** balloon #138 leo tới CEIL 6,44M NHƯNG avail lúc đó chỉ 404–500 MB — guard đo bằng MemAvailable, không phải balloon. 0 FIRE là ĐÚNG theo thiết kế.
- **Sẵn sàng (kiểm tra lúc đóng phiên):** `server/bgremove/.venv/bin/python`, `bgremove.py` 23.500 B, `~/.u2net/birefnet-general.onnx` 972.666.916 B, `~/.u2net/u2net.onnx` 175.997.641 B — đều tồn tại, không đổi so với đợt 203; **không có file `birefnet-trigger.log` / `birefnet-run.log` / `birefnet-fired.flag` / `guard-open.flag` / `birefnet-trigger.lock` nào** trong `hidden_files/round204-t9/` (live chạy 138 mẫu, 0 sự kiện).

### 3.2 Kiểm chứng live lần 23 (đợt 204) — T9 XÁC NHẬN ĐỘC LẬP: ĐẠT (đồng ý với T4)

- **LIVE-CHECK #23 (đợt 204): ĐẠT — T9-204 xác nhận độc lập từ log live + log B2 của mình, KHỚP T4 TỪNG SỐ.** Cửa sổ hợp lệ duy nhất: W1c 06:17:48–06:21:12Z (attempt3 hợp lệ, 0 spike B2); W1a/W1b không hợp lệ (24/15 spike B2). Áp định nghĩa (p)-192 — **CÓ 1 cửa sổ hợp lệ (W1c), live 0 FIRE trong đó** nên ĐẠT. **Chuỗi live ĐẠT 0 → 1 (ĐỀ XUẤT) — T9 ĐỒNG Ý với verdict T4.**
- Số live trong cửa sổ (đếm trực tiếp từ log live đóng băng — KHỚP T4): W1a 4 mẫu (load1 tới 5,26, avail max 1.383.604 kB); W1b 4 mẫu (load1 tới 4,25, avail max 1.445.332 kB); W1c 3 mẫu (06:18:19 load1 1,51 avail 1.580.340 kB; 06:19:19 load1 2,25 avail 1.744.632 kB; 06:20:19 load1 1,07 avail 1.873.188 kB) — **tất cả `trigger=watch consec=0`, 0 FIRE**; max avail mọi cửa sổ < guard. (Mẫu 06:09:18Z nằm sau inner-end attempt1 nên KHÔNG tính vào W1a; mẫu 06:17:19Z nằm trước marker attempt3 nên KHÔNG tính vào W1c — cùng lớp F-200-T9-4.)
- Toàn log live 204: 138 mẫu, 0 dòng trigger != watch consec=0.

## 4. ENOSPC trong journal (đếm trực tiếp — 2 boot, journal MẤT SAU MỖI REBOOT)

- **#137: đếm trực tiếp 6 dòng lúc mở 05:43:01Z → 30 dòng lúc mid 06:55:01Z (cả hai grep KHỚP 6=6 và 30=30)** — dòng đầu **05:36:41Z (boot+15m58s — LỆCH mẫu ~110s)**; dòng cuối lúc đếm **06:54:xxZ**. **KHÔNG đếm lại trước reboot 07:13:16Z** (khoảng mù 06:55:01–07:13:16Z ≈ 18 phút — lặp lại một phần F-203-T9-2, xem F-204-T9-2); journal #137 đã mất sau reboot, KHÔNG ngoại suy — **số cuối #137 = ≥30 (cận dưới)**. Nhịp #137 ~0,33 dòng/phút — chậm hơn nhịp ~0,85 dòng/phút đợt 203.
- **#138: đếm trực tiếp 0 dòng lúc mở 07:14:42Z → 29 dòng lúc close 08:00:10Z → 31 dòng lúc đóng 08:02:11Z (cả hai grep KHỚP 31=31)** — dòng đầu **07:15:00Z (boot+104s)**; dòng cuối lúc đếm **08:01:19Z**. Nhịp ~0,66 dòng/phút. Toàn bộ các dòng đều là `home-assistant-ensure.service: Failed to add control inotify watch descriptor ... No space left on device`. **Số cuối 31 là cận dưới** — journal #138 sẽ mất sau reboot tiếp theo, không đếm thêm được; không ngoại suy.
- **Tổng phiên (2 boot, đếm trực tiếp): #137 ≥30 (lúc mid) + #138 31 (lúc đóng). Chuỗi đợt có lỗi thật: 50 → 51** (cả hai boot đợt này đều có lỗi thật).
- **Phương pháp chuẩn 6 điểm (parent CHỐT đợt 183, F-183-T9-4 — T9-204 áp dụng ĐẦY ĐỦ, trừ điểm (4) cho #137):** (1) đếm `journalctl -b 0 | grep -c "No space left on device"`; (2) đối chiếu `grep -c inotify` — hai số PHẢI KHỚP (#138: 31=31; #137: 30=30); (3) ghi **timestamp đếm + dòng đầu/cuối** (boot+giây); (4) đếm lại lúc đóng phiên (#138: 31 lúc 08:02:11Z; #137: KHÔNG đếm lại được); (5) journal mất sau reboot thì KHÔNG ngoại suy; (6) số đếm mỗi boot là lũy kế từ đầu boot tới lúc đếm — snapshot sớm luôn là cận dưới.

## 5. Boot / quan sát khác (đối chiếu)

### 5.1 Hai reboot trong khoảng đo (T9 bắt trực tiếp: gap đo 167 s + exec bị giết)

- **#137 (a7ca9a1b-9dd7-4a31-bc54-529a11fca53f, btime 05:20:43Z, epoch 1795843243; ỨNG VIÊN — T01-204 survey 9 nguồn TƯƠI 05:43:22Z + 05:45:31Z, parent quyết (e)-204).** Sampler T9 trên #137 đợt 204: 05:43:18Z–07:13:22Z (91+91 mẫu). #137 chết 07:13:16Z. Gap #136→#137 = 15.050 s (4h10m50s).
- **#138 (c19e6a98-4565-4b26-a261-7e670f66142e, btime 07:13:16Z, epoch 1795849996 — /proc/stat btime; số hiệu ỨNG VIÊN, CHƯA SURVEY — T01-204 đã đóng ~05:59Z trước reboot; T8-204 ghi "ứng viên #138"; parent quyết (e)-204).** Sampler T9 trên #138: 07:16:09Z–08:02:10Z (47+47 mẫu). Gap #137→#138 = **6.753 s** (1h52m33s — KHỚP T8-204; đính chính F-204-T9-4: baseline ban đầu ghi sai 11.553 s). #138 vẫn sống lúc T9 đóng (mẫu cuối 08:02:10Z/08:02:09Z mang boot_id #138).
- **Khoảng không-sampler giữa hai đợt: ~3h18m** (mẫu cuối T9-203 02:02:19Z → mẫu đầu T9-204 05:43:18Z — watcher-203 chết cùng reboot #136, không ai respawn; watcher-204 START 05:44:53Z). **Khoảng không-sampler trong phiên: 167 s (chính) / 170 s (live)** do reboot #138. **Khoảng không-watcher: reboot #138 07:13:16Z → cuối phiên — watcher-204 chết theo reboot, KHÔNG ai respawn** (T56-204 đã đóng ~06:27Z trước reboot; T56-205 respawn).
- **CAVEAT ĐÁNH SỐ BOOT — "ghost restart" ~03:07Z (T7-204):** requeue eid 11804 03:07:49Z + dispatched/reattached + đổi boot_gen cho thấy một lần khởi động lại ~03:07Z giữa #136 (01:09:53Z) và #137 (05:20:43Z), nhưng **btime KHÔNG khôi phục được trên máy sống** (journal/wtmp chỉ còn boot #137). Nếu lần khởi động lại này là reboot thật thì số hiệu #137/#138 có thể lệch +1 — **T01-204/T10-204/parent quyết**; T9 dùng số hiệu theo T01-204 (#137/#138) và ghi rõ caveat này.
- **(m) #136 THÔ DƯƠNG + #137 THÔ 0** (T2-204 — phân loại CUỐI thuộc T2-205). **(m) #135 DƯƠNG (CUỐI)** (T2-204: +39,567879 s thô).

### 5.2 Các luồng khác — 11/12 cờ đã đóng lúc T9 đóng (P1/P2/P3/P4/T01/T2/T4/T5/T56/T7/T8); T9 là cờ cuối (trừ T10 tổng hợp)

- T01-204 ĐÃ đóng: #137 ỨNG VIÊN, XÁC NHẬN 9 nguồn TƯƠI; #136 ỨNG VIÊN, không survey tươi được; POSTBOOT #137 CÓ 05:51:57Z; O8 2/3 trên #137.
- T2-204 ĐÃ đóng: **(m) #135 DƯƠNG (CUỐI)**; (m) #136 THÔ DƯƠNG + #137 THÔ 0; **FULL177 n=177; B-#132 TRUE** (chuỗi B GIỮ 1); #100 0/6; sóng EPERM tắt.
- T4-204 ĐÃ đóng: #72 CÓ lượt hợp lệ; live-check #23 ĐẠT (T9 xác nhận §3.2); B2 dữ kiện #16 (W1c HỢP LỆ).
- T5-204 ĐÃ đóng: repair #135 ĐÚNG; fold → compacted ts 1795823718; reseed #137 silenced ĐÚNG; KHÔNG CÓ repair #136.
- T56-204 ĐÃ đóng: POSTBOOT_PASS #137 CÓ 05:51:57Z; watcher-204 pid 4146 (CHẾT theo reboot #138); **#136 + #137 KHÔNG GIẾT holder (chuỗi 11 → 13 đề xuất)**; suite 9/9 × 6 (84 → 85); (A) lần 53; marker 85 → 86 đề xuất; **T56 0 vi phạm**.
- T7-204 ĐÃ đóng: **run 213 TIMEOUT cf 121 s → CA MỚI #34; run 214 FAILED cf 2.882 s → CA MỚI #35**; họ CA 33 → 35; **S12 = 7.783,786 s → đề xuất OUTAGE #10**; cửa slot KHÔNG LÀNH (chuỗi 1 → 0); **run 214 KHÔNG mở đợt 204 — đợt 204 mở ở run 215**; chuỗi SUCCEEDED GIỮ 0.
- T8-204 ĐÃ đóng: **KẸT #33** (86n2 WebKit, V2 bắt @125s); harness 5/6 trên 1 boot #137; 84l10 PASS chuỗi 0 → 1; **86n2-P1 chuỗi 24 → 25 (cả 2 engine)**; V2 8/8 + V4 5/5 = 13/13; **V5 5/5 — GIỮ LIVE**; B1 live 1 trigger — đợt KHÔNG sạch; B2 vùng mới 0 trigger — chuỗi sạch 0 → 1 đề xuất; **T8 0 vi phạm trong W1** (kiểm kép CẢ HAI đường).
- P1-204 ĐÃ đóng: **CỜ ĐÃ FLIP**; Mai Anh dH3 4,59 → 2,38; 4 thước worklet ĐẠT.
- P2/P3/P4-204 ĐÃ đóng (xem LIMITS P2/P3/P4 — T9 không phán chuyên môn sản phẩm; P4 xác nhận N12a-wide 20/20 — cơ sở flip cờ P1).

## 6. Sai số / caveat (F-204-T9-*)

- **F-204-T9-1 — REBOOT #138 GIẾT DAEMON + EXEC SLEEP CỦA T9; POSTBOOT PROBE KỊP NHƯNG CỬA SỔ KHÔNG QUAN SÁT ĐƯỢC (MỚI — QUAN TRỌNG NHẤT ĐỢT NÀY).** Reboot #138 07:13:16Z giết 4 daemon T9 đợt 1 (pid 3347–3350) + exec sleep chờ giữa phiên (SIGTERM ~07:13Z — T9 tỉnh lúc 07:13:59Z = boot+43s, chạy probe NGAY ở exec đầu tiên sau khi xác nhận boot đổi, chỉ `cat boot_id` + `uptime -s` trước probe — đúng F-201-T9-1); probe postboot-204 chạy 07:14:00Z = boot+44s, TRƯỚC cửa sổ: **headroom=30.000 = CAP**. Probe lại TRONG cửa sổ 07:14:42Z = boot+86s: **headroom=0**; kiểm lại 07:15:26Z = boot+130s: **headroom=0**. **Chẩn đoán:** `inotify_add_watch` trên thư mục mới vẫn ENOSPC (errno 28) lúc 07:15Z dù đếm trực tiếp chỉ có **5 inotify fd / 14 watch trong cell** (systemd 14) — cạn kiệt là **host-side** (ghi chú đứng: ~61k watch giữ ngoài cell); sập +44s→+86s là host-side ramp, không phải tải guest. Daemon khởi động lại tay 07:16:09Z (sampler pid 6024, live 6025, b2watch 6026, driver 6027 — PID thật); driver mới BOOT0=#138, close probe 08:00:09Z chạy đúng. Bài học: cửa sổ thoáng KHÔNG đảm bảo xuất hiện mỗi boot — T9-205 vẫn probe cả trước + trong + sau cửa sổ như đợt này (3 probe postboot) để bắt được cả hai trường hợp.
- **F-204-T9-2 — ENOSPC #137 CHỈ CÓ SNAPSHOT MID, KHÔNG ĐẾM LẠI TRƯỚC REBOOT (LẶP LẠI MỘT PHẦN F-203-T9-2).** T9 đếm ENOSPC #137 lúc mở (6) + mid (30, ĐÚNG trước sleep dài tới close, theo (r)-203 (12)) rồi ngủ chờ tới close; reboot #138 không báo trước xóa journal #137. Số #137 chỉ còn cận dưới ≥30. Khoảng mù 06:55:01–07:13:16Z ≈ 18 phút, nhịp ~0,33 dòng/phút → thiếu tối đa ~6 dòng.
- **F-204-T9-3 — 3 PROBE POSTBOOT KHÔNG ĐƯỢC GHI VÀO headroom-log.txt LÚC PROBE (MỚI — ĐÃ SỬA TRƯỚC KHI ĐÓNG, KHÔNG MẤT DỮ KIỆN).** `probe-once.py` chỉ in ra stdout, không tự append vào log (driver redirect nên probe mid/close có trong log; probe open được append tay; nhưng 3 probe postboot chạy trực tiếp ở exec sau reboot KHÔNG được redirect). T9 phát hiện lúc đóng phiên (log chỉ có 3 dòng) và đã **khôi phục nguyên văn 3 dòng từ output exec** (postboot-204 07:14:00Z headroom=30000; postboot-204-inwin 07:14:42Z headroom=0; postboot-204-recheck 07:15:26Z headroom=0 — cả ba ceiling=63737), sắp xếp theo thứ tự thời gian rồi freeze lại (md5 `8e46be9a5f7337defe2755af868d9a4c`, 6 dòng). Bài học: sau mỗi probe chạy tay, append ngay vào headroom-log.txt (hoặc luôn redirect `>> headroom-log.txt`).
- **F-204-T9-4 — BASELINE GHI SAI GAP + EPOCH #138 (MỚI — ĐÃ SỬA, T9 TỰ PHÁT HIỆN NHỜ ĐỐI CHIẾU T8).** Baseline ban đầu ghi gap #137→#138 = 11.553 s (3h12m33s) và epoch 1795847596 — **SAI**: 07:13:16Z − 05:20:43Z = 1h52m33s = **6.753 s**; epoch đúng **1795849996** (xác minh `/proc/stat btime` → `date -d` = 07:13:16Z; epoch sai = 06:33:16Z). T8-204 ghi đúng 6.753 s — T9 đối chiếu và sửa baseline trước khi viết LIMITS này; LIMITS này dùng số ĐÚNG ở mọi chỗ. Bài học: mọi gap/epoch phải verify bằng `date -d @<epoch>` + `/proc/stat btime`, không tính tay (cùng lớp F-202-T01-1).
- **F-204-T9-5 — MẪU SAMPLER CUỐI #137 NGOÀI BTIME #138 (CÙNG LỚP F-203-T9-6).** Mẫu chính cuối trên #137 07:13:22Z mang boot_id `a7ca9a1b` dù btime #138 là 07:13:16Z (6 s sau btime); live 07:13:19Z tương tự (3 s sau btime) — sampler đọc boot_id TRƯỚC khi reboot hoàn tất ghi đè. T9 giữ nguyên log (không sửa mẫu) — phân tích theo boot_id như mọi đợt. Hệ quả thực tế: 0.
- **F-204-T9-6 — 0 VI PHẠM F-175-T4-2 THEO T9 + KIỂM KÉP W1-ACTIVE (BỔ SUNG PARENT SAU F-204-P4-1).** Không probe nào của T9 chạm dpkg; probe headroom là ctypes inotify nhẹ (với headroom 0 thì fail gần như ngay ở watch đầu, không tạo tải); probe open 05:43:01Z TRƯỚC mọi attempt (T4 mở W1a 06:05:07Z); probe mid 06:55:01Z SAU khi mọi attempt kết thúc (W1c inner-end 06:21:12Z; T4 .done ~06:40Z); probe postboot 07:14:00Z/07:14:42Z + recheck 07:15:26Z diễn ra khi T4 đã đóng; probe close 08:00:09Z sau khi mọi luồng đo đã đóng. **Kiểm kép W1-ACTIVE trước mid probe:** kiểm lúc 06:47:24Z — CẢ HAI đường `~/workspace/repo-1/W1-ACTIVE` và `hidden_files/round204-t4/W1-ACTIVE` đều KHÔNG tồn tại; kiểm lại 06:55:44Z (43 s sau probe mid) — CẢ HAI vẫn KHÔNG tồn tại, T4 `.done` đã có (xem `w1-check-mid.log`); kết hợp windows.md (mọi attempt kết thúc 06:21:12Z) thì probe mid 06:55:01Z chắc chắn không chồng lấn W1 nào. Ghi rõ: kiểm 06:55:44Z chạy SAU probe mid 43 s (không phải trước) — nhưng bằng chứng W1 đã xong là đầy đủ. Live autotrigger 0 FIRE nên không tạo tải bgremove; sampler/B2 watcher chỉ đọc /proc. **T9 ĐÓNG ~08:15Z — TRONG hạn cứng 08:35:51Z.** Cờ T9 viết MỘT LẦN (mẫu F-175-T1-7). Chuỗi 0 vi phạm chung: đợt 204 có vi phạm mới (P4-204 tự báo VI PHẠM NHẸ F-204-P4-1: harness lần 2 chạy trong W1 attempt2 vì kiểm W1 sai đường — giao T10/parent phán (p)-204; T9 0 vi phạm; T8 0 vi phạm trong W1; T56 0 vi phạm).
- **F-204-T9-7 — MẪU LIVE 07:00:19Z / CHÍNH 07:00:21Z CHÊNH 2 S (LỆCH PHA, KHÔNG MÂU THUẪN).** Trũng RAM: chính 325.284 kB lúc 07:00:21Z, live 325.644 kB lúc 07:00:19Z — cùng một trũng (balloon cả hai 5.839.352 kB), chênh 360 kB do lệch pha lấy mẫu 2 s.

- **Caveat đứng:** probe cap 30.000 (giá trị postboot 30.000 là censored — chỉ biết ≥ 30.000; headroom 0 trong cửa sổ #138 là đo thật); sampler cadence 60 s không bắt được guard crossing dưới 60 s (điểm yếu (a) đợt 147 — nay đã có live autotrigger + kiểm offline 17/17 + live 1.908 mẫu); lần FIRE birefnet thật đầu tiên vẫn chưa verify end-to-end (điểm yếu (b) đợt 147); cửa sổ thoáng #137 KHÔNG quan sát được (đóng trước lượt mở); số hiệu #137/#138 là ỨNG VIÊN (parent quyết (e)-204; caveat "ghost restart" ~03:07Z xem §5.1 — nếu xác nhận thì số hiệu có thể lệch +1); E-247 GIỮ MỞ (chuỗi không-pin GIỮ 0); #137 chỉ có 91 mẫu (thiếu 22 phút đầu boot) nên không tính là boot sạch cho chuỗi; #138 ghim 5 đợt (không phải 1 đợt liên tục như #136) — parent quyết có tính là boot có pin không (T9 đề xuất: CÓ — 25 CEIL / 47 mẫu, ≥6M 40/47, vẫn ghim lúc đóng).

---

## Phụ lục — log đóng băng (không kèm nội dung đầy đủ — xem file, md5 dưới)

Log sampler đóng băng (138 dòng: 91 #137 + 47 #138, 05:43:18Z–08:02:10Z): `hidden_files/round204-t9/ram-sampler-FROZEN.log` — md5 `708d616b7c9ee9b554ebe32129701719`. Log live đóng băng (138 dòng, tách riêng): `hidden_files/round204-t9/autotrigger-live/ram-sampler-FROZEN.log` — md5 `379c111e2eb37066606ce72e2fca7fb9`. Log B2 đóng băng (146 spike): `hidden_files/round204-t9/b2-spikes-FROZEN.log` — md5 `0814b34f875b1ef848daa211901a6052`. Log headroom đóng băng (6 lần đo): `hidden_files/round204-t9/headroom-log-FROZEN.txt` — md5 `8e46be9a5f7337defe2755af868d9a4c`. Phân tích: `t9-204-analyze.py` + `t9-204-live-analyze.py` + `t9-204-b2-analyze.py` (output `t9-204-*-output.txt`). Baseline: `t9-204-baseline-notes.md` (lựa chọn (a) F-200-T9-1 + reboot #138 + kiểm kép W1-ACTIVE + đính chính F-204-T9-4). Kiểm W1 trước mid probe: `w1-check-mid.log`. Auto-trigger: `sampler-autotrigger.py` + `birefnet-autotrigger-DESIGN.md` + `test-autotrigger-offline.py` (17/17 PASS đợt 188, không chạy lại — code không đổi). Driver: `t9-204-driver.sh` (mid 06:55Z, close 08:00Z, reboot watch — tự kết thúc 08:00:10Z). B2 watcher bản 204 (`b2watch.sh` — lọc `ps` + ghi `boot=` mỗi spike). T10 đọc log đóng băng trực tiếp khi cần.
