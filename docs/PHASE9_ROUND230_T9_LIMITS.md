# PHASE9_ROUND230_T9_LIMITS.md — T9 đợt 230 (HEADROOM/ENOSPC: E-247 + PIN-CUỐI #177/#178 + LIVE-CHECK #49 + B2 #41 + BIREFNET 79)

T9 đợt 230 — HEADROOM/ENOSPC. Phase 9 VCut build loop, đợt thứ 40 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 09:35 +07 04/12/2026 (= 02:35:51Z). Hạn cứng 05:35:51Z 04/12/2026. Boot #178 (btime 1796349273 = 01:54:33Z, boot_id `82de4239-39c8-4f07-a689-31c28de49855`) — xác minh trực tiếp lúc mở đợt và kiểm lại lúc prefreeze 04:49:05Z (cùng boot_id + btime; KHÔNG reboot trong đợt 230). POSTBOOT #178 PASS 02:46:58Z (`round230-t56/POSTBOOT_PASS` 315 B / md5 `97df827d`).

Nguồn điều hành đợt 229: **quyết parent §14.2-229** (aggregate-229 48.093 B / md5 `753aaa89…`, parent viết ~03:20Z, T9 xác minh trực tiếp trên đĩa ~04:05Z) — KHÔNG phải §14.1/T10. Baseline lúc mở: aggregate-229 26.025 B / `c2adba96` (§14.2 TRỐNG lúc đó); GAP 1.567.657 B / `21e7198c` / 2.934 dòng. Thay đổi nguồn TRONG đợt (đã xác minh, hợp pháp): T01-230 append GAP §158 02:47:05Z → GAP 1.578.739 B / `529fe9e2` / 2.943 dòng; parent viết §14.2-229 ~03:20Z → aggregate-229 48.093 B / `753aaa89`; parent append bullet đính chính §158 → GAP 1.582.651 B / `94fcb746` / 2.945 dòng (mtime 03:22:30.930Z). Nguồn ổn định lúc đóng (xem §9).

## §0. Verdict — E-247 GHIM TRÊN #178 (xác nhận lần 3) — E-247 VẪN ĐÓNG (parent quyết, T9 không tự phán)

- **E-247: GHIM trên #178 — 1 mẫu chính @04:45:29Z + 1 mẫu live @04:45:28Z, bal 6.443.824 kB = CEIL ĐÚNG, avail 349.224 / 355.812 kB, load1 0,32 cả hai.** Đây là đợt ghim thứ 3 liên tiếp trên 3 boot (#176 đợt 228, #177 đợt 229, #178 đợt 230). **E-247 VẪN ĐÓNG** theo (i)-228 / (g)-229 — T9 chỉ ghi nhận tái diễn làm xác nhận, KHÔNG tự phán mở lại; parent quyết.
- **Pin-cuối #177: KHÔNG GHIM** (khớp T5-230 độc lập từng mẫu; caveat: cửa mù live 28 s — parent có thể hạ xuống KHÔNG XÁC ĐỊNH ĐƯỢC). Pin-cuối #175 = KHÔNG GHIM (giữ); #173 = KHÔNG XÁC ĐỊNH ĐƯỢC (giữ).
- **Pin-cuối #178: KHÔNG XÁC ĐỊNH ĐƯỢC** trong lúc boot còn sống (boot sống suốt đợt; balloon 99,36% và đang leo lúc đóng băng — có thể ghim sau khi T9 dừng đo; nợ T9-231). FINAL #178 thuộc T2-231.
- **Live-check #49: KHÔNG ĐẠT** (avail max 2.632.188 kB = 41,8% GUARD; consec=0 cả 125 mẫu live; 0 FIRE; tổng live 4.778; tổng FIRE GIỮ 2).
- **B2 #41: 238 spike** (85 @02:xx + 153 @03:xx; mẫu cuối 03:45:56Z; 0 spike sau đó) — GIẢM từ 446 (#40).
- **ENOSPC #178: 149 @prefreeze 04:49:05Z** (cả 3 grep = 149). FINAL #178 thuộc T2-231.
- **RAM min: sampler chính 331.268 kB @04:15:28Z; đọc thủ công prefreeze 328.824 kB @04:49:05Z; live min 332.028 kB @04:16:27Z.** Kỷ lục 196.692 kB GIỮ. RAM<512k: chính 27 / live 26.
- **Headroom: 0 / 0 / 0 / 0** (open / mid / close / prefreeze); trần inotify 63.737 không đổi cả 4 lần đo.
- **Birefnet lần 79: 0 lần chạy thành công — GIỮ.**
- **Yên #97: 0/1 KHÔNG ĐẠT** (T4-230) — chuỗi 0-valid 1 → 2.
- **FULL PASS đợt 230: KHÔNG** (harness T8 5/6 + yên 0/1 — T8-230 §1).
- **T9 đợt 230: 0 vi phạm.** Cửa chặn đúng 1 lần ghi (~02:49Z, copy analyzer trong D1 — không có ghi nào xảy ra); mid probe hoãn 1× bởi DECODE (đúng quy tắc).

## §1. Pin-cuối #177 — KHÔNG GHIM (khớp T5-230 độc lập từng mẫu)

### 1.1 Số liệu T9 độc lập (từ log đóng băng đợt 229, xác minh trực tiếp 02:47Z)
- Mẫu cuối chính @01:53:44Z: bal **6.378.288 = 98,98% CEIL**, avail 485.744, load1 1,33.
- Mẫu cuối live @01:54:05Z: bal **6.378.288 = 98,98%**, avail 486.644, load1 1,23.
- 0 mẫu == CEIL trong 2 mẫu cuối của cả hai sampler. Đuôi mù: chính 49 s, live 28 s (reboot 01:54:33Z).
- Mẫu đúng CEIL trên #177: chính 2 (01:45:44Z, 01:50:44Z) + live 3 (01:50:05Z, 01:51:05Z, 01:53:05Z) = 5 mẫu, 3 đợt ghim — khớp T9-229 §2 từng mẫu.

### 1.2 Đối chiếu T5-230 §6 (độc lập, khớp từng mẫu)
- T5-230 §6: pin-cuối #177 = **KHÔNG GHIM (sơ bộ, có caveat)**. Đếm lại độc lập của T5 khớp T9 từng mẫu (chính 121 mẫu, live 120; cùng timestamp CEIL; cùng mẫu cuối).
- Sàn xả 6.378.288 xuất hiện 5 lần; balloon ĐỨNG YÊN ≥21 s ở 98,98% trước khi chết.
- Leo 60 s nhanh nhất gần CEIL: chính 98.740 kB/phút (01:37:44→01:38:44Z), live 95.508 kB/phút; ghim lại trong 28 s cần 140k/phút (biên chỉ ~1,4×) → KHÔNG GHIM, caveat: parent có thể hạ xuống KHÔNG XÁC ĐỊNH ĐƯỢC nếu cửa mù 28 s được coi là quá rộng.
- **Quyết T9: KHÔNG GHIM (sơ bộ, caveat nêu rõ) — ĐỒNG Ý với T5-230.**

### 1.3 Caveat T5-230 §7 do T9 phát hiện: hoán nhãn avail/bal
- Hai lần đọc thủ công của T5 "~02:51Z bal 2.059.068 = 31,95%, avail 4.413.380" và "~02:57Z bal 1.677.620 = 26,03%, avail 4.938.244" bị **hoán nhãn avail/bal** — các giá trị "avail" đó khớp đúng balloon của sampler T9 tại đúng các phút đó (4.413.380 @02:51:26Z; 4.938.244 @02:57:26Z). Lần đọc đầu 02:46:26Z KHÔNG hoán (bal 5.411.076 khớp sampler T9).
- Kết luận "balloon sawtooth 84% → 32%" của T5 là **sai về nhãn**; thực tế theo sampler T9: 84,0% @02:46:26Z → 68,5% @02:51:26Z → 76,6% @02:57:26Z. Số thô nhất quán; chỉ nhãn sai. Kết luận "0 CEIL quan sát được" của T5 vẫn đứng.

## §2. E-247 trên #178 — GHIM 04:45:28Z (xác nhận lần 3; E-247 VẪN ĐÓNG)

Hằng số: CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; SAG−1 = 6.247.216 kB; giá trị sàn 6.378.288 kB (= CEIL − 65.536).

### 2.1 Đợt ghim
- **Chính @04:45:29Z: bal 6.443.824 = CEIL ĐÚNG, avail 349.224 kB, load1 0,32.**
- **Live @04:45:28Z: bal 6.443.824 = CEIL ĐÚNG, avail 355.812 kB, load1 0,32, trigger=watch consec=0.**
- 1 mẫu mỗi sampler, 1 đợt (tới lúc đóng băng). Xả ngay sau: 97,4% @04:46:28/29Z (bal 6.276.404, avail 421.284 / 454.044) rồi leo lại — xả không dừng đúng SAG−1 (6.247.216), cùng mẫu với #177.
- 0 mẫu == CEIL trước 04:45:28Z trong cả hai sampler (125 mẫu mỗi bên, 02:45:25Z–04:49:29Z).

### 2.2 Suýt chạm (bal ≥ 6M — 16 mẫu mỗi sampler, trùng timestamp ±1 s)
| Thời điểm | bal (kB) | % CEIL | avail (kB) | load1 |
|---|---|---|---|---|
| 03:57:28Z | 6.059.936 | 94,04% | — | — |
| 04:01:28Z | 6.323.960 | 98,13% | 429.560 | 0,81 |
| 04:39:29Z | 6.073.024 | 94,25% | — | — |
| 04:42:29Z | 6.348.664 | 98,52% | 390.948 | 0,22 |
| 04:44:29Z | 6.411.356 | 99,50% | — | — |
| **04:45:29Z** | **6.443.824** | **100%** | **349.224** | **0,32** |
| 04:48:29Z | 6.423.200 | 99,67% | 349.640 | 0,29 |
| 04:49:29Z | 6.402.720 | 99,36% | 366.884 | 0,22 |

(Đủ 16 mẫu ≥6M trong `t9-230-analyze.out` / `t9-230-live-analyze.out`; bảng trên trích các mốc leo chính.)

### 2.3 Hình răng cưa (sawtooth) — leo lúc máy rỗi, không do tải
- 82,2% @02:45:25Z → 84,0% @02:46:25Z → xả 63,0% @02:49:26Z → 90,4% @03:08:26Z (bal 5.828.104, max tới lúc đó) → xả 84,5% @03:09:26Z → 62,6% @03:31:27Z → leo 81,4% @03:51:28Z → **98,13% @04:01:28Z** → xả 82,4% @04:02:28Z → 92,2% @04:16:28Z → xả 83,8% @04:21:28Z → 95,8–98,5% @04:40–04:42Z → **GHIM @04:45:28Z** → 97,4% @04:46:28Z → 99,67% @04:48:29Z → 99,36% @04:49:29Z lúc đóng băng.
- Mọi lần leo gần CEIL đều ở tải THẤP (load1 0,15–1,69; riêng đợt leo 04:39–04:49Z load1 0,19–0,47) — chữ ký E-247, không do tải gây ra.
- Lúc đóng băng balloon 99,36% và đang leo — **có thể ghim lại sau khi T9 dừng đo (nợ quan sát đợt 231)**.

### 2.4 Vị thế E-247
- E-247 VẪN ĐÓNG ((i)-228, (g)-229). Tái diễn trên #177 = xác nhận lần 2; **tái diễn trên #178 = xác nhận lần 3** (boot thứ 3 liên tiếp có ghim). T9 không tự phán mở lại, không gán số E mới — parent quyết.

## §3. Birefnet lần 79 — 0 lần chạy thành công — GIỮ

- Không chạy thủ công (chẩn đoán xong đợt 210). Autotrigger dry-run duy nhất: 0 FIRE kỳ vọng và quan sát được; không có file `birefnet-trigger.log` trong `autotrigger-live/round230-t9/` (xác minh 04:08Z và lúc đóng băng — chỉ có 2 log sampler).
- Live trigger = watch consec=0 cả 125 mẫu (xem §6). **Tổng số lần chạy thành công GIỮ 0; lần thử 79.**

## §4. RAM — min 331.268 kB (sampler) / 328.824 kB (thủ công); kỷ lục GIỮ

- Chính: 125 mẫu, 02:45:25Z–04:49:29Z, toàn bộ boot #178 (`82de4239`). Min **331.268 kB @04:15:28Z** (bal 5.867.420, load1 0,24); max 2.632.440 kB @03:31:27Z (bal 4.036.256, load1 1,07); mean 1.005.337,2 kB. load1max 5,48. bal min 4.036.256 / max 6.443.824 kB. bal==0: 0; sag=0; floor=0 (trong log đóng băng); <300k: 0.
- Live: 125 mẫu, 02:45:26Z–04:49:28Z. Min **332.028 kB @04:16:27Z** (bal 5.940.320, load1 0,27); max 2.632.188 kB @03:31:27Z; mean 1.001.586,2 kB. load1max 5,48. <300k: 0.
- **Đọc thủ công prefreeze @04:49:05Z: avail 328.824 kB** (thấp hơn cả hai min sampler — điểm giữa hai tick sampler 04:48:29Z 349.640 / 04:49:29Z 366.884), Balloon 6.378.288 = 98,98% CEIL, load1 0,23. Đây là RAM min thật của đợt.
- **Kỷ lục 196.692 kB GIỮ** (cả ba giá trị min đều cao hơn kỷ lục >130k).
- RAM<512k — chính 27 mẫu, 6 dải: 02:46:25Z n=1; 03:04:26Z n=1; 03:09:26Z n=1; 03:58:28–04:01:28Z n=4; 04:10:28–04:20:28Z n=11; 04:41:29–04:49:29Z n=9.
- RAM<512k — live 26 mẫu, 5 dải: 02:46:26Z n=1; 03:09:26Z n=1; 03:58:27–04:01:27Z n=4; 04:10:27–04:20:27Z n=11; 04:41:28–04:49:28Z n=9.
- Khe hở lớn nhất giữa các mẫu: 61 s ×4 (chính), 61 s ×2 (live) — trôi đồng hồ, như đợt 229. Không mất mẫu nào (125 + 125).
- Dải 04:10:28–04:20:28Z (11 mẫu) trùng cửa kẹt live của T8 (86n2-hb128, playhead đóng băng 04:07:17–04:20:40Z) — xem §8 T8: RAM harness min 305 MB @04:14:25Z; sampler T9 min cùng khoảng 331.268 kB @04:15:28Z (khác cadence 60 s vs 30 s) — nhất quán.

## §5. ENOSPC #178 + headroom + trần inotify

### 5.1 ENOSPC #178 (cả 3 grep khớp nhau mọi lần đo)
39 @02:44:11Z (thủ công) → 40 @02:45:28Z (driver open) → 44 @02:50:24Z → 47 @02:54Z → 51 @02:58Z → 60 @03:09Z → 61 @03:10Z → 62 @03:11Z → 71 @03:21Z → 80 @03:31Z → 89 @03:41:10Z (driver mid) → 99 @03:52Z → 108 @04:02Z → 112 @04:06Z → 121 @04:17Z → 135 @04:32Z → 144 @04:42Z → 146 @04:45:12Z (driver close) → **149 @04:49:05Z (prefreeze)**. Tốc độ ~0,8/phút. Mọi dòng journal đều là `home-assistant-ensure.service` (T01/T56 xác nhận). **FINAL #178 thuộc T2-231.**
- Bối cảnh chuỗi (parent (f)-229): chuỗi 79 sau khi #174/#175 UNDETERMINED → 77→78→79. T2-230 đề xuất #177 = 0, chuỗi 79→80→81 (caveat "một đợt chỉ +1" → 79→80 đã bị parent (f)-229 BÁC, nên 79→80→81 đứng).

### 5.2 Headroom (probe-once.py, cap 30.000)
- open-230 02:45:28Z: **headroom=0**, ceiling=63.737.
- mid-230 03:41:10Z: **headroom=0**, ceiling=63.737 — HOÃN 1× bởi DECODE (first-blocked 03:40:10Z, gate-clear 03:41:10Z; cửa chặn làm việc đúng).
- close-230 04:45:12Z: **headroom=0**, ceiling=63.737.
- prefreeze-230 04:49:05Z: **headroom=0**, ceiling=63.737.
- **Trần inotify 63.737 không đổi cả 4 lần đo.**

## §6. Yên #97 + live-check #49 + B2 #41

### 6.1 Yên #97 (T4-230 §1) — 0/1 KHÔNG ĐẠT
- att1: median 51,0 ms nhưng LOP B VI PHẠM (B2, load1 max 4,06) — KHÔNG HỢP LỆ.
- att2: median 50,0 ms nhưng LOP B VI PHẠM (B2, load1 max 4,60) — KHÔNG HỢP LỆ.
- att3: exit 2 (page wedged, partial 16/20, median 48,0 partial, LOP B ĐẠT 5/5 nhưng không đầy đủ) — KHÔNG HỢP LỆ.
- Lần đầu kể từ 228 cả 3 attempt đều có median ≤ 60 mà vẫn 0/1. **Chuỗi 0-valid 1 → 2** (đợt không hợp lệ thứ 2 liên tiếp; chuỗi hợp lệ #94/#95 đứt ở 229). P3' GIỮ 62. Chuỗi median GIỮ n=57, mean 47,9737. lag5: 2 sự kiện ở att2 (max +14f) — chuỗi 0-sự-kiện GIỮ 0.

### 6.2 Live-check #49 — KHÔNG ĐẠT
- Live avail max **2.632.188 kB = 41,8% GUARD** (6.291.456 kB); 0 mẫu ≥ GUARD trong 125 mẫu live (guard=0).
- trigger=watch consec=0 **cả 125/125 mẫu**; consec max 0; **0 FIRE**.
- Tổng live: 4.653 + 125 = **4.778 mẫu**; tổng FIRE **GIỮ 2**.

### 6.3 B2 #41 — 238 spike (giảm từ 446)
- Tổng 238 spike, 02:46:26Z–03:45:56Z, toàn bộ boot #178; theo giờ: 02:xx 85, 03:xx 153; **0 spike sau 03:45:56Z** (máy yên ~64 phút cuối đợt).
- Top comm: chrome 117, MainThread 47, hatch 30, WebKitWebProces 24, ffmpeg 10, python3 8, ffprobe 2. load1 max (watcher) 6,53.
- Đối chiếu cửa W1 (b2watch):
  - W1a: 17 spike, load1max **4,06** — WebKitWebProces pid 195583 ×12, MainThread ×4, hatch ×1. Khớp T4 att1 LOP B VIOLATION (load1 max 4,06).
  - W1b: 8 spike, load1max **4,60** — WebKitWebProces pid 198788 ×8. Khớp T4 att2 LOP B VIOLATION (load1 max 4,60).
  - W1c: 4 spike, load1max **3,5** — WebKitWebProces pid 201690 ×4 (03:29:06–03:29:21Z, load1 3,04–3,5). GHI NHẬN: T4 att3 LOP B ĐẠT 5/5 theo 5 lần đo tải riêng của T4; b2watch liên tục ghi load1 >3 trong cùng cửa — khác phương pháp đo, không mâu thuẫn verdict T4; T4 quyết.

## §7. Kỷ luật W1/DECODE — T9: 0 vi phạm

### 7.1 Daemon T9
- 4 daemon chạy 02:45:25–28Z (gate clear 02:45:25Z), lấy mẫu liên tục tới đóng băng 04:50:25Z: sampler chính pid 157164, live autotrigger pid 157173 (dry-run), b2watch pid 157223, driver pid 157244 (open-230 / mid-230 03:41:10Z / close-230 04:45:12Z + reboot watch). Không có daemon T9-229 cũ nào còn chạy lúc khởi động.
- Script tái dùng từ round229-t9, md5 đã xác minh lúc setup: sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, probe-once.py `9972fe02…`, sampler-autotrigger.py `ae337f5c…`; driver `t9-230-driver.sh` md5 `a35b4b43…`.
- **Cửa chặn đúng 1 lần ghi:** exec copy analyzer ~02:49Z bị từ chối khi DECODE-MEASURING hiện (từ 02:48:52Z); không có ghi nào xảy ra. Cửa mở 02:58:20Z; copy xong 02:58:33Z.
- Mid probe hoãn 1× bởi DECODE (03:40:10Z → 03:41:10Z) — đúng quy tắc. Driver tự thoát sau close-230 04:45:12Z; 3 daemon còn lại T9 kill 04:50:25Z sau khi đóng băng log.

### 7.2 Cửa DECODE đợt 230 — 5 cửa, toàn bộ trên #178 (chủ sở hữu marker: P3-230 §8; T4 poller đối chiếu)
- D1: **02:48:52Z (marker birth 02:48:52.968Z) – ~02:57:28Z** (T4 poll đóng; T9 kiểm vắng 02:58:20Z). Smoke 02:48–02:51Z + long 02:51–02:56Z. ~8,6 phút.
- D2: **~03:13:18Z – ~03:17:04Z** (T4 poll; P1 thấy HIỆN 03:13:54Z, clear 03:17:50Z). Pass a. ~3,8 phút.
- D3: **~03:31:52Z – ~03:35:47Z** (P3 báo; T9 không quan sát trực tiếp — gate T9 03:31:28Z clear, 03:40:10Z chặn). Pass b.
- D4: **~03:36:49Z – ~03:41:10Z** (driver T9: chặn 03:40:10Z, clear 03:41:10Z; pass c xong 03:40:43Z). Pass c.
- D5: **03:42:30.966Z (mtime marker, T4) – ~03:46:25Z** (pass d xong), gỡ trước 03:46:45Z (T4 kiểm). Pass d.
- T4 đánh số #1/#2/#3 (poller ghi 2 + quan sát 1 sau khi thoát 03:31:10Z); "#3" của T4 = D5 của T9. T9 dùng đánh số D1–D5 theo P3 (chủ sở hữu).
- **F-230-T4-1: T4 TỰ BÁO DECODE VI PHẠM** — 2 lần ghi script scan-windows rơi trong D5 (03:42:30–03:46:45Z); T4 kiểm marker 03:42:32Z, thấy HIỆN, vẫn ghi. Parent/T10 phán. Nếu xác nhận: **chuỗi DECODE 10 → 11** (parent (j)-229 đặt chuỗi ở 10).

### 7.3 Cửa W1 đợt 230 (T4-230 §2; marker file đối chiếu)
- W1a **03:19:20–03:22:53Z** (inner-end 03:22:47Z; marker 03:19:20.565Z, attempt-done 03:22:53.559Z). W1b **03:24:01–03:27:34Z** (inner-end 03:27:28Z; marker 03:24:00.999Z, done 03:27:34.658Z). W1c **03:27:57–03:30:47Z** (inner-end 03:30:41Z; marker 03:27:57.125Z, done 03:30:48.020Z — bảng T4 ghi outer-end 03:30:47Z, chênh 1 s so với mtime file done; T9 dùng bảng T4).
- Sampler trong cửa W1 (cả hai): 0 mẫu == CEIL (W1a n=4, W1b n=4, W1c n=3 mỗi sampler; load1 0,8–3,62).

### 7.4 Ứng viên W1 đợt 230 (T4-230 §7; parent/T10 phán — T9 chỉ ghi nhận, không phán)
- **F-230-T4-8:** P1 LIMITS +.done trong W1a (birth 03:19:09.147Z — 11 s TRƯỚC khi W1a mở; mtime 03:19:47.691Z trong W1a). P1 tự báo 0 vi phạm — mẫu trễ §7.1(2).
- **F-230-T4-9:** Parent viết §14.2-229 (aggregate mtime 03:20:39.591Z) + bullet đính chính §158 (GAP mtime 03:22:30.930Z) TRONG W1a. Trường hợp đặc biệt (parent là người phán).
- **F-230-T4-10:** build-loop-log.md sửa trong W1b (mtime 03:24:08.084Z, 7 s sau khi mở) — cùng mẫu với F-229-T4-10 (đã phán VI PHẠM ở (i)-229).
- **F-230-T4-11:** PARENT-NOTE.md sửa trong W1c (mtime 03:28:48.755Z, 51 s sau khi mở).
- T4 tự ghi trong W1: 0 vi phạm (F-230-T4-12 vite-lock bookkeeping — miễn).
- **Chuỗi W1 0-vi phạm: GIỮ 0** (sau (i)-229: 1 vi phạm F-229-T4-10, chuỗi giữ 0). **Chuỗi DECODE: 10** (sau (j)-229); 10 → 11 nếu F-230-T4-1 xác nhận.

### 7.5 Đối chiếu w1scan độc lập của T9 (F-230-T4-15)
- T9 quét mtime toàn bộ repo-1 + hidden_files lúc 04:50:41Z: **34 file có mtime trong W1** (`t9-230-w1scan.out`).
- W1a 17 file: 7 file ngoài T4 — **khớp đúng T4** (repo-1 4: aggregate-229 + P1 LIMITS + P1.done + GAP; hidden_files 3: round229-parent-verify ×3) + 10 file T4-own.
- W1b 6 file: toàn bộ T4-own. **build-loop-log.md VẮNG trong danh sách W1b của T9 — ĐÃ GIẢI THÍCH, không mâu thuẫn T4:** file bị sửa LẠI lúc **04:46:21.859Z** (size hiện 4.134.097 B), đẩy mtime ra khỏi W1b; T4 quét sớm hơn nên bắt được mtime 03:24:08.084Z. Quan sát F-230-T4-10 của T4 vẫn đứng.
- W1c 12 file: 11 T4-own + PARENT-NOTE.md — **khớp T4** (1 file).
- 0 file trong khoảng inner-end→outer-close (file cuối mỗi cửa đúng bằng inner-end: W1a 03:22:47Z, W1b 03:27:28Z, W1c 03:30:41Z).

## §8. Các luồng khác đợt 230 (đọc từ LIMITS của họ; T9 chỉ tóm tắt + đối chiếu)

- **P1-230: E19 ĐẠT** (duck depth 1,26/1,29 dB, trong (0,66; 2,91) như dự đoán; đối xứng ±0,01 dB). 0 vi phạm W1/DECODE (2 lần hoãn: DECODE ~8,5 phút gate 2b = D1; ~4 phút gate 10a = D2).
- **P2-230: ĐẠT** (phương pháp (ii)). Tone 0/56 SẠCH — chuỗi khôi phục 0 → 1. Vid 0/32 SẠCH, cửa sổ đầu 4/4 SẠCH — **KHÔNG tái diễn ramp**; bằng chứng F-220-P2-2 ủng hộ KHÔNG mở lại (parent quyết). F-227-P2-2 GIỮ MỞ (media clock 0,54–1,00×). F-230-P2-1 tự báo — DECODE mở giữa pan-b, chạy lại sạch.
- **P3-230: ĐẠT.** J live 29/29, 0 miss; J15 0/608, margin 0,318 s không đổi; D-sàn12 2/608, không miss mới; H3 thử nghiệm đợt 3: 0/608, raise preload thật 192/608 (31,6%); H2 0/608, raise 351/608; N11b +2 điểm (b 2.005 s; d 2.160 s), n 29→31, median 2.592→2.588 s (ĐỔI, chuỗi=3), mean 3.252→3.177 s, ĐẠT 28/31; sampler v2 KHÔNG CHẠY (early-rate 0,0% ≤ 15%) — ON-chain (1) DỪNG; drift 74; tsc 0, suite 139/139 PASS; smoke PASS. **F-230-P3-8 — XUNG ĐỘT N11b (CHƯA NGÃ NGŨ):** P4 công bố n=32, median 2.532 s, ĐẠT 29/32, lệch đúng 1 điểm: long-230 = 1.991 s (loadPreClick 0,91 < 1,2). P3 giữ n=31 (quy tắc đứng "long không bao giờ tính"); P4 cho rằng quy tắc đứng chỉ đặt loadPreClick < 1,2 và script của nó lặp [long,a,b,c,d]. Parent/T10 phán: (i) giữ n=31 hoặc (ii) đổi quy tắc để long tính khi loadPreClick < 1,2 (n=32). Chuỗi đổi median = 3 theo cả hai cách.
- **P4-230: harness 55/56 ×3, chỉ N2a KHÔNG ĐẠT (lần 34, bit-identical 206–229).** N2a: worstErr 0,398 st (PASS), worstAM 0,5339 (bar ≤0,35 FAIL), worstSB 0,160 (PASS). N11b n=32 theo P4 (xem xung đột trên). Sampler v2 OFF. Drift 74. playFalse 0 mọi pass cả hai phase — chuỗi sạch đợt thứ 4 liên tiếp. D-sàn12 H3 thử nghiệm đợt 3: 0/608; preload live là flat 15 s (công thức J15) — driver live chạy J15, KHÔNG phải H3. Harness chạy 02:45–02:48Z, gate CLEAN toàn bộ, 0 BLOCK, 0 ABORT (trước D1).
- **T2-230:** FINAL #175 = UNDETERMINED; #176 = UNDETERMINED (đề xuất; cách đọc khác = 0); **#177 = 0 (robust STRONG)**; n 87/101 → 87/102 đề xuất (87/103 nếu #176 = 0). ENOSPC: #176 UNDETERMINED; #177 UNDETERMINED; chuỗi 79 → 80 → 81, tập 24 → 25 → 26, liên tiếp 14 → 15 → 16 (caveat "một đợt chỉ +1" → 79→80 — parent (f)-229 đã BÁC caveat này, nên 79 → 80 → 81 đứng). token_usage check #6: không wipe #3. Chuỗi W1 GIỮ 0; chuỗi DECODE 9 (chờ parent phán — 9 → 10 hoặc 9 → 11).
- **T5-230:** #177 = FULL REPLAY (sơ bộ, 172/172; dpkg đóng băng 112.599 B / `211bb078`, cửa cài 23:52:34–23:58:42Z ~368 s; tập == #167 đúng). #178 = FULL REPLAY (sơ bộ, 172/172, LIVE; dpkg live 1.519 dòng / `69a595e3`; cửa 02:07:30–02:09:10Z ~100 s; live 956 == live-167). Lệch danh sách: 71 trên #178 vs 37 trên #175/#176/#177 (2 mirror; cơ chế CHƯA XÁC ĐỊNH; không phải tiêu chí phân loại). Fold #18: ledger không đổi (ts 1796118827, added 173, sha256 `ed9bf64bda4c`). Chuỗi sửa toàn cục GIỮ 10. libevent lần kiểm trực tiếp thứ 20: vẫn không ứng viên. T5 tự đính chính: "POSTBOOT #178 CHƯA CÓ" trước đó là kiểm sai đường (round229-t56 thay vì round230-t56).
- **T56-230:** Watcher-230 pid 163651, START 02:46:57Z. Khoảng không-watcher 229→230 = 52m04s. Prune 101 XONG 2 file (queue 60 → 58); 21 file vẫn quá hạn; lệch queue −1 (F-230-T56-4). STALE = 14 GIỮ. **F-230-T56-1: REDO vẫn HỎNG — unit KHÔNG TỒN TẠI (xác minh lần 2 liên tiếp); T56 KHÔNG cài lại (fail-closed, parent quyết).** F-230-T56-3 clock skew lần lặp 3 (11 s, 24 s, 20 s). F-230-T56-7: boot ngắn liên tiếp (#174 10.934 s, #175 3.861 s, #176 7.905 s, #177 7.430 s). Không reboot mới trong 230 tới lúc T56 đóng.
- **T7-230:** Run 261 TIMEOUT; **CA #61 TÍNH** (cf-final 135 s; verdict KHÔNG nhạy-viết-lại — phá chuỗi 5 verdict nhạy); họ 50 → 51 = 27S/16T/8F. Chuỗi SUCCEEDED 4 → 0. Run 261 đi qua 2 reboot (#177 + #178) — lần đầu. OUTAGE 230: chỉ 1 gap vượt 1.600 s về mặt cơ học (max 1.800,060 s, SQL lag() 1.800,06033 s) — nhịp danh nghĩa HB→HB; T7 đề xuất KHÔNG OUTAGE THẬT MỚI. **Theo ngưỡng mới 1.900 s của parent (từ 230), 0 gap vượt.** Slot-lành: HB 6/6, DR 0/3, FP 3/3 — cửa KHÔNG lành; chuỗi GIỮ 0. DR tích lũy 482 → 482. (m) #178 thô: 46.444/46.507/46.564 (cho T2-230). F-218-T7-1: run 261 là trường hợp viết-lại-không-sự-kiện thứ 14. F-219-T7-1: dự đoán prune đúng lần thứ 8 liên tiếp. Run 262 đang chạy (verdict thuộc T7-231).
- **T01-230:** GAP §158 append 02:47:05Z; survey boot #178 12/12 khớp; đề xuất #178 = `82de4239`. ENOSPC journal 39 @02:44:10Z, 100% home-assistant-ensure.service. **Xung đột neo (q) cần gắn cờ:** T01-230 §6 nói T10-230 trước 269 → sau 270; điều phối-230 = 271; parent-230 trước 271 → sau 272. T7-230 §11 nói (trích quy tắc "T10-N trước = parent-(N−1) sau, +1 mỗi handoff"): T10-230 trước 271 → sau 272; điều phối-230 = 273; parent-230 trước 273 → sau 274. Bản T7 khớp số học (p)-229 (parent-229 sau = 271); bản T01 lệch 2. Gắn cờ cho T10/parent đối chiếu; T9 không quyết.
- **T8-230: Harness 5/6 — KHÔNG ĐẠT** (WebKit 86n2-hb128 TIMEOUT 124, kẹt live P5-phaseB-long, playhead đóng băng 0,367 từ 04:07:17Z tới khi node bị giết 04:20:40Z, ~800 s; B1-TRIGGER-199 + FRESH-CONTENT-189 @04:09:17.919Z; diag-stall ×2 + 1 sau timeout; vite sống HTTP 200 @04:09:22Z, chết sau khi giết node). Chromium 6/6 sạch. **O8 ĐẠT 21/21 ×3** (WebKit att1 04:29:42Z, att2 04:30:36Z, Chromium 04:31:27Z). **FULL PASS đợt 230: KHÔNG.** Chuỗi (đề xuất): 6/6: 1 → 0 (ĐỨT); 84l10: 2 → 3; 86n2-P1: 46 → 0 (ĐỨT); E4: 17 → 18; #35: 12 → 13; O8: 4/4 → 5/5; B1/B2: 1 → 0 (ĐỨT — trigger live thật); V5 LIVE: GIỮ 15/15; #36 không-tái-diễn: 2 → 3; kẹt cộng dồn: 36 → 37 (đề xuất, F-230-T8-2 — chữ ký khác #36: 86n2-P5, playhead 0,367, KHÔNG GST warning, avail 627 MB lúc bắt đầu rồi rơi). RAM lúc kẹt: 627 MB → min 305 MB @04:14:25Z (trong lúc kẹt); balloon 5.420.304 → 5.686.032 kB cùng khoảng — nhất quán sampler T9 (bal 5.811.936 @04:14:28Z, avail 399.612).

## §9. Nợ + giao phẩm + kiểm ổn định

### 9.1 Nợ sang đợt 231 (và parent/T10)
- **T2-231:** FINAL #178 (ENOSPC #178: 149 @prefreeze) + (m) #178 (thô 46.444/46.507/46.564 từ T7-230) + pin-cuối #178 FINAL khi #178 chết.
- **T5-231:** replay chính thức #178 + pin-cuối #178 (FINAL khi #178 chết).
- **T9-231:** pin-cuối #178 FINAL + E-247 watch (balloon 99,36% và đang leo lúc đóng băng — có thể đã ghim sau khi T9 dừng đo) + live-check #50 + B2 #42 + birefnet lần 80 + ENOSPC #178/#179.
- **T56-231:** watcher-231 + POSTBOOT (nếu reboot) + REDO (F-230-T56-1: unit KHÔNG TỒN TẠI lần 2 liên tiếp — parent quyết có cài lại hay không).
- **T7-231:** verdict run 262 + điều tra DR chết (0/3) + OUTAGE theo ngưỡng mới 1.900 s.
- **T4-231:** yên #98.
- **Parent/T10 phán:** F-230-T4-1 (DECODE — chuỗi 10 → 11 nếu xác nhận), F-230-T4-8/9/10/11 (W1), xung đột neo (q) T01 vs T7 (§8), xung đột N11b long-230 (n=31 hay n=32), F-230-T8-2 (kẹt cộng dồn 36 → 37?), F-220-P2-2 (bằng chứng ủng hộ KHÔNG mở lại — parent quyết), E-247 (xác nhận lần 3 trên #178 — có mở lại hay không).
- **(r) tension cần parent/T10 đối chiếu:** §14.2-229 (r) nói "(T01-230 chưa chạy…)" nhưng trên đĩa §158 vẫn mang header của T01-230 (append 02:47:05Z) và bullet đính chính của parent ghi rõ "§158 do T01-230 viết tạm" — parent có thể đã đọc trước 02:47Z và viết §14.2 lúc ~03:20Z. Quyết (a)–(s) không bị ảnh hưởng.

### 9.2 Log đóng băng (round230-t9)
- `ram-sampler-FROZEN.log`: 125 dòng, md5 `f9ca8c28dcf41de36dd83f1216ef8db1` (02:45:25Z–04:49:29Z).
- `autotrigger-live/round230-t9/ram-sampler-FROZEN.log`: 125 dòng, md5 `707740554c5224558cfafe52767f5fc7` (02:45:26Z–04:49:28Z).
- `b2-spikes-FROZEN.log`: 3.332 dòng, md5 `67e3690bd8a53460d7bdc836e5d3c34a` (238 spike).
- `headroom-log-FROZEN.txt`: md5 `c876a6294d9722994006f0e6b34878ec` (4 probe: open/mid/close/prefreeze, headroom=0 cả 4).
- Phân tích: `t9-230-analyze.out` (60 dòng), `t9-230-live-analyze.out` (58 dòng), `t9-230-b2-analyze.out` (72 dòng), `t9-230-w1scan.out` (35 dòng). Cửa sổ: `t9-230-windows.py` (W1a/W1b/W1c + D1–D5 đã điền).
- Boot: #178 sống suốt đợt (01:54:33Z → còn sống lúc đóng băng 04:50:25Z; tuổi lúc đóng băng 10.552 s). Không reboot trong đợt 230.

### 9.3 Giao phẩm
- `docs/PHASE9_ROUND230_T9_LIMITS.md` (file này) + file `.done` 0 B cùng tên + file paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round230-t9.txt` (2 entry).
- Stage theo quy tắc parent (k)-229: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1 vào LIMITS (xem §9.4).

### 9.4 Kiểm ổn định sau ghi
- Nguồn lúc đóng (xác minh 04:52Z, sau khi đóng băng): aggregate-229 48.093 B / md5 `753aaa89293ce53dc928342a50ecc8e2` (mtime 03:20:39.591Z); GAP 1.582.651 B / `94fcb746f292156958e6be02abb4cc64` / 2.945 dòng (mtime 03:22:30.930Z). **Không thay đổi kể từ lúc parent viết (~03:20–03:22Z). Không sóng lật trong đợt 230.**
- Repo-1 mtime của LIMITS này lúc stage: **2026-12-04 05:02:01.952Z** (28.677 B / md5 `7716f232…` lúc đó; lần sửa cuối thêm §9.4 đổi mtime/md5 — md5 cuối xem báo cáo parent).
- T9 đợt 230: **0 vi phạm.** Tất cả 12 luồng đã đóng cờ trước T9 (P1, P2, P3, P4, T01, T2, T4, T5, T56, T7, T8 — mỗi luồng LIMITS + .done); chỉ còn T10 tổng hợp.
