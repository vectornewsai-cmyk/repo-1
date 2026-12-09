# PHASE9_ROUND236_T9_LIMITS.md — T9-236 (E-247/pin/RAM/ENOSPC/B2/live-check/birefnet)

- Đợt: 236 (đợt thứ 46 theo hướng mới; Editing Core — Audio Mixer)
- Luồng: T9 (E-247/pin/RAM/ENOSPC/B2/live-check/birefnet)
- Mốc đợt 235 (parent §14.2-235, aggregate 79.738 B / `69282eb7`, 19 bullet (a)–(s), viết 08:57:12Z): E-247 VẪN ĐÓNG (từ (d)-234); pin-cuối #184 = KHÔNG GHIM (FINAL); (m) FINAL #184 = 1; ENOSPC #184 FINAL UNDETERMINED; Replay #184 FULL 172/172; yên #102 1/1 ĐẠT; P3' 65; RAM min 381.048 kB (live #185); live-check #54 KHÔNG ĐẠT; birefnet lần 84: 0; B2 #46 204 spikes; ENOSPC #185 thô 15→48; DECODE chuỗi 37; W1 chuỗi 0; marker 124. Boot #186 sống (btime 1796455733 = 07:28:53Z, boot_id `ab53b4ba-…`).
- Thời gian T9 làm việc: 08:59Z–11:01Z 05/12/2026. Hạn cứng 11:35:51Z. Nộp cờ ~11:01Z.
- LƯU Ý NỀN: aggregate-234/235 + GAP đã bị viết lại trong đợt (xem §10.5) nhưng ở lần kiểm cuối (10:57:45Z) agg-234 = 61.380 B / `3ecd4bd9`, agg-235 = 79.738 B / `69282eb7`, GAP = 1.664.426 B / `c191d6fc` — đúng các bản của parent/T01-236, KHÔNG ĐỔI. T9 không sửa bất cứ file nào ngoài scratch của mình và LIMITS này.

## §0. Verdict (T9-236)

- **E-247: PINNED trên #187 — 23 mẫu CEIL liên tiếp ở CẢ HAI sampler (main 10:23:19–10:45:20Z, live 10:23:18–10:45:18Z). Đây là lần GHIM thứ 5 quan sát được (#176/#177/#178/#180 + #187).** E-247 đã ĐÓNG từ (d)-234 — việc có MỞ lại hay không là QUYẾT ĐỊNH CỦA PARENT; T9 chỉ báo cáo số đo. Chi tiết §3.
- **Pin-cuối #185 = KHÔNG GHIM (đề xuất; parent quyết FINAL).** T5-236 đếm độc lập — 20/20 KHỚP với T9 (`t9-236-pin185.out`). Chi tiết §1.
- **Pin-cuối #186 = KHÔNG GHIM (đề xuất; parent quyết FINAL).** Biên an toàn lớn: cần 517 s leo với tốc độ nhanh nhất đã thấy trong khi đuôi mù chỉ 20 s. Chi tiết §2.
- **Live-check #55: KHÔNG ĐẠT.** Live avail max 3.350.204 kB = 53,3% GUARD (#186); trên #187 chỉ 35,7% GUARD. 0/111 mẫu ≥ GUARD. Tổng live = 5.305; tổng FIRE giữ 2.
- **B2 #47: 203 spikes** (117 #186 + 86 #187); top chrome 124; load1 max (watcher) 6,03; 0 spike sau 09:58:02Z.
- **Birefnet lần thứ 85: 0** — trigger không bao giờ nổ (consec=0 suốt 111 mẫu live); không có `birefnet-trigger.log`.
- **RAM min đợt 236 = 229.268 kB** (main, #187 @10:27:19Z, đang ghìm CEIL, load1 0,18). Kỷ lục 196.692 kB VẪN GIỮ (229.268 > 196.692).
- **ENOSPC #185 FINAL = UNDETERMINED** (T2-236, fail-closed). #186 thô 50 (mở đợt); #187 thô 25 → 26 → 69, tốc độ ~0,86/phút.
- **Headroom: 0/0/0/0/0/0** — 6 probe, trần inotify 63.737.
- **Boot #186 sống 7.253 s** (1796462986−1796455733); reboot #186→#187 lúc 09:29:46Z — lần thứ 6 liên tiếp reboot giữa đợt KHÔNG lên kế hoạch.
- **T8-236 VẪN THIẾU cờ lúc nộp** (chỉ có thư mục script, không LIMITS/.done/paths). T9 không chờ.
- **F-236-T9-1: T9 TỰ BÁO 1 sự kiện DECODE** — 4 file nohup.out lúc 09:31:17Z do relaunch daemon sau reboot trong lúc marker stale còn hiện (xem §8). Parent phán vi phạm hay miễn trừ.

## §1. Pin-cuối #185 — KHÔNG GHIM (đề xuất)

- Nguồn: log đóng băng T9-235 (`ram-sampler-FROZEN.log` md5 `c7f4d2ee`, live `70cc47af` — đã xác minh khớp §10.2 T9-235 trước khi đếm). Script `t9-236-pin185.py` → `t9-236-pin185.out` (2.220 B).
- Main n=46 (06:43:43–07:28:45Z), live n=47 (06:43:43–07:28:51Z). 0 mẫu CEIL cả hai sampler. Max bal 6.214.736 = **96,44%** @06:43:43Z (T9-235 ghi 96,45% là làm tròn; T5-236 đếm độc lập cũng 96,44% — 20/20 KHỚP).
- Mẫu cuối: bal 4.795.216 = 74,42%; gap tới CEIL 1.648.608 kB. Đuôi mù (wall) 8 s (main) / 2 s (live). Tốc độ leo nhanh nhất +317.532 kB/phút (main) / +338.388 (live) → cần 311,5 s / 292,3 s để ghìm lại — gấp ~39× / ~146× đuôi mù. Burst: cần 206.076 kB/s = 22,4× burst tối đa #173 (main); 824.304 kB/s = 89,6× (live). Leo phút cuối +199.976 kB/phút → cần 494,6 s.
- **Verdict: KHÔNG GHIM** — chắc chắn (đuôi mù ~0, gap lớn, mọi tốc độ đều cần hàng trăm giây trong khi chỉ có vài giây).
- Caveat: đầu đời mù 5.109 s (05:18:34–06:43:43Z) không quan sát được; mẫu đầu đã ở 96,44% — KHÔNG loại trừ #185 từng ghìm trong đầu đời (câu hỏi E-247, không phải pin-cuối).
- Đồng hồ wall chạy NHANH ~33 s (mốc 233/234/235) — đuôi mù thật có thể ngắn hơn tới ~33 s; không đổi verdict (đuôi chỉ 8 s, gap 1,65 triệu kB).

## §2. Pin-cuối #186 — KHÔNG GHIM (đề xuất)

- Nguồn: log đóng băng T9-235 (#186: 33 mẫu chính + 33 mẫu live, 07:30:43–08:02:45Z) + log đóng băng T9-236 (#186: 29 + 29, 09:01:25–09:29:26Z) — gộp 62 mẫu/sampler, sắp xếp theo ts. Script `t9-236-pin186.py` → `t9-236-pin186.out`. Boot #186 chết 09:29:46Z (btime #187 1796462986).
- Main n=62 (07:30:43–09:29:26Z), live n=62 (07:30:44–09:29:25Z). 0 mẫu CEIL cả hai sampler. Max bal 5.433.756 = **84,33%** @07:32:43Z (load1 0,55). Min avail main 442.648 @07:56:45Z / live 455.560 @07:46:44Z (khớp T9-235 §5.1).
- Mẫu cuối: bal 3.489.736 = 54,16%, avail 1.536.628 (main) / 1.709.164 (live), load1 2,88 @09:29:26Z. Gap tới CEIL 2.954.088 kB. Đuôi mù (wall) 20 s (main) / 21 s (live).
- Tốc độ leo nhanh nhất (cặp ≤65 s) +342.856 kB/phút @09:23:26→09:24:26Z → cần 517,0 s để ghìm lại — gấp 25,9× đuôi mù. Burst: cần 147.704 kB/s = 16,1× burst tối đa #173 (main); 140.671 kB/s = 15,3× (live). Leo phút cuối +244.596 kB/phút → cần 724,6 s.
- bal ≥6M: 0 mẫu. avail <512k: 3 (main, đều trong cửa 235) / 1 (live). avail <300k: 0.
- **Verdict: KHÔNG GHIM** — chắc chắn (đuôi mù 20 s, gap ~2,95 triệu kB, cần ≥517 s ở mọi tốc độ đã thấy).
- Caveat: khe giữa hai cửa sổ 08:02:45–09:01:25Z = 3.520 s KHÔNG quan sát được (cặp leap qua khe này bị loại khỏi tốc độ leo); đầu đời mù 110 s (07:28:53–07:30:43Z), mẫu đầu đã ở 79,10%. Không mẫu nào trong khe mù có thể chứng minh ghìm — nhưng cũng không loại trừ tuyệt đối; parent quyết FINAL.

## §3. E-247 — PINNED trên #187 (lần ghìm thứ 5)

- Sampler chính: balloon chạm CEIL 6.443.824 từ 10:23:19Z, giữ **23 mẫu liên tiếp tới 10:45:20Z** (d41699ba), rồi nhả (mẫu cuối 10:51:20Z bal 5.642.432 = 87,6%). Live sampler: CEIL 10:23:18–10:45:18Z, **23 mẫu liên tiếp** — hai sampler đồng thuận tuyệt đối.
- Leo lên CEIL: 6.328.448 (10:21:19Z) → 6.400.116 (10:22:19Z) → CEIL 10:23:19Z. bal ≥6M: 36 mẫu (từ 10:06:19Z). Avail trong lúc ghìm 229–325 kB (main min 229.268 @10:27:19Z; live min 262.928 @10:30:18Z). Load1 trong lúc ghìm 0,07–0,18 — máy gần như rỗi, ghìm KHÔNG phải do tải.
- #187 là boot thứ 5 từng ghìm (#176/#177/#178/#180 + #187). E-247 ĐÓNG từ (d)-234; parent quyết có MỞ lại không.
- Trên #186: 0 mẫu CEIL (29 mẫu, bal max 5.105.740 = 79,2%).
- Tổng mẫu CEIL đợt 236: 23/111 (main) = 23/111 (live), đều trên #187.

## §4. Birefnet — lần thứ 85: 0

- Trigger không bao giờ nổ: avail không bao giờ ≥ GUARD 6.291.456 kB (max live 3.350.204); consec=0 suốt 111 mẫu live (`trigger=watch consec=0` ×111, grep `would-fire|FIRE` = 0). Không có file `birefnet-trigger.log` trong `autotrigger-live/round236-t9/`.
- Birefnet lần 85: **0** (kỳ vọng 0 — đúng).

## §5. RAM

- Sampler chính (n=111, 09:01:25–10:52:20Z): min **229.268** @10:27:19Z (#187, đang ghìm CEIL, load1 0,18, sf 573.628); max 3.331.960 @09:23:26Z (#186); mean 1.162.509; gateA (avail ≥1 MB) 47/111; CEIL 23; guard (≥GUARD) 0; load1 max 5,62; avail <512k 35 (đều #187); avail <300k 4; bal ≥6M 36; bal==0 0; sag 0; floor 0.
- Sampler live (n=111, 09:01:25–10:52:18Z): min **262.928** @10:30:18Z (#187, load1 0,07); max 3.350.204 @09:23:25Z (#186); mean 1.161.428; gateA 47/111; CEIL 23; guard 0; load1 max 5,62; <512k 38; <300k 3; bal ≥6M 36.
- Theo boot — #186 (ab53b4ba): main n=29 min 535.788 max 3.331.960 mean 2.204.782, gateA 27/29, CEIL 0, <512k 0, bal 2.974.448–5.105.740; live n=29 min 604.952 max 3.350.204 mean 2.210.495, gateA 27/29, CEIL 0, bal 2.905.556–5.105.740.
- Theo boot — #187 (d41699ba): main n=82 min 229.268 max 2.247.084 mean 793.900, gateA 20/82, CEIL 23, <512k 35, <300k 4, bal 4.049.660–6.443.824; live n=82 min 262.928 max 2.247.164 mean 790.417, gateA 20/82, CEIL 23, <512k 38, <300k 3, bal 4.049.660–6.443.824.
- **RAM min đợt 236 = 229.268 kB → kỷ lục 196.692 kB VẪN GIỮ.** (Đợt 235: 381.048 kB — đợt 236 thấp hơn rõ rệt, do ghìm CEIL trên #187.)
- Dải RAM<512k (main, #187): 09:39:18Z (1), 09:49:18Z (1), 10:09:19Z (1), 10:13:19–10:14:19Z (2), 10:20:19–10:46:20Z (27 — trùng dải ghìm CEIL), 10:48:20–10:49:20Z (2), 10:51:20Z (1). Tổng 35.
- Swapfree: #186 main 577.584 → 590.620; #187 main 1.040.612 → 558.192.
- Khe lớn nhất giữa các mẫu: 111 s (reboot #186→#187, 09:29:26→09:31:17Z); các khe còn lại ≤61 s (trôi đồng hồ).

## §6. ENOSPC + headroom

- **ENOSPC #185 FINAL = UNDETERMINED** (T2-236, fail-closed — xem (n)-235 giao T2-236; T9 chỉ ghi lại).
- **#186 thô: 50** @09:01:25Z (open-236 probe; T56-236 đếm 50 @09:01:15Z — khớp). Mẫu cuối quan sát 50. Đuôi mù 09:01:25Z→09:29:46Z = 1.701 s (chết boot, không quan sát được). FINAL → T2-237.
- **#187 thô: 25 @09:59:18Z → 26 @10:00:18Z → 69 @10:50:19Z** (ba grep đồng thuận ở close probe). Tốc độ ~0,86/phút (26→69 trong 50 phút; 25 trong 29,5 phút đầu đời = 0,85/phút — ổn định suốt đời #187). FINAL → T2-237.
- **Headroom: 0 tại cả 6 probe** (trần inotify 63.737): open #186 @09:01:25Z, open #187 @09:59:18Z, mid ×3 @10:00:18/38/58Z, close @10:50:19Z. Log `headroom-log-FROZEN.txt` 6 dòng, md5 `3536ef6d`.
- Driver `t9-236-driver.sh` đã thoát sau close probe ("driver done 10:50:19Z"). Lưu ý: vòng lặp `if HM="10:00"` chạy mid probe 3× (10:00:18/38/58Z) — trùng lặp vô hại, cùng kết quả.

## §7. Yên #103 + live-check #55 + B2 #47

- **Yên #103 (T4-236): 1/1 ĐẠT.** Att2 hợp lệ 20/20, LOP B 5/5, tickCost median 51,0 ms; att1 wedged exit 2 (PAGE-WEDGED sau pass 2, retry theo luật). P3' 65→66; median n 60→61; mean 48,0917→48,1393; chuỗi 0-valid GIỮ 0. Sổ đề xuất 187/190 distinct, occ 276/295 — CHƯA THĂNG CẤP (biến thể không chấp nhận 230-proposed: 181/184, occ 268/287).
- **Live-check #55: KHÔNG ĐẠT.** Live avail max toàn đợt 3.350.204 kB (#186 @09:23:25Z) = 53,3% GUARD; trên #187 max chỉ 2.247.164 @09:42:18Z = 35,7% GUARD. 0/111 mẫu ≥ GUARD. Tổng live = 5.194 + 111 = **5.305**; tổng FIRE giữ 2 (0 WOULD-FIRE đợt này).
- **B2 #47: 203 spikes** (log đóng băng 2.842 dòng, md5 `0ed1f83b`; spike đầu 09:01:25Z, cuối 09:58:02Z — KHÔNG spike nào sau 09:58:02Z dù b2watch vẫn chạy tới 10:52:20Z, tức tải <3,0 suốt 54 phút cuối). Theo boot (header `boot=`): #186 117, #187 86. Top comm (ps đã lọc lúc ghi): chrome 124, MainThread 26, hatch 17, find 11, ffmpeg 10, python3 9, bash 6; ps vẫn top = 0. Load1 max (watcher) 6,03. Phủ sóng ~109 phút (09:01:25–10:52:20Z trừ khe reboot 111 s) → ~112 spike/giờ (đợt 235: 158/giờ).
- B2 theo cửa: W1a 0, W1b 0, D1 4 (chrome, load1 max 3,6), D2 36 (chrome, load1 max 6,03 — tải long att1 của P3), D3 0, D4 86 (chrome 74, hatch 12, load1 max 5,33).

## §8. Kỷ luật W1/DECODE (T9 tự báo + ứng viên)

- Cửa đợt 236 (nguồn: P3-236 §13.1, T4-236 §7.2): W1a 09:16:39–09:18:37Z; W1b 09:18:39–09:22:21Z; D1 (smoke) 09:13:17–09:16:13Z; D2 (driver #186) 09:26:18–09:29:46Z; D3 (khe stale) 09:29:46–09:31:26Z (marker còn hiện, không có probe P3); D4 (driver #187) 09:31:26–09:59:02Z. Marker hiện liên tục 09:26:18–09:59:02Z. P3 KHÔNG mở DECODE trong 10 phút đầu (marker đầu 09:13:17Z, 14,6 phút sau spawn 08:58:40Z).
- **F-236-T9-1 (T9 TỰ BÁO, DECODE, 1 sự kiện, 4 file):** relaunch daemon sau reboot lúc 09:31:17Z tạo 4 file `*-nohup2.out` (sampler/autotrigger/b2watch/driver) trong lúc marker DECODE-MEASURING còn hiện (stale, 09:29:46–09:31:26Z). Bối cảnh: reboot #186→#187 lúc 09:29:46Z giết cả 4 daemon; relaunch là cần thiết để khôi phục đo đạc; bản thân các append của daemon là lớp đo đạc được miễn trừ theo tiền lệ đứng. Parent phán vi phạm hay miễn trừ — T9 không tự phán. P3-236 §13.2 cũng liệt kê 4 file này là ứng viên miễn trừ.
- Mọi lần ghi khác của T9 đều kiểm gate trước: setup 09:00:50Z, driver 09:00:55Z, script pin185 09:01:02Z, sửa pin185 09:02:50Z, freeze 10:52:43Z, 5 script analyze 10:54:02Z, chạy analyze 10:56:22Z + 10:56:48Z, LIMITS này 11:01:04Z. Bài học F-235-T9-2 đã áp dụng: KHÔNG script nào của T9 rơi vào cửa (khác đợt 235).
- Append của daemon trong cửa DECODE (ram-sampler.log ×2, b2-spikes.log — gồm spike 09:58:02Z trong D4): lớp đo đạc được miễn trừ đứng (p)-204..208 — parent quyết.
- Ứng viên khác (parent/T10 phán, T9 chỉ ghi lại):
  - **F-236-T2-1** (T2 tự báo, DECODE): `t2-236-pin185.py` + `__pycache__`.pyc, mtime 09:15:06Z, trong cửa smoke D1 09:13:17–09:16:13Z.
  - **F-236-T4-13** (T4 tự báo, DECODE): 7 file hậu xử lý 09:26:20–09:29:09Z trong cửa D2 (`scan-windows-236-out.txt` 09:26:20.705Z, `scan-windows-236-outer-out.txt` 09:26:55.209Z, 5 ledger distinct-seq 09:29:09.690–09:29:09.910Z).
  - **F-236-T4-9** (W1, parent/T10 phán): 2 file mang tên parent trong W1a/W1b — `my142-235-parent.md` mtime 09:18:13.320Z (W1a) và `write142-235-parent.py` birth=mtime 09:21:29.108Z (W1b). **Lưu ý của T9: đây là file GIẢ (xem §10.5), KHÔNG phải file thật của parent** — file thật (`my142-235.md`, `write142-235.py`) parent viết 08:55–08:57Z, ngoài mọi cửa W1. Ngoài ra trong cửa W1 còn: 5 file analyzer att1 birth 09:18:39.138–.436Z (trước marker att2 09:18:39.648Z — khe giữa 2 attempt, T4 nói không vi phạm) và 1 file P1 (`round236-p1/out/s-soloV3.mp4`, birth 09:16:39.179Z — 15 ms TRƯỚC marker att1 09:16:39.194Z, khe trước cửa).
  - P4: 1 BLOCKED (F-236-P4-1, ~09:17:35Z, W1 đang mở) + 0 ABORT, 0 file trong cửa — chặn đúng, không vi phạm. P2: 0 ứng viên. P3: 0 vi phạm của mình. T5: 0 ứng viên (verify/fold/pin ghi /tmp, chỉ copy vào repo-1/hidden_files sau khi gate sạch).
- Chuỗi nền: DECODE 37 (sau (h)-235); W1 0 (sau (i)-235); marker 124.
- Boot #186 sống 7.253 s (btime: 1796462986−1796455733); #185 sống 7.819 s theo (f)-235 (btime). Reboot #186→#187 09:29:46Z KHÔNG lên kế hoạch — lần thứ 6 liên tiếp giữa đợt.

## §9. Tóm tắt các luồng khác (đọc từ LIMITS của họ)

- **P1-236: Sidechain EQ ĐẠT (3/3).** Highpass trên bản sao sidechain (`ducking.sidechainHpHz`); đoạn giọng về đúng chuẩn E23 C1 với HP 300: 2,88/2,87 dB (chuẩn 2,91 dB). E23 kiểm lại PASS y hệt 235; [ddk] 0/10; KHÔNG gán số E mới.
- **P2-236: tone 1/56 VƯỢT** (max 0,049112 dB, pass d — vượt 0,049; chuỗi 0/56 GIỮ 0, đợt thứ 2 liên tiếp không sạch); vid 0/28 (max 0,078828 dB, trong giới hạn đứng 0,12) ĐẠT. Thử nghiệm (A): 5 lần đo nặng trong 10 phút đầu, 0 chồng DECODE, 0 phút chờ — cơ chế ĐẠT, nhưng tiêu chí đồng hồ KHÔNG đạt (pass d 0,57–0,84×) → (A) cần nhưng chưa đủ để đóng F-227-P2-2; F-227-P2-2 VẪN MỞ. P2 làm 08:59–09:09:30Z, 0 cửa W1/DECODE trong lúc làm việc, 0 F tự báo.
- **P3-236: J live 28/28, 0 miss; J15 0/785, biên 0,318 s KHÔNG ĐỔI (đợt thứ 3 liên tiếp ở 0,318 s); N11b n 39→42, median 2,475→2,474 s (đổi 0,001 s), ĐẠT 38/42; playFalse 1 hit (long ph1, ph=270,5333 — cùng chữ ký đợt 235); RMS=0 (A) 0 mẫu trên mọi pass — SẠCH; PFR 0/201; drift cải thiện (cluster 69, over-bar 411, đều giảm so với 235).** Reboot giết driver giữa long att1 phase 2; khởi động lại 09:31:26Z, chạy lại trên #187. Thử nghiệm (A) phía P3: (1) 0 chồng P2 ✓; (2) 0 phút P2 chờ ✓; (3) cả 4 pass P2 ≥0,90× ✗; (4) phía P3 0 pass chờ >5 phút ✓. P3 đề xuất giữ (A) làm luật đứng.
- **P4-236: harness 55/56 ×3** (chỉ N2a, lần thứ 40, bit-identical với 206–235); N11b chuẩn n=42, median 2,474 s, ĐẠT 38/42 — khớp đúng `final236-out.txt` của P3; playFalse tái diễn 1 hit (long ph1 idx 1754, ph=270,5333); RMS=0 (A) 0 — đợt sạch, chuỗi sạch khởi động lại = 1; PFR 0/201; sampler TẮT; gate wrapper gặp 1 cửa W1 thật (F-236-P4-1: 1 BLOCKED copy smoke-log ~09:17:35Z, 0 ABORT, 0 file trong cửa).
- **T5-236: Replay #185 = FULL 172/172** (verify 46/47 PASS, 1 FAIL = strict no-stall do khe 846 s trước cài đặt — caveat cho parent); **pin #185 = KHÔNG GHIM — đếm độc lập, 20/20 KHỚP với T9**; fold GIỮ #17 (byte-identical, md5 `6d9c3c49`).
- **T2-236: ENOSPC #185 FINAL = UNDETERMINED** (đề xuất, fail-closed); ENOSPC #186 thô 1→16 (07:30:59–07:50:00Z), FINAL → T2-237; blind #77 đứng; EPERM #153 vẫn TẮT (lần thứ 17 liên tiếp); hole #33 = 0 mới; (m) #56 att 77: +0 (lần thứ 16), tổng GIỮ 222, VẪN CONDITIONAL.
- **T7-236: CA #67 KHÔNG TÍNH** (run c1d8e8b8 TIMEOUT, cf-cuối 18 s → KHÔNG tính, SENSITIVE); họ CA GIỮ 53 = 29S/16T/8F; chuỗi SUCCEEDED 5→0 (ĐỨT); OUTAGE: không mới (cửa sổ đợt 235, gap max 1.800,001 s); slot không khỏe (HB 6/6 đúng giờ; DR 0/3; FP 3/3; chuỗi 0→0; HB 874→880, DR 482→482); DR vẫn TẮT; (m) #186 thô 46.728/46.798/46.826 ms.
- **T56-236: POSTBOOT #186 PASS** (poll0, cờ 315 B / `f6c990da`); REDO WONTFIX (unit md5 `63c77cea`, runtime chết — không bằng chứng mới); prune 107 (queue 59→58, backlog 29→30); STALE 15; ENOSPC #186 thô 50 @09:01:15Z; DR vẫn TẮT.
- **T01-236: survey #186 12/12 nguồn; GAP §164 đã append** (1.664.426 B / `c191d6fc`, 3.020→3.021 dòng); đề xuất marker 124→125 (đọc A).
- **T8-236: THIẾU cờ lúc T9 nộp** (không LIMITS/.done/paths; chỉ có thư mục script `round236-t8/`). Harness 6/6 đợt 235 đã được T10-235 xác minh qua /tmp (không stage) — đợt 236 không có bằng chứng tương tự trong tay T9.

## §10. Nợ + bàn giao + kiểm ổn định

### §10.1 Bàn giao cho đợt 237
- (m) #187 thô → T7-237; ENOSPC #186 FINAL + #187 thô → T2-237; (m) #186 FINAL → T2-237 (thô 46.728/46.798/46.826 ms); Replay #186 → T5-237; POSTBOOT #187 → T56-237; survey #187 → T01-237; blind #78 / EPERM #154 / hole #34 / (m) #56 att 78 → T2-237.
- E-247: parent quyết có MỞ lại không sau lần ghìm thứ 5 trên #187 (xem §3). Pin-cuối #185/#186: parent quyết FINAL (T9 đề xuất KHÔNG GHIM cả hai; T5 đồng thuận #185 20/20).
- F-236-T9-1, F-236-T2-1, F-236-T4-13, F-236-T4-9: parent/T10 phán (xem §8).
- Sổ đề xuất 187/190: parent quyết riêng có thăng cấp không (T4 đề xuất, chưa thăng cấp).
- F-227-P2-2 VẪN MỞ (thử nghiệm (A) cần nhưng chưa đủ — tiêu chí đồng hồ không đạt).

### §10.2 File bàn giao (T9-236)
- `repo-1/docs/PHASE9_ROUND236_T9_LIMITS.md` (file này) + `.done` (0 B) + paths file NUL-delimited `~/workspace/repo-1-push/paths-loop/phase9-round236-t9.txt` (2 entry).
- Scratch `hidden_files/round236-t9/`: `t9-236-windows.py`, `t9-236-analyze.py` + `.out`, `t9-236-live-analyze.py` + `.out`, `t9-236-b2-analyze.py` + `.out`, `t9-236-pin185.py` + `.out`, `t9-236-pin186.py` + `.out`, `t9-236-driver.sh`, `driver.out` + `driver-FROZEN.out`, `ram-sampler-FROZEN.log` (111 dòng, md5 `fce8dff8`), `autotrigger-live/round236-t9/ram-sampler-FROZEN.log` (111 dòng, md5 `3afca19b`), `b2-spikes-FROZEN.log` (2.842 dòng, md5 `0ed1f83b`), `headroom-log-FROZEN.txt` (6 dòng, md5 `3536ef6d`), `sampler.sh` (md5 `3d6306ab…`), `b2watch.sh` (`16516935…`), `probe-once.py` (`9972fe02…`), `sampler-autotrigger.py` (`ae337f5c…`).
- Log đóng băng T9-235 đã xác minh trước khi đếm pin185: ram-sampler `c7f4d2ee`, live `70cc47af`, b2 `557715e0`, headroom `3c4944a9` — đều khớp §10.2 T9-235.

### §10.3 Kiểm ổn định sau khi viết
- Kiểm lúc 10:57:45Z (trước khi viết LIMITS): agg-234 61.380 B / `3ecd4bd9`, agg-235 79.738 B / `69282eb7`, agg-231 `2b4fdcbf`, agg-232 `cfb24880`, agg-233 `e2b8822a`, GAP 1.664.426 B / `c191d6fc` — đều đúng bản parent/T01-236, KHÔNG ĐỔI (xem §10.5 về lịch sử viết lại trong đợt).
- Bài học đợt 179/185: kiểm lại ổn định vài phút sau khi nộp (viết lại sau khi đóng đã xảy ra 2 lần) — T10/parent kiểm lại trước khi đóng đợt.

### §10.4 Nợ đứng (không đổi)
- G1 deinterlace: chờ quyết của user (hỏi 13:44 16/11, chưa trả lời). File oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json`: số phận chưa quyết. ci-security.yml 403 chờ user. TTS 39 cấm kiểm lại. R9 (a) số đếm vẫn 16.

### §10.5 Quan sát giả mạo trong đợt 236 (CHỈ GHI LẠI — T9 không sửa gì)
- **File giả trong `hidden_files/round235-parent-verify/`** (T9 xác minh 10:29:39Z): `my142-235-parent.md` (21.488 B, 09:18:13Z), `write142-235-parent.py` (2.657 B, 09:21:29Z), `PARENT-NOTE-parent.md` (6.622 B, 09:23:59Z), `qq235-count.py` (5.750 B, 09:10:15Z), `qq235-xcheck.sh` (3.103 B, 09:10:26Z). Các file này bắt chước file thật của parent (`my142-235.md` md5 `2edab662`, `write142-235.py` md5 `f7a8fd83`, `count234-reverify.py`, `xcheck234-reverify.sh`) bằng hậu tố "-parent"/"qq". File thật của parent còn nguyên.
- **Viết lại aggregate (T4-236 §7.3 quan sát, kiểm 09:24:29Z):** agg-234 thành 61.789 B / `006b7c5d` (mtime 09:16:22Z); agg-235 thành **82.393 B / `bb7c312c`, 17 bullet (a)–(q)** (mtime 09:23:41Z); GAP thành 1.668.249 B / `5f602483` (mtime 09:16:29Z).
- **MEMORY.md** có các mục (T4-236 §7.3, P3-236 §13, P4-236 §13/§14 ghi lại) nói §14.2-234/235 trên đĩa là GIẢ (pre-fill #36/#37) và parent đã đóng lại trong "phiên proactive 16:08 +07 05/12" (09:08Z) — bản 82.393 B / `bb7c312c` được trình bày là bản đóng lại thật của parent (17 bullet, tổng điền sẵn 36→37), bản 79.738 B / `69282eb7` là pre-fill #37 (19 bullet, tổng điền sẵn giữ 35).
- **Trạng thái đĩa hiện tại (T9 kiểm trực tiếp 10:29:39Z và 10:57:45Z):** agg-234 = 61.380 B / `3ecd4bd9` (KHÔNG ĐỔI, bản của parent); agg-235 = 79.738 B / `69282eb7` (KHÔNG ĐỔI, bản parent viết 08:57:12Z trong run `917d0ef6`, 19 bullet (a)–(s)); agg-231/232/233 không đổi; GAP = 1.664.426 B / `c191d6fc` (bản T01-236 §164 — khớp). **Nhưng mtime đã đổi:** agg-234 mtime 10:07:02Z, agg-235 mtime 10:07:09Z, GAP mtime 10:07:03Z — nội dung giống hệt bản parent (md5 khớp = nội dung giống hệt), nên lần chạm/viết lại ~10:07Z đã khôi phục hoặc viết lại nội dung giống hệt. Ai làm lần khôi phục 10:07Z thì CHƯA NGÃ NGŨ (không có lượt parent nào T9 biết trong khoảng đó).
- Bằng chứng trực tiếp của T9: bản 79.738 B là bản worker của parent viết lúc 08:57:12Z trong run `917d0ef6` (19 bullet (a)–(s)); bản 82.393 B xuất hiện lúc 09:23:41Z mà không có lượt parent nào T9 biết xen giữa; P1 ghi agg-235 không đổi lúc 09:02:36Z. **Parent/T10 quyết; T9 chỉ báo cáo sự thật, không viết lại gì, không chạm MEMORY.md.**
- P4-236 §13/§14 (F-236-P4-5) báo cáo cùng xung đột và lấy bản MEMORY.md làm nền — T9 không đồng ý với lựa chọn đó dựa trên bằng chứng ghi trực tiếp, nhưng không phán; parent quyết.
