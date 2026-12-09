# PHASE9_ROUND234_T9_LIMITS.md — T9 đợt 234 (HEADROOM/ENOSPC: E-247 + PIN-CUỐI #183 FINAL + LIVE-CHECK #53 + B2 #45 + BIREFNET 83 + ENOSPC #183 FINAL / #184)

T9 đợt 234 — HEADROOM/ENOSPC. Phase 9 VCut build loop, đợt thứ 44 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 09:35 +07 05/12/2026 (= 02:35:51Z). Hạn cứng 12:35:51 +07 05/12/2026 (= 05:35:51Z); hạn nộp cờ ~12:00 +07 (= 05:00Z). **Một boot trong đợt: #184** (btime 1796439335 = 02:55:35Z 05/12, boot_id `e0c65b44-bbbb-402a-bce2-096e986f1bce`) — KHÔNG reboot giữa đợt (lần đầu kể từ đợt 229, theo P4-234). **#183 ĐÃ CHẾT 02:55:35Z** (sống 7.620 s) — pin-cuối #183 + ENOSPC #183 FINAL nay đủ dữ kiện để chốt.

Nguồn điều hành đợt 234: **quyết parent §14.2-233** (aggregate-233 **66.301 B / md5 `8eb3ae5a`**, parent viết 03:23Z — ĐỢT SẠCH THỨ 25, tổng điền sẵn GIỮ 32; T9 xác minh trực tiếp trên đĩa lúc mở ~03:26Z + kiểm lại 04:47:49Z, KHÔNG ĐỔI). Baseline lúc mở: GAP 1.629.562 B / `e98f8beb` / 2.985 dòng. Thay đổi nguồn TRONG đợt (đã xác minh, hợp pháp): T01-234 append GAP §162 03:44:12Z (nay 1.642.604 B / `f4df7479` / 2.998 dòng — xem §9).

**T9-234 TỰ BÁO F-234-T9-1 (ứng viên vi phạm W1 — xem §8.1):** 2 file `t9-234-pin183.py` + `t9-234-pin183.out` ghi lúc 03:28:54.787Z / 03:28:55.054Z, TRONG cửa W1a của T4-234 (03:28:29–03:31:11Z). T4-234 đã liệt kê đúng 2 file này là ứng viên W1 duy nhất trong F-234-T4-9. T9 đề xuất parent phán VI PHẠM (cùng mẫu F-233-T7-1 / F-233-T2-3 — parent đã phán VI PHẠM ở (i)-233). Chi tiết + bài học ở §8.1.

## §0. Verdict — PIN #183 KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL, đề xuất) + ENOSPC #183 FINAL = UNDETERMINED (đề xuất) + E-247 VẪN ĐÓNG + LIVE-CHECK #53 KHÔNG ĐẠT + B2 #45 = 157

- **Pin-cuối #183: KHÔNG XÁC ĐỊNH ĐƯỢC (UNDETERMINED FINAL — đề xuất, fail-closed).** 60 mẫu mỗi sampler (log đóng băng T9-233, md5 xác minh), 0 mẫu CEIL, max 91,62% @01:48:05Z, mẫu cuối 86,33% @01:57:06Z, cách CEIL 880.604 kB; đuôi mù tới lúc chết **3.509 s (~58,5 phút)** — tái ghim chỉ cần 154,1 s ở tốc độ leo nhanh nhất (+342.864 kB/phút), thậm chí leo bền 251 kB/s (15.049 kB/phút) cũng đủ ghim trong đuôi mù. Không thể kết luận (xem §1). **T5-234 đối chiếu độc lập: 14/14 MATCH với `t9-234-pin183.out`** (T5-234 §3). Parent quyết FINAL.
- **ENOSPC #183 FINAL = UNDETERMINED (đề xuất, fail-closed).** Prefreeze 93/89/87 @01:57:28Z (T9-233 §6.3 — ba grep lệch nhau, xem §6.1); đuôi mù 01:57:28Z → 02:55:35Z ≈ **3.487 s (~58,1 phút)** không quan sát được, journal mất theo reboot. Chuỗi đề xuất: **86 → 87**; tập 31 → 32; liên tiếp 21 → 22 (#162–#183). Parent quyết (xem §6).
- **E-247 trên #184: 0 mẫu CEIL trong đợt 234** (130 mẫu: 65 chính + 65 live). Max bal **5.576.376 = 86,54% CEIL @03:41:28Z** (mẫu đầu). Ghim quan sát được vẫn chỉ #176/#177/#178/#180 (4 lần) — không có xác nhận lần 5. **E-247 VẪN ĐÓNG** theo (d)-233 — T9 chỉ ghi nhận, KHÔNG tự phán mở lại (xem §3).
- **Live-check #53: KHÔNG ĐẠT** (live avail max 2.855.024 kB = 45,38% GUARD trên #184 @04:06:28Z; consec = 0 cả 65 mẫu; 0 FIRE; tổng live 5.049 + 65 = 5.114; tổng FIRE GIỮ 2).
- **B2 #45: 157 spike** (58 @03:xx + 99 @04:xx; phủ ~64,0 phút ≈ 147/giờ — THẤP HƠN 233 ~205/giờ, gần 232 ~139/giờ; caveat phủ ngắn + khe đầu đời 45m53s không watcher). Load1 max (watcher) 10,17.
- **ENOSPC #184 (thô, prefreeze — FINAL thuộc T2-235): 36/36/36 @03:41:28Z → 66/66/66 @04:15:10Z → 92/92/92 @04:45:11Z → 93/93/93 @04:46:10Z (đọc tay).** Ba grep KHỚP nhau cả 4 lần đo (khác #183 — không lệch). Tốc độ ~0,88/phút.
- **RAM min: #184 chính 482.148 kB / live 505.576 kB (@03:49:28Z).** Kỷ lục 196.692 kB GIỮ. RAM<512k: chính 1 / live 1 (cùng mẫu 03:49:28Z).
- **Headroom: 0 / 0 / 0** (open-234 #184 / mid-234 #184 / close-234 #184); trần inotify 63.737 không đổi cả 3 lần đo.
- **Birefnet lần 83: 0 lần chạy thành công — GIỮ.**
- **Yên #101: 0/1 KHÔNG ĐẠT (T4-234 — 3 attempt wedged, exit 2/3/3); chuỗi 0-valid 0 → 1 (đề xuất); P3' GIỮ 64; median n GIỮ 59, mean 48,0593; sổ đề xuất 178/181, occ 261/280, CHƯA THĂNG CẤP.**
- **FULL PASS đợt 234: KHÔNG** (yên #101 0/1 KHÔNG ĐẠT theo T4-234; các ứng cử viên vi phạm W1/DECODE còn chờ parent phán — xem §8).
- **T9 đợt 234: 1 ứng viên vi phạm TỰ BÁO (F-234-T9-1, W1 — §8.1).** Không có lần khởi động lại daemon nào trong cửa DECODE đợt này (khác 233); mọi lần ghi setup khác đều sau kiểm gate sạch — trừ F-234-T9-1.

### 0.1 Đính chính số học — 1 quirk script (không ảnh hưởng số, đã sửa + chạy lại)

- Script `t9-234-pin183.py` bản đầu có **lỗi đơn vị ở dòng sustained-rate**: in `gap/blind_tail/60` (= 4 kB/phút, SAI) thay vì `gap/blind_tail*60` (= 15.049 kB/phút, ĐÚNG). T9 tự phát hiện khi đối chiếu tay, sửa script (sed) + chạy lại, `.out` cuối đã đúng (251,0 kB/s = 15.049 kB/phút). T5-234 đối chiếu 14/14 MATCH với bản `.out` ĐÃ SỬA. Quirk nhỏ thứ hai (T5-234 §3 ghi nhận): vòng burst-check hardcode 3509 cho cả sampler live (đuôi live thật 3.511 s) — lệch nhãn 2 s, mọi kết luận giữ nguyên.

## §1. Pin-cuối #183 — KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL — đề xuất, fail-closed)

### 1.1 Số liệu (`t9-234-pin183.py` — `t9-234-pin183.out`; từ 2 log đóng băng T9-233)
- Frozen log md5 xác minh trước khi đếm: chính `3d89a8e5…` / live `99b278e4…` — KHỚP T9-233 §10.2 (T9-234 đã chạy `md5sum` trực tiếp trên 2 file trước khi đếm: chính `3d89a8e5b4847562789e2855be14a2d1`, live `99b278e44ae0181b458574956eb3acd0`; b2-spikes-FROZEN `ea8da337…`, headroom-FROZEN `50aa287b…` cũng khớp).
- Chính: **60 mẫu** #183, 00:58:03Z–01:57:06Z. **0 mẫu == CEIL.** Max bal **5.903.576 = 91,62% CEIL @01:48:05Z** (load1 0,67). Mẫu cuối @01:57:06Z: bal **5.563.220 = 86,33%**, avail 1.045.508, load1 0,57.
- Live: **60 mẫu** #183, 00:58:03Z–01:57:04Z. **0 mẫu == CEIL.** Max bal **5.903.576 = 91,62% @01:48:04Z**. Mẫu cuối @01:57:04Z: bal 5.563.220 = 86,33%, avail 1.050.668, load1 0,57.
- Khoảng cách tới CEIL lúc mẫu cuối: **880.604 kB** (cả hai sampler).
- Tốc độ leo 60 s nhanh nhất trên #183: **+342.864 kB/phút** (01:09:04Z→01:10:04Z chính; 01:09:03Z→01:10:03Z live) — tái ghim ở tốc độ đó cần **154,1 s**.
- Đuôi mù (wall): mẫu cuối chính 01:57:06Z vs btime #184 02:55:35Z = **3.509 s (58,5 phút)** (live 3.511 s). Đuôi mù thật ~3.476 s sau khi trừ lệch đồng hồ ≥33 s — vẫn cùng bậc.
- Kiểm burst cực đoan: chỉ cần **251,0 kB/s sustained trong 3.509 s = 0,027× burst #173** là đủ ghim (15.049 kB/phút — chậm hơn mọi tốc độ leo quan sát được trên #183). Burst 9.200 kB/s × 3.509 s = 32.282.800 kB >> gap 880.604 kB. Ngay cả ở tốc độ leo phút cuối (+152.220 kB/phút, 01:56:06Z→01:57:06Z) tái ghim cũng chỉ cần ~347 s << 3.509 s (T5-234 §3 tính độc lập, khớp).
- Bal ≥ 6M: 0 mẫu mỗi sampler; avail<512k: 1; avail<300k: 0.
- Đọc tay ngoài log sampler (T9-233 §5.1 @01:57:28Z): bal 5.611.656 = 87,09%, avail 1.014.440 kB — gap 832.168 kB, đuôi mù từ đó 3.487 s. Không rút ngắn đuôi mù đáng kể (chỉ 22 s).

### 1.2 Verdict
- **Pin-cuối #183 = KHÔNG XÁC ĐỊNH ĐƯỢC (FINAL, đề xuất).** Giống #181 (gap 321.920 kB, đuôi ~13 giờ, tái ghim 86,0 s), không giống #180/#182 (KHÔNG GHIM — gap lớn + đuôi mù ngắn): #183 có gap VỪA (880.604 kB) nhưng đuôi mù DÀI (3.509 s = 22,8× thời gian tái ghim 154,1 s). Balloon lúc mẫu cuối đã 86,33% và đã 2 lần vượt 90% trong đời quan sát được — trong 58,5 phút không quan sát được, balloon hoàn toàn có thể đã chạm CEIL rồi xả. Không có cách nào loại trừ.
- Ranh giới: verdict dựa trên 60 mẫu mỗi sampler (00:58–01:57Z 05/12) + 1 đọc tay @01:57:28Z; toàn bộ đời #183 ngoài cửa sổ đó (00:48:35–00:58:03Z đầu đời 568 s + 01:57:06Z–02:55:35Z cuối đời 3.509 s) không có sampler nào. Không có nguồn dữ liệu balloon nào khác cho #183 (journal mất theo reboot; T4/P3/T5 không đo balloon). **T5-234 đối chiếu độc lập 14/14 MATCH; T2-234 §2 đối chiếu cùng các số (60 mẫu, max 91,62%, gap 880.604 kB, đuôi 3.509 s).**
- So sánh tiền lệ (chuỗi pin): #181 UNDETERMINED FINAL (parent (d)-233, CHÍNH THỨC); #182 KHÔNG GHIM FINAL (parent (d)-233, CHÍNH THỨC; T5-234 đối chiếu 20/20); #180 KHÔNG GHIM FINAL; #178 UNDETERMINED FINAL; #179 KHÔNG GHIM; #176/#177 KHÔNG GHIM.

## §2. Pin-cuối #182 — đối chiếu đã xong ở 233/234 (không làm lại)

- Parent (d)-233 đã quyết CHÍNH THỨC: **pin #182 = KHÔNG GHIM FINAL** (theo T9-233 §2). **T5-234 §2 đối chiếu độc lập: 20/20 MATCH với T9-233** (7 mẫu mỗi sampler, 0 CEIL, max 4.867.508 = 75,54% @00:43:08Z, mẫu cuối 4.173.724 = 64,77% @00:49:08Z, gap 2.270.100 kB, leo nhanh nhất 204.080 kB/phút, tái ghim 667,4 s, đuôi mù −33 s). T9-234 KHÔNG đếm lại — ghi nhận đối chiếu đã khớp, giữ nguyên.

## §3. E-247 trên #184 trong đợt 234 — 0 mẫu CEIL (quan sát được); VẪN ĐÓNG

Hằng số: CEIL = 6.443.824 kB; GUARD = 6.291.456 kB; SAG−1 = 6.247.216 kB; giá trị sàn 6.378.288 kB (= CEIL − 65.536).

### 3.1 Trên #184 trong đợt 234 — 0 mẫu CEIL (65 mẫu mỗi sampler)
- Max bal **5.576.376 = 86,54% CEIL @03:41:28Z** (chính; live cùng giá trị @03:41:28Z), avail 755.696/764.232 kB, load1 0,84. Cách CEIL **867.448 kB** ngay từ mẫu đầu.
- Mẫu cuối @04:45:30Z (chính): bal 5.385.592 = 83,57%, avail 1.206.660 kB, load1 0,29. Live @04:45:28Z: bal 5.385.592 = 83,57%, avail 1.206.660 kB (xem §5 — live avail cuối lệch nhỏ do thời điểm lấy mẫu).
- Hình răng cưa: 86,5% @03:41:28Z → xả 74,7% @03:42:28Z (bal 4.810.564) → leo/xả quanh 65–75% tới 04:30Z → leo lại 81,1% @04:44:30Z (bal 5.227.088) → 83,6% @04:45:30Z. Không lần nào chạm SAG−1 hay sàn. Bal ≥ 6M: **0 mẫu** mỗi sampler. 0 mẫu == CEIL, 0 mẫu == SAG−1, 0 mẫu == sàn.
- **Khe mù đầu đời #184: 02:55:35Z–03:41:28Z (2.753 s ≈ 45,9 phút):** không sampler T9 nào chạy (daemon T9-233 đã chết theo reboot 02:55:35Z; daemon T9-234 mở 03:41:28Z sau khi W1 đóng — xem §8.1). Balloon lúc 03:41:28Z đã ở 86,54% — thời điểm leo/xả trước đó KHÔNG quan sát được. E-247 trên #184 trong khe này không xác định được; chỉ tính những gì quan sát được (0 CEIL trong 65 mẫu).
- Đọc tay prefreeze @04:46:10Z (ngoài log sampler): bal 5.483.556 = 85,09%, avail 1.063.244 kB, load1 0,34 — gap 960.268 kB. Đây là đọc tay duy nhất sau mẫu sampler cuối 04:45:30Z.

### 3.2 Trên #183 (từ log đóng băng T9-233 — bổ sung cho (d)-233)
- 0 mẫu CEIL trong 60 mẫu quan sát được mỗi sampler (00:58–01:57Z 05/12); max 91,62% @01:48:05Z (xem §1). Khe mù: 568 s đầu đời + 3.509 s cuối đời không quan sát được. **#183 là boot thứ 3 liên tiếp (sau #181, #182 — theo cách đếm ghim quan sát) không có ghim quan sát được** — với caveat khe mù lớn (xem §1.2).

### 3.3 Vị thế E-247
- E-247 VẪN ĐÓNG ((d)-233). Ghim quan sát được: #176 (228), #177 (229), #178 (230), #180 (231 — 4 mẫu CEIL) — **#179, #181, #182, #183, #184 (tới lúc đóng băng 234) là 5 boot không có ghim quan sát được** (với caveat khe mù: #184 khe 2.753 s đầu đời, #183 khe 568 s đầu đời + 3.509 s cuối đời, #182 khe 63 phút đầu đời, #181 khe ~13 giờ cuối đời).
- Suýt chạm cao nhất đợt: 86,54% trên #184 @03:41:28Z (thấp hơn 91,62% của #183 đợt 233 và 99,09% của #181 đợt 232). T9-235 theo dõi #184 có ghim tiếp không (nếu #184 còn sống sang 235).

## §4. Birefnet lần 83 — 0 lần chạy thành công — GIỮ

- Không chạy thủ công (chẩn đoán xong đợt 210). Autotrigger dry-run: trigger=watch consec=0 cả 65/65 mẫu live (xem §7.2); 0 WOULD-FIRE, 0 FIRE; không có file `birefnet-trigger.log` trong `autotrigger-live/round234-t9/` (xác minh lúc đóng băng — chỉ có `ram-sampler.log` + `ram-sampler-FROZEN.log`).
- **Tổng số lần chạy thành công GIỮ 0; lần thử 83.**

## §5. RAM — min 482.148 kB (#184); kỷ lục GIỮ

### 5.1 Theo từng boot (chỉ #184 trong đợt — KHÔNG trộn số #183)
- **Chính #184:** 65 mẫu, 03:41:28Z–04:45:30Z. Min **482.148 kB @03:49:28Z** (bal 4.612.488 = 71,58%, load1 4,57); max 2.872.044 kB @04:06:28Z (bal 3.650.224, load1 2,30); mean 1.633.439,1 kB. load1max 10,17. bal min 3.226.732 / max 5.576.376 kB. bal==0: 0; sag=0; floor=0; <300k: 0; <512k: 1.
- **Live #184:** 65 mẫu, 03:41:28Z–04:45:28Z. Min **505.576 kB @03:49:28Z** (bal 4.612.488, load1 4,57); max 2.855.024 kB @04:06:28Z; mean 1.653.333,5 kB. load1max 10,17. <300k: 0; <512k: 1.
- **Đọc thủ công prefreeze @04:46:10Z (#184): avail 1.063.244 kB** (bal 5.483.556 = 85,09%, load1 0,34). Đây là đọc tay duy nhất sau mẫu sampler cuối 04:45:30Z.
- **Kỷ lục 196.692 kB GIỮ** (min thấp nhất đợt 482.148 kB, cao hơn kỷ lục >285k).
- Khe hở lớn nhất giữa các mẫu: **61 s ×2** (chính, trôi đồng hồ như các đợt trước — 04:07:28Z→04:08:29Z và 04:27:29Z→04:28:30Z); không mất mẫu nào (65 + 65, 0 khe reboot — không reboot giữa đợt).
- RAM<512k — chính **1 mẫu**: #184 03:49:28Z n=1.
- RAM<512k — live **1 mẫu**: #184 03:49:28Z n=1.
- **Caveat mẫu đầu #184 (03:41:28Z, avail 755.696/764.232 kB):** mẫu đầu ngay sau khi daemon khởi động (W1 vừa đóng, các luồng đợt 234 đang chạy nặng — load1 4,57 lúc 03:49:28Z); avail min 482.148 kB trùng lúc tải cao (P3 smoke/long + T4/T7 ghi). T9 ghi min #184 theo số quan sát được (không tự loại), parent/T10 lưu ý khi dùng.

## §6. ENOSPC #183 FINAL + #184 thô + headroom + trần inotify

### 6.1 ENOSPC #183 — FINAL = UNDETERMINED (đề xuất, fail-closed)
- **93/89/87 @01:57:28Z (prefreeze, T9-233 §6.3 — cuối quan sát được; ba grep LỆCH NHAU: generic 93 = inotify 89 + 4 dòng lạ systemd/logind/dbus @01:17:37–01:18:05Z; inotify 89 = failed 87 + 2).** T2-234 §2 xác nhận lại con số này, không đo thêm ("FINAL #183 ENOSPC thuộc T9-234/T2-234" theo (m)-233).
- Đuôi mù 01:57:28Z 05/12 → 02:55:35Z (lúc chết) ≈ **3.487 s (~58,1 phút)** không quan sát được, journal mất theo reboot; cùng logic fail-closed như FINAL #178/#179/#180/#181/#182. Chuỗi đề xuất: **86 → 87**; tập 31 → 32; liên tiếp 21 → 22 (#162–#183). **Parent quyết** (T9 chỉ đề xuất).
- Ngoại suy (CHỈ GHI NHẬN, không dùng làm verdict): tốc độ #183 ~1,52/phút (13 → 93 trong ~52,5 phút 01:04:57Z→01:57:28Z) → ~93 + 58,1×1,52 ≈ **181 lúc chết** (generic grep). Ngoại suy không phải quan sát — FINAL vẫn UNDETERMINED.
- Đọc tay T9-233 @01:57:28Z là mốc cuối; không có lần đọc ENOSPC nào khác trên #183 sau đó (T9-233 đóng băng log 01:58:51Z; T10-233 đóng sổ trên #184 sau reboot).

### 6.2 ENOSPC #184 (thô — FINAL thuộc T2-235)
- **36/36/36 @03:41:28Z (driver open-234) → 66/66/66 @04:15:10Z (mid-234) → 92/92/92 @04:45:11Z (close-234) → 93/93/93 @04:46:10Z (đọc tay prefreeze).** Ba grep KHỚP nhau cả 4 lần đo — không lệch như #183.
- Đối chiếu chéo: T01-234 đếm 24 dòng @03:27Z; T56-234 đếm 37 dòng @03:42:07Z (khớp chuỗi của T9: 36 @03:41:28Z → 37 @03:42:07Z, +1 trong 39 s). Tốc độ ~0,88/phút (36 → 92 trong ~63,7 phút) — chậm hơn #183 (~1,52/phút) và ngang 232 (~0,87/phút).
- Đầu dòng đầu tiên 02:57:24Z (theo T56-234 §3 — toàn home-assistant-ensure.service, lỗi inotify watch cgroup). FINAL #184 thuộc T2-235 (boot đang sống lúc T9 đóng cờ).

### 6.3 Headroom (probe-once.py, cap 30.000)
- open-234 03:41:28Z (#184): **headroom=0**, ceiling=63.737.
- mid-234 04:15:10Z (#184): **headroom=0**, ceiling=63.737.
- close-234 04:45:11Z (#184): **headroom=0**, ceiling=63.737.
- prefreeze 04:46:10Z (#184): chỉ đọc tay meminfo + journal (không chạy probe thêm — probe close vừa chạy 59 s trước).
- **Trần inotify 63.737 không đổi cả 3 lần đo.**

## §7. Yên #101 + live-check #53 + B2 #45

### 7.1 Yên #101 (T4-234 đã nộp cờ lúc T9 đóng — T10 tổng hợp)
- **Yên #101 0/1 KHÔNG ĐẠT** (T4-234 §1: attempt1 exit 2, 14/20 pass, wedged sau pass; attempt2 exit 3, 2/20 pass, wedged trong pass; attempt3 exit 3, 3/20 pass, wedged trong pass — cả 3 attempt đều wedged do fetch tickCost/blendTick/c2DrawLog timeout 30 s, trang WebKit không đáp; ngân sách 3 attempt/đợt dùng hết). **Chuỗi 0-valid 0 → 1 (đề xuất, parent quyết); P3' GIỮ 64; median n GIỮ 59, mean 48,0593.** Sổ đề xuất 178/181 distinct, occ 261/280 — **CHƯA THĂNG CẤP** (đề xuất). Labellag (b) att1 (partial): 2 occ ≥5f + lag5 1 event — cả hai chuỗi 0 GIỮ 0 (đã đứt từ 233).
- Cửa W1 đợt 234 (T4-234 §2/§7.2): W1a 03:28:29–03:31:11Z (162 s), W1b 03:31:34–03:35:35Z (241 s), W1c 03:35:37–03:39:52Z (255 s). F-234-T4-9: **1 ứng viên W1 — chính 2 file của T9** (xem §8.1). F-234-T4-10: T4 TỰ BÁO DECODE (5 file 03:44:42–03:44:54Z trong cửa smoke/long của P3 — xem §8.4).

### 7.2 Live-check #53 — KHÔNG ĐẠT
- Live avail max **2.855.024 kB = 45,38% GUARD** (6.291.456 kB) trên #184 @04:06:28Z. 0 mẫu ≥ GUARD trong 65 mẫu live (guard=0).
- trigger=watch consec=0 **cả 65/65 mẫu**; consec max 0; **0 FIRE**; 0 WOULD-FIRE.
- Tổng live: 5.049 + 65 = **5.114 mẫu**; tổng FIRE **GIỮ 2**.

### 7.3 B2 #45 — 157 spike (58 @03:xx + 99 @04:xx) — GIẢM theo giờ phủ
- Tổng 157 spike, 03:42:56Z–04:34:27Z; theo giờ: 03:xx 58, 04:xx 99; theo boot: **#184 157** (theo header boot=). **0 spike sau 04:34:27Z** tới lúc đóng băng (load1 sampler ≤ 3,39 trong khoảng đó, phần lớn < 3,0 — b2watch bị kill lúc đóng băng 04:46:07Z, không chết sớm).
- Top comm: chrome 101, WebKitWebProces 23, MainThread 13, hatch 11, ffmpeg 7, python3 2. load1 max (watcher) **10,17**.
- **Caveat phủ sóng:** b2watch đợt 234 chạy 03:41:28Z–04:45:30Z (khe đầu đời #184 2.753 s không watcher — W1 chặn launch, xem §8.1). Tổng phủ ~64,0 phút so với ~64,5 phút đợt 233 (220 spike) và ~150 phút đợt 232 (348 spike). **Chuẩn so sánh đúng là spike/giờ phủ: 234 ≈ 147/giờ vs 233 ≈ 205/giờ vs 232 ≈ 139/giờ vs 231 ≈ 98/giờ** — tốc độ spike/giờ GIẢM so với 233 nhưng vẫn trên 232/231; phủ ngắn + lệch do khe đầu đời + tải khởi động đợt mới (chrome/WebKitWebProces cao — P3/P4 chạy harness) — T9 ghi nhận, không kết luận "tải giảm".
- Ghi chú `hatch 11` + `python3 2`: đĩa cho thấy các luồng khác đợt 234 chạy nhiều lệnh find/grep (T2 evidence-check, T01 survey, T7/T4 quét) — artefact đo của tải quét, không phải tải ứng dụng; T9 chỉ ghi nhận.
- Đối chiếu cửa DECODE (b2watch): D1 (03:44:18–03:52:23Z) — 45 spike trong cửa (chrome 43, hatch 2; xem §8.4 — append log đo đứng, miễn theo (p)-204..208); D2 (03:59:40–04:03:35Z) — 0 spike. W1a/b/c — 0 spike (b2watch chưa chạy).

## §8. Kỷ luật W1/DECODE — T9: 1 ứng viên vi phạm TỰ BÁO (F-234-T9-1, W1)

### 8.1 F-234-T9-1 — TỰ BÁO (ứng viên vi phạm W1 — đề xuất VI PHẠM, parent phán)
- **Sự kiện:** 2 file của T9 ghi TRONG cửa W1a của T4-234 (03:28:29–03:31:11Z):
  1. `round234-t9/t9-234-pin183.py`, mtime **03:28:54.787Z** (sửa dòng sustained-rate — xem §0.1);
  2. `round234-t9/t9-234-pin183.out`, mtime **03:28:55.054Z** (chạy lại script sau khi sửa).
  Cả hai mtime đều ~25 s SAU khi 3 marker W1-ACTIVE được tạo (03:28:29.704–.708Z — T4 attempt1). T4-234 liệt kê đúng 2 file này là ứng viên W1 duy nhất trong F-234-T4-9 (quét 363.110 file trong + 363.120 file ngoài, khớp nhau).
- **Nguyên nhân — lỗi quy trình của T9, nhận trách nhiệm đầy đủ:** T9 ĐÃ kiểm gate lúc 03:28:54Z và THẤY 3 marker W1 HIỆN (in ra "BLOCKED" cả 3 đường) — nhưng lệnh kiểm và lệnh ghi nằm trong cùng một câu `exec` nối bằng `;` (không có cơ chế dừng khi marker hiện), nên `sed` + `python3` vẫn chạy và ghi 2 file. Đúng mẫu lỗi (b) của F-234-T4-10 (kiểm gate đã thấy marker mà lệnh vẫn chạy — T4 tự báo cùng đợt). Khác F-233-T4-10/F-233-T8-1 ở chỗ: đây KHÔNG phải check-then-write race (kiểm xong marker mới xuất hiện) — **kiểm đã thấy BLOCKED rồi vẫn ghi**.
- **Đề xuất parent phán VI PHẠM** (chuỗi W1 0 → 1 nếu tính — chuỗi tính lại từ 1 theo tiền lệ đợt 179: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1; W1 đang 0 sau 2 vi phạm đợt 233). Cùng mẫu F-233-T7-1 / F-233-T2-3 (parent phán VI PHẠM ở (i)-233: file LIMITS/script ghi trong W1a). Nội dung 2 file đều đúng (số pin #183 đã được T5-234 đối chiếu 14/14 MATCH); chỉ thời điểm ghi vi phạm.
- **Bài học (ghi để đời sau không lặp — cùng bài học F-234-T4-10 (b)):** (1) KHÔNG BAO GIỜ nối kiểm gate + ghi bằng `;` — kiểm gate phải GẮN với abort (`&&`/`|| exit 1`) trong CÙNG lệnh; (2) từ sau F-234-T9-1, mọi lần ghi của T9 đều kiểm gate bằng vòng lặp có `exit 1` khi BLOCKED (đã áp dụng cho launch daemon 03:41:28Z, đóng băng 04:46:07Z, chạy analyzer 04:46:33Z, kiểm ổn định + ghi LIMITS này — xem §8.3/§10.4); (3) khi phát hiện marker HIỆN giữa chừng, DỪNG MỌI LẦN GHI và chờ (T9 đã chờ 03:28:54Z → 03:41:05Z mới launch daemon — 12 phút chờ W1a/b/c gỡ).
- **Ghi rõ ranh giới:** 2 file ghi TRƯỚC đó (tạo `t9-234-pin183.py` + chạy lần 1 ra `.out` lúc 03:28:21Z) là SẠCH — W1 mở 03:28:29Z, tức 8 s SAU. Setup ban đầu (mkdir + copy script 03:26–03:27Z) cũng SẠCH (gate kiểm 03:26Z: 5/5 marker vắng). Chỉ 2 lần ghi 03:28:54–55Z là ứng viên.

### 8.2 Daemon T9 (một kiếp duy nhất trên #184 — KHÔNG khởi động lại trong cửa DECODE)
- **4 daemon chạy 03:41:28Z** (gate sạch 03:41:28Z, kiểm 4 đường + abort nếu chặn): sampler chính pid 151653, live autotrigger pid 151654 (dry-run), b2watch pid 151655, driver pid 151656 (open-234 03:41:28Z; mid-234 04:15:10Z; close-234 04:45:11Z; driver done 04:45:11Z). **Chết/kill lúc đóng băng 04:46:07Z** (T9 kill chủ động sau kiểm gate sạch — không chết theo reboot vì KHÔNG reboot giữa đợt).
- **KHÔNG có lần khởi động lại daemon nào trong cửa DECODE đợt này** (khác 233 — daemon 233 phải khởi động lại 00:58:03Z trong D1 sau reboot). Driver2 không cần (không reboot).
- Script tái dùng từ round233-t9, md5 đã xác minh lúc setup: sampler.sh `3d6306ab…`, b2watch.sh `16516935…`, probe-once.py `9972fe02…`, sampler-autotrigger.py `ae337f5c…`; driver `t9-234-driver.sh` (open-234/mid-234 04:15Z/close-234 04:45Z + reboot watch; W1 path round234-t4).
- Khe lấy mẫu đầu đời #184: 2.753 s (02:55:35Z → 03:41:28Z) — do W1 chặn launch + T9 bắt đầu setup 03:26Z. Không mất mẫu nào khác (65 + 65, khe lớn nhất 61 s ×2 do trôi đồng hồ).
- **Cửa chặn 0 lần ghi setup trong đợt này (trừ F-234-T9-1).** Các probe đều chạy đúng luật cổng (open/mid/close đúng giờ, **0 DEFERRED** — driver tự cổng, xem driver.out).

### 8.3 Các lần ghi của T9 (kiểm gate trước mỗi lần — sau F-234-T9-1 đều gắn abort)
- Setup 03:26–03:27Z (mkdir + copy script + mv analyzer): gate sạch 03:26Z (kiểm 5 đường).
- Ghi pin183 script + out lần 1, 03:28:21Z: gate sạch 03:28:21Z (kiểm 4 đường) — SẠCH.
- Sửa pin183 script + chạy lại out, 03:28:54–55Z: **TRONG W1a — F-234-T9-1 (§8.1).**
- Chờ W1a/b/c gỡ: 03:28:54Z → 03:41:05Z (kiểm lại 03:32:29Z, 03:35:26Z, 03:38:05Z — W1 VẪN HIỆN; kiểm 03:41:05Z — VẮNG).
- Launch 4 daemon + driver 03:41:28Z: gate sạch 03:41:28Z (kiểm 4 đường, gắn abort).
- Đóng băng log (kill daemon + cp → FROZEN) 04:46:07Z: gate sạch 04:46:07Z (kiểm 6 đường, gắn abort).
- Ghi windows + chạy 3 analyzer 04:46:33Z: gate sạch 04:46:33Z (kiểm 6 đường, gắn abort).
- Ghi LIMITS này + .done + paths: gate sạch trước mỗi đợt ghi (xem §10.4); **kiểm lại marker ngay trước khi ghi .done/paths** theo caveat (i)-230.
- Daemon append (ram-sampler.log ×2, b2-spikes.log): lớp đo đứng (standing measurement class) — được miễn theo tiền lệ (p)-204..208; b2-spikes.log dừng append sau spike cuối 04:34:27Z (load1 < 3,0 sau đó, không phải daemon chết — daemon bị kill lúc đóng băng 04:46:07Z).
- **KHÔNG ghi setup gì trong lúc DECODE/W1 mở, trừ F-234-T9-1.**

### 8.4 Cửa DECODE đợt 234 — 2 cửa (theo T4-234 §7.1/§7.3 + T7-234 §9; P3-234 §8 CHƯA CÓ lúc T9 đóng)
- **D1: 03:44:18Z – ~03:52:23Z (~8 phút)** (P3 smoke 03:44:18–03:47:16Z + long 03:47:16–~03:52:23Z; T7-234 §9 khớp: mở ~03:44:17–19Z, đóng ~03:52:23Z; giữa smoke và long có thể có khe < 1 s lúc 03:47:16Z — không quan sát được ở độ hạt poll 10 s, T4 ghi nhận cửa là liên tục theo quan sát). Sampler trong D1: n=8 mỗi sampler; **0 mẫu == CEIL**. B2 trong D1: 45 spike (chrome 43, hatch 2) — append log đo đứng, miễn.
- **D2: 03:59:40Z – ~04:03:35Z (~4 phút)** (P3 pass-a; mtime marker theo T7-234 §9: mở 03:59:40.664Z, đóng ~04:03:35Z; T4-234 ước mở ~04:01Z — lấy mtime marker làm chuẩn gate). Sampler trong D2: n=4 mỗi sampler; **0 mẫu == CEIL**. B2 trong D2: 0 spike.
- **Ghi nhận về mid probe (T9 trình parent/T10 phán — KHÔNG tự báo vi phạm):** probe mid-234 chạy **04:15:10Z**, 4 s SAU khi cửa DECODE-b của P3 đóng theo quan sát của T8-234 (04:10:52–04:15:06Z). Driver kiểm gate ngay trước khi ghi và thấy marker VẮNG (không có dòng DEFERRED nào trong driver.out) — kiểm gate của chính driver là căn cứ cho lần ghi của nó. T9 ghi rõ mốc 4 s này (nằm TRONG độ bất định đồng hồ tường ±33 s, xem §8.6) để parent/T10 đối chiếu; T9 KHÔNG tự báo là vi phạm vì gate-check của driver đã sạch tại thời điểm ghi.
- **Khoảng trống hồ sơ (T9 ghi nhận, parent/T10 lưu ý):** P3-234 CHƯA NỘP LIMITS lúc T9 đóng cờ (~04:48Z) nên cửa DECODE đợt này KHÔNG có bảng giờ chính thức từ chủ sở hữu marker. T9 dùng cửa của T4-234 (quan sát độc lập + log P3) + T7-234 (mtime marker trực tiếp) + T8-234 (DECODE-b 04:10:52–04:15:06Z). **LƯU Ý: T9-233 §8.4 về P3 placeholder đã lỗi thời** (P3-233 đã điền §8 lúc 02:10Z/02:22Z, 7 cửa — parent (p)-233 đính chính); T9-234 KHÔNG lặp lại nhận xét đó về P3-233 — chỉ ghi về LIMITS đã đọc bản cuối, ghi rõ thời điểm đọc (xem §9).
- **Chuỗi DECODE: 22** (sau (h)-233) — CHỜ PHÁN các ứng viên đợt 234 (xem §8.5).

### 8.5 Cửa W1 đợt 234 — 3 cửa (T4-234, attempt 1/2/3)
- W1a 03:28:29–03:31:11Z (162 s), W1b 03:31:34–03:35:35Z (241 s), W1c 03:35:37–03:39:52Z (255 s) — T4-234 §2. Sampler trong mọi cửa W1: n=0 (daemon chưa chạy); B2 trong mọi cửa W1: n=0.
- **Chuỗi W1 0-vi-phạm: 0** (sau (i)-233 — đã đứt đợt 233) — vi phạm W1 đợt này (nếu parent phán có) tính lại từ 1 theo tiền lệ đợt 179; parent phán các ứng viên ở §8.6.

### 8.6 Ứng viên vi phạm đợt 234 (T9 chỉ ghi nhận + tự báo của mình, không phán thay parent)
- **F-234-T9-1:** T9 TỰ BÁO — 2 file pin183 ghi trong W1a (xem §8.1). Đề xuất VI PHẠM (chuỗi W1 0 → 1 nếu tính).
- **F-234-P2-1:** P2 TỰ BÁO — ghi setup trong W1 #1, đã xóa + tạo lại sạch (P2-234 LIMITS header). Parent phán (W1 0 → 0/1/2 nếu tính cả F-234-T9-1).
- **F-234-T4-10:** T4 TỰ BÁO — 5 file ghi 03:44:42–03:44:54Z trong cửa DECODE D1 của P3; đề xuất VI PHẠM (DECODE 22 → 23 nếu tính). Cùng họ F-233-T4-10 nhưng nặng hơn: kiểm gate đã thấy marker mà lệnh vẫn chạy.
- **F-234-T7-1 + F-234-T7-2:** T7 TỰ BÁO — `appendix234.py` ghi ~03:46Z trong DECODE D1 + chính LIMITS T7-234 mtime 04:01:07Z trong DECODE D2; cả hai đều check-then-write race (công cụ ghi trễ ~2 phút sau lệnh ghi). Parent phán (DECODE 22 → 22/23/24 nếu tính cả hai).
- **F-234-T8-1 + F-234-T8-2:** T8 TỰ BÁO — harness webkit 85m4 + 86n2-hb128 ghi log/summary/RAM-sampler trong cửa DECODE-b của P3 (04:10:52–04:15:06Z). Parent phán.
- **F-234-P2-2:** P2 TỰ BÁO — DECODE D1 mở giữa lúc chạy pan-b, chạy lại sạch (mẫu §7.1(2) — đề xuất KHÔNG vi phạm theo tiền lệ F-231-P2-1/F-232-P2-1/F-233-P2-1).
- **F-234-P2-3 + F-234-P2-4:** P2 TỰ BÁO — 3 lần ghi chunk LIMITS trong cửa DECODE, đã cắt + ghi lại sạch. Parent phán.
- **Mid probe của T9 04:15:10Z** (4 s sau khi DECODE-b đóng theo T8): xem §8.4 — T9 trình, KHÔNG tự báo.
- **T9-234:** ngoài F-234-T9-1, 0 ứng viên tự báo khác. Daemon append trong D1/D2 thuộc lớp đo đứng được miễn (như đợt 233: sampler chạy xuyên D1–D2 + W1a/b/c, 0 vi phạm — parent (h)-233 đã phán b2-spikes.log trong cửa DECODE KHÔNG vi phạm).

## §9. Các luồng khác đợt 234 (đọc từ LIMITS của họ lúc ~04:47–04:48Z; T9 chỉ tóm tắt + đối chiếu)

- **P1-234: E23 ĐẠT** (ducking × attack/release — trục cuối cùng của họ ducking; attack 20 (C1) tái hiện 2,93/2,94 dB như E16–E22). Họ ducking nay hoàn chỉnh 4 trục thực đo (pan + ngưỡng + ratio + attack/release).
- **P2-234: ĐẠT.** Tone 0/56 SẠCH — chuỗi 0/56 **4 → 5**. Vid 0/28 SẠCH, max 0,041670 dB (HẸP HƠN đợt 233: 0,075318 dB — biên tốt nhất từ trước tới nay theo P2). Tự báo F-234-P2-1 (W1), F-234-P2-2 (DECODE, chạy lại sạch), F-234-P2-3/F-234-P2-4 (chunk LIMITS trong DECODE, đã cắt + ghi lại sạch).
- **P3-234: CHƯA NỘP CỜ lúc T9 đóng** (~04:48Z) — T10 tổng hợp (J live/J15/N11b/drift/sampler/playFalse). P4-234 cho biết P3 `final234-out.txt` dùng baseline n=35 + pool 728 ĐÚNG (F-233-P4-9 ĐÃ ĐƯỢC SỬA); N11b n=37 (xem P4 dưới). T9 KHÔNG có số P3-234 để ghi — mọi con số P3 trong LIMITS này đều là của P4 đối chiếu lại.
- **P4-234: CHẤP NHẬN CÓ ĐIỀU KIỆN.** Harness 55/56 ×3, chỉ N2a CHƯA ĐẠT lần 38 (bit-identical 206–233). N11b bản ghi đứng **n=37, median 2,588 s KHÔNG ĐỔI (chuỗi đổi 6 ĐỨT), ĐẠT 33/37** (2 điểm mới: b 7,007 s KHÔNG ĐẠT + c 2,211 s ĐẠT); ghi long riêng n=39/median 2,526 KHÔNG ĐỔI/35/39. **playFalse 0 hit mọi pass/pha — KHÔNG TÁI DIỄN lần thứ 4** (chuỗi 3 đợt liên tiếp 231–233 có hit tại ph 270,5x ĐỨT; tổng giữ 7 hit/3 đợt). Sampler v2 TẮT (early-rate pha1 0/15; chuỗi TẮT 2 đợt liên tiếp). Flush ≥6 s pha1 1/33, mọi pha 1/49 (chỉ b first 6,028 ms). PFR 0/176. RMS=0 (A) 0 — đợt sạch thứ 2 liên tiếp sau khi mở lại ở 232; nợ (1)-224 VẪN MỞ. J live pha1 28/28; preload live = J15 XÁC NHẬN LẦN THỨ 5. r2p pool 728: D 2/728, J15 322/5, J12 398/16, >2× 48 (+1 mới a #4 2,62×). Gate wrapper gặp cửa THẬT lần 3 (F-234-P4-13): tsc attempt1 ABORT trong DECODE D1 + 7 BLOCKED precheck, 0 file tạo trong cửa. **KHÔNG REBOOT GIỮA ĐỢT** — đợt đầu tiên kể từ 229.
- **T01-234: HOÀN THÀNH** — GAP §162 append 03:44:12Z (1.629.562 B / `e98f8beb` → 1.642.604 B / `f4df7479`, 2.985 → 2.998 dòng, §162 tại dòng 2987); boot #184 survey **12/12 nguồn khớp** (03:27Z); đề xuất marker **122 → 123** (cách đọc A — mỗi boot mới được khảo sát +1; #184 là boot mới, khảo sát ở 234). ENOSPC journal: #184: 24 dòng @03:27Z.
- **T2-234: (m) FINAL #181 + (m) FINAL #183 — ĐỀ XUẤT (parent quyết).** (m) FINAL #183 = UNDETERMINED (fail-closed, đề xuất — neighbor-envelope −3,119/−3,041/−3,010). ENOSPC FINAL #181 + #182 = UNDETERMINED (parent (d)/(n)-233, CHÍNH THỨC). T2-234 §2 đối chiếu pin #183: live-233 n=60, max 91,62%, gap 880.604 kB, đuôi mù 3.509 s — KHỚP T9-234 §1. (m) #182 RỖNG (T7-234 kiểm lại, vẫn rỗng). Blind #75 / EPERM #151 / hole #31 / evidence-check — xem T2-234.
- **T5-234: Replay #183 = REPAIR (KHÔNG HOÀN CHỈNH), 120/172 — HẠNG MỤC MỚI, đủ dữ kiện để parent chốt CHÍNH THỨC** (hệ thống 0 cài + đình trệ 31m42s + repair bù 120/172, poll1 repair-som-quyet-h; chuỗi repair toàn cục 11 → 12 ĐỀ XUẤT). **Pin #182 đối chiếu: 20/20 MATCH với T9-233 §2** (KHÔNG GHIM FINAL — parent đã quyết CHÍNH THỨC). **Pin #183 đối chiếu: 14/14 MATCH với T9-234** (KHÔNG XÁC ĐỊNH ĐƯỢC, đề xuất). Fold: kiểm lần thứ 22, **FOLD GIỮ #17** (ts ledger đổi 1796364222 → 1796433683 do repair #183, tập added KHÔNG đổi). libevent-2.1-7 vẫn KHÔNG candidate (lần thứ 24).
- **T7-234: CA #65 KHÔNG TÍNH (đề xuất — run c2d2b185 SUCCEEDED, cf-cuối 8 s; verdict NHẠY).** **OUTAGE MỚI — KHÔNG** (cửa sổ đợt 233, gap max 1.799,996 s). **(m) #182 RỖNG (kiểm lại); (m) #183 thô 50,191/50,269/50,300 ms; (m) #184 thô 43,015/43,101/43,147 ms (MỚI — cho T2-235, NHANH HƠN #183 7,176 ms).** DR VẪN TẮT (enabled=false). Tự báo F-234-T7-1 + F-234-T7-2 (DECODE — xem §8.6). W1: 0 vi phạm (tự báo).
- **T56-234: CHẤP NHẬN CÓ ĐIỀU KIỆN (DR chưa hồi sinh — bị chặn).** Watcher-234 chạy (pid 148234, START 03:40:40Z, boot #184); **POSTBOOT #184 PASS poll0, mode replay-day-du** (cờ 315 B / `e005b257`); replay #184 CHẠY THẬT (sơ bộ — chính thức thuộc T5-235); REDO: F-226-T8-9 ĐÃ ĐÓNG WONTFIX — không live test, không cài lại unit (unit còn, md5 `63c77cea`, runtime chết — đúng nguyên nhân gốc). Prune 105: xóa 2 file, queue 59 → 57, tồn đọng 30 → 28. STALE GIỮ 15. ENOSPC #184 thô 37 dòng @03:42:07Z. Khoảng không-watcher 233→234 = 45m05s.
- **T8-234: HARNESS 6/6 CHẠY + O8 CHẠY 21/21 ×3** (đợt thứ 2 liên tiếp harness đủ 6/6; ALL DONE 04:25:14Z, ec 0/0/0; live_diags=0, 0 WATCHDOG-137, 0 diag-stall). **Kẹt live: KHÔNG CÓ SỰ KIỆN MỚI** (không pha nào kẹt, không trigger B1/B2). Tự báo F-234-T8-1 + F-234-T8-2 (DECODE-b 04:10:52–04:15:06Z — xem §8.6). FULL PASS đợt 234: KHÔNG (yên #101 0/1 KHÔNG ĐẠT).
- **T4-234: Yên #101 0/1 KHÔNG ĐẠT** (xem §7.1). F-234-T4-9 (W1 — 2 file T9) + F-234-T4-10 (T4 tự báo DECODE, 5 file). Sổ đề xuất 178/181, occ 261/280, CHƯA THĂNG CẤP.

## §10. Nợ + giao phẩm + kiểm ổn định

### 10.1 Nợ sang đợt 235 (và parent/T10)
- **T9-235:** E-247 watch trên #184 (max 86,54% @03:41:28Z — theo dõi có ghim tiếp không; khe mù đầu đời 2.753 s) + pin-cuối #184 khi #184 chết + live-check #54 + B2 #46 + birefnet lần 84 + ENOSPC #184 FINAL (prefreeze 93/93/93 @04:46:10Z làm mốc — ba grep KHỚP nhau, xem §6.2).
- **T5-235:** replay #184 CHÍNH THỨC (T56-234: chạy thật, sơ bộ) + pin-cuối #183 đối chiếu (T9-234: KHÔNG XÁC ĐỊNH ĐƯỢC FINAL, đề xuất — T5-234 đã đối chiếu 14/14 MATCH) + fold.
- **T2-235:** (m) FINAL #184 (thô 43,015/43,101/43,147 ms từ T7-234) + ENOSPC #183 FINAL (đề xuất UNDETERMINED → chuỗi 86 → 87, xem §6.1 — T2 đối chiếu nếu parent giao) + (m) #56 attempt 76 + blind #76 / EPERM #152 / hole #32 / evidence-check.
- **T56-235:** POSTBOOT #184 đã PASS (T56-234); watcher-235 + prune 106 + DR hồi sinh (bị chặn đợt 234 — xem T56-234 §5).
- **T7-235:** verdict run 266 + CA #66? + OUTAGE theo dõi + (m) #183 thô + DR theo dõi.
- **T4-235:** yên #102 + sổ đề xuất (178/181, occ 261/280, chưa thăng cấp) + 3 attempt wedged liên tiếp (WebKit page wedged — điều tra nguyên nhân).
- **P1-235/P2-235/P3-235/P4-235/T8-235:** xem (s)-234 trong aggregate-234 (khi parent viết) — nợ đứng: N11b (n=37, median 2,588 s KHÔNG ĐỔI), N2a lần 39, playFalse @270,53 (đã đứt chuỗi 3 đợt — theo dõi có tái diễn không), RMS=0 (A) theo dõi, kẹt live (không sự kiện mới).
- **Parent/T10 phán:** pin-cuối #183 KHÔNG XÁC ĐỊNH ĐƯỢC FINAL (đề xuất — §1; T5-234 đối chiếu 14/14 MATCH); FINAL #183 ENOSPC UNDETERMINED + chuỗi 86 → 87 (§6.1); E-247 (0 CEIL đợt 234 — VẪN ĐÓNG); F-234-T9-1 (T9 tự báo W1 — đề xuất VI PHẠM, §8.1); F-234-P2-1 (W1); F-234-T4-10 + F-234-T7-1 + F-234-T7-2 + F-234-T8-1 + F-234-T8-2 + F-234-P2-2 + F-234-P2-3 + F-234-P2-4 (DECODE); mid probe T9 04:15:10Z (4 s sau DECODE-b đóng theo T8 — §8.4); marker 122 → 123 (T01-234 đề xuất, cách đọc A); replay #183 = REPAIR 120/172 (T5-234 đề xuất CHÍNH THỨC); chuỗi repair 11 → 12; (m) FINAL #181 + #183 (T2-234 đề xuất); CA #65 KHÔNG TÍNH (T7-234 đề xuất, verdict NHẠY); yên #101 0/1 KHÔNG ĐẠT + chuỗi 0-valid 0 → 1 + sổ 178/181 CHƯA THĂNG CẤP.

### 10.2 Log đóng băng (round234-t9)
- `ram-sampler-FROZEN.log`: 65 dòng, md5 `c079b4ec30522d520ce21b9d5a970f9c` (65 #184 03:41:28Z–04:45:30Z).
- `autotrigger-live/round234-t9/ram-sampler-FROZEN.log`: 65 dòng, md5 `605386441f1894e0b56e81acf714b5e5` (65 #184 03:41:28Z–04:45:28Z).
- `b2-spikes-FROZEN.log`: 157 spike, md5 `25346e582e53184dc15653b2f3b595d9` (58 @03:xx + 99 @04:xx).
- `headroom-log-FROZEN.txt`: md5 `def7d622cea2c619f5621cf65516bd91` (3 probe: open/mid/close #184, headroom=0 cả 3).
- Phân tích: `t9-234-analyze.out`, `t9-234-live-analyze.out`, `t9-234-b2-analyze.out` (cửa sổ từ `t9-234-windows.py` — W1a/b/c + D1/D2 theo T4-234/T7-234; P3-234 chưa nộp lúc T9 đóng nên cửa lấy từ T4/T7, xem §8.4).
- Pin: `t9-234-pin183.out` (FINAL, đề xuất — từ log đóng băng T9-233).
- Boot: #184 suốt đợt (btime 1796439335 = 02:55:35Z, boot_id `e0c65b44-…`); #183 chết 02:55:35Z (sống 7.620 s). POSTBOOT #184 PASS poll0 (T56-234); POSTBOOT #183 PASS poll1 (T56-233).

### 10.3 Giao phẩm
- `docs/PHASE9_ROUND234_T9_LIMITS.md` (file này) + file `.done` 0 B cùng tên + file paths NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round234-t9.txt` (2 entry).
- Stage theo quy tắc parent (k)-229: md5sum chạy TRÊN ĐƯỜNG repo-1 sau khi copy + ghi mtime bản repo-1 vào LIMITS (xem §10.4).

### 10.4 Kiểm ổn định sau ghi
- **Ổn định trước khi ghi (kiểm 04:47:49Z, gate sạch 04:47:49Z):** aggregate-233 **66.301 B / md5 `8eb3ae5a…`** và GAP **1.642.604 B / md5 `f4df7479…` / 2.998 dòng** (§162 đã append lúc 03:44:12Z — thay đổi hợp pháp) — aggregate-233 KHÔNG ĐỔI kể từ khi parent viết §14.2 lúc 03:23Z. Không có lần lật nào trong đợt 234 (tính tới lúc kiểm này).
- **Stage:** LIMITS đã stage lúc ghi — md5 trên đường repo-1 **(ghi trong báo cáo cuối cho parent)** (mtime lúc ghi — TRƯỚC khi điền §10.4 này). `.done` 0 B ghi cùng lúc; paths `phase9-round234-t9.txt` ghi cùng lúc (2 entry, NUL-delimited, có NUL cuối — khớp định dạng đợt 233).
- **Lưu ý md5:** việc điền chính §10.4 này thay đổi md5/mtime của LIMITS so với giá trị đã stage ở trên — md5 CUỐI CÙNG xem báo cáo parent (handoff T9-234). Đây là mẫu đợt 233 (ghi md5 lúc stage, rồi ghi md5 cuối sau lần sửa cuối).
- **Marker trong lúc ghi LIMITS:** kiểm 6 đường vắng lúc kiểm trước khi ghi (xem báo cáo cuối) và kiểm lại sau khi ghi — không cửa nào mở trong lúc T9 ghi LIMITS/.done/paths.
