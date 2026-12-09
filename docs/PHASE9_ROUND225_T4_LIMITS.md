# PHASE9_ROUND225_T4_LIMITS.md — T4 đợt 225 (yên #92 trên boot #170)

T4 đợt 225 — luồng YÊN: đo yên #92 + gate W1. Editing Core — Audio Mixer, đợt thứ 35 theo hướng mới.
Đợt 225 mở trên boot #170 (run 238) — boot #169 chết 03:19:50Z TRƯỚC khi đợt mở (giữa lúc mở đợt);
yên #92 đo HOÀN TOÀN trên boot #170 (không reboot trong lúc polling/đo — xem F-225-T4-10).
Hạn cờ ~05:00Z, hạn cứng 05:35:51Z 01/12/2026. T4 đóng cờ 04:36Z (xem .done).
T4 chạy đủ 3 attempt 04:02–04:16Z rồi viết LIMITS này — KHÔNG chạy attempt thứ 4 (ngân sách 3/3 đã hết — xem F-225-T4-2).

## §1. Verdict — KHÔNG ĐẠT: yên #92 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #92: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách 3/3 đã dùng hết. Poller thoát 04:16:16Z (exit 11 — hết ngân sách, không có lượt hợp lệ).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 9: #84 → #85 → #86 → #87 → #88 → #89 → #90 → #91 → #92.** Lần hợp lệ gần nhất: #83 (đợt 215, attempt3, median 53,0 ms).
- Att1 median 70,0 ms + LOP B ĐẠT 5/5 (lượt SẠCH TẢI mà median vẫn >60 — xem F-225-T4-4); att2 median 69,0 ms + LOP B VI PHẠM (B2 — load1 max 4,71); att3 median 65,0 ms + LOP B ĐẠT 5/5 (lượt SẠCH TẢI thứ hai mà median vẫn >60 — load1 max chỉ 2,01).
  Không attempt nào vừa hoàn thành 20/20 vừa LOP B ĐẠT vừa median ≤60 — cả ba điều kiện đều thiếu ít nhất một (att1/att3 thiếu median; att2 thiếu cả hai).
- P3' GIỮ 60 lượt (§3). Chuỗi median GIỮ n=55, mean 47,8818 (§4). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5: att2 1 EVENT MỚI (max +17f — lớn nhất từng ghi; xem F-225-T4-6), att1/att3 0 event.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212; mọi poll đều `tree=YES`.
- **Chân yên của FULL PASS đợt 225: KHÔNG ĐẠT (0/1).**
- T9-225 CHƯA ĐÓNG lúc T4 đóng — B2 #36 / live-check #44 / chuỗi birefnet xem LIMITS T9-225 (§5).

## §2. Ba attempt (cả 3 trên boot #170 — btime 1796095190 = 03:19:50Z 01/12/2026, boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e`)

| Attempt | Cửa W1 (marker) | JSON 20/20 → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 04:02:37–04:06:24Z | 04:04:22Z → 04:06:20Z | 20/20, exit 0 | 70,0 ms (n=458; p90 98,0; max 175; min 32; hậu flip 71,0) | ĐẠT 5/5 |
| att2 | W1b 04:07:06–04:10:46Z | 04:08:46Z → 04:10:43Z | 20/20, exit 0 | 69,0 ms (n=479; p90 95,2; max 155; min 30; hậu flip 70,5) | VI PHẠM (B2) |
| att3 | W1c 04:12:04–04:15:41Z | 04:13:41Z → 04:15:38Z | 20/20, exit 0 | 65,0 ms (n=504; p90 93,0; max 168; min 30; hậu flip 65,0) | ĐẠT 5/5 |

- **att1 (W1a, gate poll #40 04:02:37Z: load1 0,81, load5 1,90, RAM 2.790 MB, gate0=T5, postboot_exit=0, apt=0, dpkg 786).**
  LOP B ĐẠT 5/5: sampler n=108, load1 max 3,23, RAM min 2.558 MB (0/108 mẫu <1.024; 0 mẫu <500), load5 lúc kết thúc 1,89; B1/B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 2.564.139 B. Load1 trung bình theo pass: 1,90 → 2,54 (đỉnh mean 3,17 ở p10), TĂNG DẦN nửa đầu rồi hạ nhẹ; median theo pass 45,5–79,0 — chỉ 2/20 pass <60 (p2 59,0; p16 45,5); r=+0,36.
  **KHÔNG HỢP LỆ vì median 70,0 > 60** (luật F-146-T4-1) — dù LOP B sạch 5/5. Đây là lượt SẠCH TẢI đầy đủ 20/20 đầu tiên có median >60 (xem F-225-T4-4).
  (c2) 0 seq (xem §3). Wallbands median theo pass: 64,0 (0–20k) / 72,0 (20–32k) / 73,0 (32–45k) / 70,0 (45–62k) / 75,0 (62–70k) / 68,0 (70–80k). F6' ĐÓNG (100% pixel-verified, 64/64 tick). Labellag (b) max 3f (n=128), 0 occ ≥5f. Lag5 0.
- **att2 (W1b, gate poll #41 04:07:05Z: load1 1,55, load5 1,91, RAM 4.234 MB, gate0=T5).**
  LOP B VI PHẠM: B2 load1 max 4,71 > 4 (sampler n=105, RAM min 3.381 MB, 0/105 mẫu <1.024; max lúc 04:08:47–04:08:51Z, 3 mẫu liên tiếp 4,71); B1 ĐẠT (load5 lúc kết thúc 2,00); B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 2.651.125 B. Load1 trung bình theo pass: 1,61 → 4,42, TĂNG DẦN ĐỀU suốt 20 pass (p1 1,61 → p20 4,42); median theo pass 58,0–81,0 — chỉ 2/20 pass <60 (p2 58,0; p17 58,5); r=+0,35.
  **KHÔNG HỢP LỆ vì LOP B vi phạm và median 69,0 > 60.**
  Nguồn tải (xem F-225-T4-3): KHÔNG xác định được process cụ thể từ dữ liệu T4 — ps-before/after chỉ có vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run) + vòng chờ ghi LIMITS của T5 (sleep 5 s/lần, nhẹ); tải leo đều theo pass, phù hợp việc nặng đồng thời của các luồng khác trên cùng VM nhưng snapshot tức thời không bắt được.
  (c2) 0 seq (xem §3). Wallbands median theo pass: 62,0 (0–20k) / 60,0 (20–32k) / 67,5 (32–45k) / 72,0 (45–62k) / 77,0 (62–70k) / 63,0 (70–80k). F6' ĐÓNG (100%, 71/71 tick). Labellag (b) max 4f (n=142), 0 occ ≥5f ở khối chính. Lag5 1 EVENT (xem F-225-T4-6).
- **att3 (W1c, gate poll #43 04:12:03Z: load1 1,02, load5 1,83, RAM 4.236 MB, gate0=T5).**
  LOP B ĐẠT 5/5: sampler n=104, load1 max 2,01 (THẤP NHẤT trong 3 attempt — lượt sạch nhất đợt này), RAM min 2.645 MB (0/104 mẫu <1.024), load5 lúc kết thúc 1,49; B1/B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 2.755.315 B. Load1 trung bình theo pass: 1,56 → 1,66, GẦN NHƯ PHẲNG cả 20 pass (không leo như att1/att2); median theo pass 57,0–74,0 — 3/20 pass <60; r=+0,35.
  **KHÔNG HỢP LỆ vì median 65,0 > 60** (luật F-146-T4-1) — dù LOP B sạch 5/5 và tải phẳng. Lượt sạch tải thứ hai liên tiếp trong đợt có median >60 (xem F-225-T4-4).
  (c2) 1 seq [271] DAT (xem §3). Wallbands median theo pass: 60,0 (0–20k) / 67,0 (20–32k) / 66,0 (32–45k) / 65,0 (45–62k) / 66,0 (62–70k) / 62,0 (70–80k). F6' ĐÓNG (100%, 69/69 tick). Labellag (b) max 3f (n=138), 0 occ ≥5f. Lag5 0.
- **F-225-T4-5 — probe lặng ~117–118 s att1/att2/att3** (JSON 20/20 → inner-end: att1 04:04:22Z → 04:06:20Z = 118 s; att2 04:08:46Z → 04:10:43Z = 117 s; att3 04:13:41Z → 04:15:38Z = 117 s). Lần thứ 12 mẫu này lặp theo đợt (F-213/214/215/216/217/218/219/220/221/222/224/225). Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch.

## §3. (c2) + P3' — GIỮ 60 lượt (KHÔNG thăng cấp sổ)

- **(c2): att1 0 seq; att2 0 seq; att3 1 seq [271].**
- **att3 seq 271: DAT** (stall_truoc=7 ≥ 2; covered 1/1, delta −24 ms).
  P1 att3: **YẾU** (1/1 seq gần run-end, baseline 96/301 = 0,3189, p=0,3189 — n=1 < 3, p ≥ 0,01); P3-A1 att3: **YẾU** (1/1 đóng băng-tại-tick [271], baseline 83/300 = 0,2767, p=0,2767); P7: **DUNG** (làm yếu desync — tre ≥+1f: 0 entry).
  P3' att3: 1/1 seq stall≥2 — P3' DAT.
- **P3' GIỮ 60 lượt** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct-seq, P7 158/158).
  Sổ cơ sở vẫn là `distinct-seq-ledger-215-proposed-att3.json` (157/160 distinct, occ 222/236, valid_rounds_p3 48).
  Sổ đề xuất mới đã ghi nhưng **KHÔNG THĂNG CẤP**: `distinct-seq-ledger-225-proposed-att3.json` (158 distinct c2 / 161 distinct tổng, occ 223/237 — cộng seq 271 vào seen_c2 + seen_dat).
  Lý do không thăng cấp: P3' chỉ đếm các lượt HỢP LỆ thuộc kỷ stall — đợt 225 KHÔNG có lượt hợp lệ nào, nên seq chỉ ghi nhận quan sát, chưa tính vào P3'. T10/parent phán việc thăng cấp.
  LƯU Ý (F-225-T4-7): sổ đề xuất ghi `valid_rounds_p3` 49 — đây là số lượt-chạy-đóng-góp của script distinct-seq, KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng vẫn là 48 (sổ cơ sở). Không trích 49 làm số lượt hợp lệ (cùng cảnh báo F-224-T4-8).

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=55 lượt, mean 47,8818 (verified_core), min 39,0, max 60,0, 0 lượt vượt 60 — KHÔNG ĐỔI so với đợt 224.**
  Ghi chú hai mean: strict-valid 44 lượt có mean 47,8636; verified_core 55 lượt (44 strict-valid + 11 lượt kỷ P 128–138) có mean 47,8818 — hai con số khác nhau là đúng, không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round225-t4/median-chain-225.json`
  (180 attempt quét (+3 so với 177 đợt 224); strict-valid 44; verified_core 55, mean 47,8818; entries đợt 225: att1 70,0 exit 0 lopb True invalid (median>60); att2 69,0 exit 0 lopb False invalid (lopB!=DAT-5/5; median>60); att3 65,0 exit 0 lopb True invalid (median>60)).
  Gap với 60 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-225.py` (range tới đợt 225, 128–225).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f cả 3 attempt trong khối `skippedLatest=1`
  (att1 max 3f n=128; att2 max 4f n=142; att3 max 3f n=138).
  Khối đối chứng `skippedLatest=0`: att1 0 occ ≥5f (max 4f, n=404); att2 8 occ ≥5f (max 17f, n=424 — chính là event lag5 F-225-T4-6); att3 0 occ ≥5f (max 4f, n=464).
  T2-225 LIMITS đã có lúc T4 đóng (04:10Z) nhưng T4 chỉ ghi đề xuất (cùng mẫu đợt 216/217/218/219/220/221/222/224 — T2 không phán chuỗi labellag).
- **Lag5: att1 0 event; att2 1 EVENT; att3 0 event.** Event att2: 8 occ, seq 238–242, M=[38], tBlend 60884–61307 (423 ms), presented 25→39, label 21→31, lag max +17f (~567 ms); flip wallMs=30801 (event ~30 s sau flip). Đợt thứ 4 liên tiếp có lag5 event (đợt 221: 1 event ở att1; đợt 222: 1 event ở att2; đợt 224: 1 event ở att1; đợt 225: 1 event ở att2 — đợt 223 không có T4). Lag max +17f là LỚN NHẤT từng ghi (trước đây max +5f đợt 224). Khối chính `skippedLatest=1` của att2 vẫn 0 occ ≥5f (max 4f, n=142) — chuỗi labellag (b) 0 occ KHÔNG đứt. T4 ghi để T10/parent theo dõi (lag5 không nằm trong luật verdict yên — chỉ theo dõi).

## §5. B2 + live-check — T9-225 CHƯA ĐÓNG (F-225-T4-9)

- **T9-225 CHƯA ĐÓNG lúc T4 đóng (04:36Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-225.**
  Daemon T9-225 vẫn chạy lúc T4 đóng (`b2-spikes.log` + `ram-sampler.log` đang cập nhật; T9 đã chạy `sampler-autotrigger.py --dry-run` suốt đợt — xuất hiện trong ps-before/after cả 3 attempt của T4).
- **Số liệu đối chiếu từ phía T4 (chỉ dùng làm đối chiếu):**
  Trong cửa: W1a 0 spike theo ngưỡng T9 (load1 max theo sampler T4 3,23 < 5 — ngưỡng ghi spike của T9 là load1 ≥5 theo quan sát đợt 224); W1b load1 max 4,71 (dưới 5); W1c load1 max 2,01.
  `ram-sampler.log`: mẫu trong mỗi cửa (log daemon, miễn theo (p2)).
- Top process trong các cửa (theo ps-before/after của T4 — snapshot tức thời, không phải top lúc spike vì không có spike):
  W1a — vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run, pid 12863); không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1b — như W1a + vòng chờ ghi LIMITS của T5 (bash waiter, sleep 5 s/lần) trong ps-after; không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1c — như W1a (chỉ vite T4 + sampler-autotrigger của T9).
  (Khác đợt 224: đợt này không có spike nào trong cửa nên không có bảng top-lúc-spike-max để đối chiếu.)
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-225.
- P3/P4/T8/T9-225 cũng CHƯA ĐÓNG lúc T4 đóng (xem §8 (d)); P1/P2/T01/T2/T5/T56/T7-225 đã đóng.

## §6. GST / apt / postboot — boot #170

- **Boot #170** (btime 1796095190 = 03:19:50Z 01/12/2026; boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e`):
  **XÁC NHẬN 12/12 nguồn** (T01-225 survey — xem LIMITS T01-225 + GAP §152; T4 đối chiếu độc lập 3 điểm neo lúc mở lượt: uptime -s = 2026-12-01 03:19:50, /proc/stat btime 1796095190, boot_id 460e2ba4 — KHỚP; kiểm lại trước khi đóng 04:23Z — KHÔNG ĐỔI, không reboot trong đợt).
  Replay EARLY-REPAIR (T56-225): dpkg.log 2 → 786 dòng (đóng băng ~03:51Z); repair 106 gói mới + 3 nâng cấp (theo POSTBOOT #170, poll1 PASS 03:51:51Z — T56-225 watcher);
  POSTBOOT #170 CÓ cờ (T56-225; T4 dùng làm gate0 chính — cờ T5 khớp boot, mtime ≥ btime).
  **#169** (chết ~03:19:50Z, sống 7.271 s = 2h01m11s): **KHÔNG BAO GIỜ được xác nhận chính thức** (không có survey T01 trong đời #169; boot_id `07f147c2` được 8 file LIMITS đợt 224 + §14.2-224 đối chứng — xem GAP §152); POSTBOOT #169 UNKNOWN (chưa từng có cờ); watcher-224 chết theo #168.
  **#168**: XÁC NHẬN đứng (marker 109 → 110 — phán (h)-224).
  Verdict replay #168 thuộc T5-225 (T5-224 chỉ quan sát live — #168 REPAIR theo quan sát; xem LIMITS T5-225 khi đóng — T5-225 đã đóng 04:03Z).
- dpkg.log: 2 → 786 dòng trong lúc polling (early-repair ~03:51Z); trong cửa attempt: 786 → 786, delta 0.
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0; B4 ĐẠT cả 3 attempt).
- vite chạy được (probe 20/20 cả 3 attempt; không attempt nào wedged).
- RAM (quan sát): poll min 1.923 MB (poll #30 03:55:03Z); poll max 5.742 MB (poll #5 03:36:00Z).
  RAM min theo attempt: att1 2.558 MB → att2 3.381 MB → att3 2.645 MB (cả ba: 0 mẫu <1.024 — không có cảnh báo nào; chuỗi E-247 xem T9-225; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-225.py — `hidden_files/round225-t4/poll-t4.log`)

- Tổng **44 poll thật** (1 test + 43 instance thật), 03:32:01–04:12:03Z, boot 460e2ba4 duy nhất (không reboot giữa lúc polling — reboot #169→#170 xảy ra TRƯỚC khi polling bắt đầu).
  RAM 1.923–5.742 MB (≥1024: 44/44; <500: 0/44); load1<2 14/43, load5<2 3/43 (instance thật); blockers (comm-based) >0 3 poll; apt>0 21 poll;
  gate0 T5=18, khong-dat=25; lock không=43; dpkg 2→786.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 3/44** —
  #40 04:02:37Z (mở W1a), #41 04:07:05Z (mở W1b), #43 04:12:03Z (mở W1c).
  Chỉ 3 poll trong 43 poll thật mở được cửa — các poll còn lại bị chặn bởi tải / apt (repair) / postboot / DECODE (xem dưới).
- Chờ gate mở lần đầu: ~29m41s (poll #1 03:32:56Z → #40 04:02:37Z) — chờ T56 early-repair apt xong (apt>0 ở poll #5–#29, 03:36–03:54Z) + chờ postboot_exit=0 (poll #30 03:55:03Z gate0=T5 lần đầu, POSTBOOT_PASS 03:51Z) + chờ load5<2 (load5 2,54→1,90 ở poll #40) + chờ cờ DECODE gỡ (decode-flag=1 ở poll #2–#15, 03:33–03:44Z).
- Chờ gate giữa att1 và att2: ~41s (W1a đóng ngoài 04:06:24Z → gate #41 04:07:05Z, poll ngay sau khi poller quay lại — quyết-149-h).
- Chờ gate giữa att2 và att3: ~77s (W1b đóng ngoài 04:10:46Z → gate #43 04:12:03Z; poll #42 04:11:18Z bị chặn vì load5 2,04 > 2).
- Blockers>0 ở 3 poll (comm-based): #1 03:32:56Z (vite preview :5193 của T8-225); #21 03:48:13Z (`vite build` của luồng khác); #33 03:57:19Z (`vite build` của luồng khác). Cả ba đều là vite của luồng khác, thoáng qua, không chặn cửa nào khi gate mở.
- **F-225-T4-11 — poll test ghi đúng hạn cắt 04:30Z — không lặp F-220-T4-9/F-221-T4-10:**
  dòng TEST-start 03:32:01Z ghi đúng "deadline=2026-12-01T04:30:00Z"; `DEADLINE_S` trong script ĐÚNG là 04:30Z. Chuỗi header đã sạch từ đợt 222.
- Kiểm tra file bắt buộc (quyết đợt 158): `check-files-225.sh` chạy ĐẠT lúc setup (03:31Z — đủ file, md5 đúng: probe `4291e539`, b.json `078938cf`, vite config `e3e874e1`, preview.tsx `4ee77197`) VÀ trước mỗi attempt (poller gọi trước run-attempt — cả 3 lần đều ĐẠT, không lần nào chặn attempt).

### DECODE-MEASURING trong đợt (luật (o2))

- **Cờ DECODE-MEASURING CÓ trong 12 poll đầu phiên polling (poll #2–#15, 03:33:43–~03:44Z; P3-225 đang đo decode).** Poller giữ gate đóng đúng (decode-flag=1 chặn mở cửa — xem §7 poll); cờ gỡ trước poll #16 (03:44:25Z, decode-flag=0). **Không có cửa DECODE nào trong lúc 3 attempt chạy** (decode-flag=0 ở cả 3 poll mở cửa #40/#41/#43).
- **F-225-T4-14 — check-only postboot ghi log trong cửa DECODE (3 lần) — T4 TỰ BÁO, chờ parent/T10 phán (xem §8).**
  Poller chạy check-only postboot ở poll #5 (03:36Z), #9 (03:39Z), #13 (03:42Z) — cả ba lúc decode-flag=1 — và ghi 3 file log `postboot-t4-225-gate0wait-{5,9,13}.log` mà KHÔNG kiểm marker DECODE trước (script poller viết trước luật DECODE, chưa bao giờ được gắn cổng kiểm DECODE cho check-only). Poller cũng ghi `poll-t4.log`/`chain-t4.log` liên tục trong cửa DECODE (mọi poll đều append log).
  T4 ghi sự kiện đầy đủ để parent/T10 phán: theo chữ luật (g)-223 ("ghi trong cửa DECODE mà không kiểm marker = VI PHẠM") thì đây là ứng viên vi phạm; nhưng các ghi này là bookkeeping của chính tiến trình chờ gate (log nhẹ, check-only chỉ đọc — không cài đặt, không chạm probe/media/vite, không gây tải đo được) — cùng lớp với poll-t4.log mà luật mặc nhiên cho phép vì poller PHẢI log trong lúc chờ DECODE gỡ (xem T4-224 §7: poller giữ gate đóng đúng khi có DECODE). T4 đề xuất: parent/T10 xác nhận bookkeeping được miễn + sửa poller để bỏ qua check-only khi DECODE đang bật (phòng thủ, gỡ mơ hồ). Xem §8.

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-225.py` (352.813 file mtime + 352.813 file birth-time: repo-1 + hidden_files; mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`).
Cửa dùng theo marker (mở → đóng ngoài): W1a 04:02:37–04:06:24Z, W1b 04:07:06–04:10:46Z, W1c 04:12:04–04:15:41Z.
Khe inner-end → đóng ngoài (04:06:20–04:06:24Z; 04:10:43–04:10:46Z; 04:15:38–04:15:41Z) quét riêng: 0 file cả 3 khe.
Quét lần 2 (`scan-windows-225-outer.py`, cùng cửa) cho kết quả IDENTICAL (352.816 file — chênh 3 file do T4 tự ghi thêm giữa 2 lần quét).

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round225-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 04:02:37–04:06:24Z | **2 file** — P1 `.done` (04:03:09Z) + T5 LIMITS (04:03:55Z) | **1 file** — round225-p1/.done (04:03:25Z) | 14 file (T4 tự 10 + T2 LIMITS tạo 04:02:55Z + P1 .done + T5 LIMITS + round225-p1/.done) |
| W1b 04:07:06–04:10:46Z | **0 file** | **0 file** | 11 file (T4 tự 10 + postboot-t4-225-gate0wait-41.log của chính poller) |
| W1c 04:12:04–04:15:41Z | **0 file** | **0 file** | 8 file (T4 tự, toàn bộ) |

- T9-method cross-check: T9-225 CHƯA ĐÓNG lúc T4 đóng nên chưa có cross-check độc lập — T9 đối chiếu khi đóng (F-225-T4-9).
- Birth-time scan: W1a đúng 4 file phi-T4 được TẠO trong cửa (T2 LIMITS 04:02:55Z; P1 LIMITS.md.done 04:03:09Z; round225-p1/.done 04:03:25Z; T5 LIMITS 04:03:55Z) — đều là file đóng cờ (LIMITS/.done) của luồng khác; W1b/W1c 0 file phi-T4 được tạo trong cửa.
  Lưu ý: P1 LIMITS.md (mtime 04:02:18Z) được tạo TRƯỚC khi W1a mở — KHÔNG tính vào cửa; T2 LIMITS.md sửa lại 04:10:47Z (1 s sau khi W1b đóng) — lần sửa sau không nằm trong cửa nào.
- **Điểm mù quét mtime (F-214-T4-4):** `vite-lock-v2.log` append trong CẢ 3 cửa
  (RELEASED 04:06:24Z W1a + 04:10:46Z W1b + 04:15:41Z W1c) nhưng quét mtime chỉ thấy lần append cuối — đối chiếu nội dung log (F-225-T4-12).
  TICKET+ACQUIRED mỗi lần NGAY TRƯỚC khi cửa mở (04:02:37/38Z, 04:07:06Z, 04:12:04Z — ngoài cửa).
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 225: XEM F-225-T4-1 (ghi trong W1a của P1/T5/T2) + F-225-T4-14 (ghi trong cửa DECODE của chính poller T4).**
  KHÔNG tính: vite-lock của chính T4 trong cả 3 cửa — bookkeeping khóa đo, miễn theo tiền lệ F-218-T4-15(a)/F-215-T4-6 (F-225-T4-12);
  b2-spikes/ram-sampler (log daemon, miễn (p2));
  postboot-t4-225-gate0wait-41.log sinh trong W1b (file đo của chính poller T4 — cùng lớp file đo của T4, không phải ghi của luồng khác).
  P3/P4/T2/T8/T9 W1 chờ tự báo (T2 đã đóng 04:10Z — xem LIMITS T2-225; P3/P4/T8/T9 chưa đóng lúc T4 đóng).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-224 BẢN PARENT 59.224 B / md5 `b9a1833b79d53a86588e1390db5e9d31` (kiểm trên đĩa lúc mở lượt 03:25Z + kiểm lại 04:05Z + trước khi đóng 04:23Z — KHỚP brief cả ba mốc, KHÔNG ĐỔI).
  aggregate-223 BẢN PARENT 58.614 B / md5 `33caa827c1e1ad742f2fec215445679d` (cùng các mốc — KHỚP).
  aggregate-222 BẢN PARENT 47.705 B / md5 `1f78e6ba2bd8463933c2fd6495759e66` (cùng các mốc — KHỚP).
  aggregate-221 BẢN PARENT 49.381 B / md5 `4e2d74e695d21d669e5b4d52a2e87489` (cùng các mốc — KHỚP).
  aggregate-220 BẢN PARENT 40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3` (cùng các mốc — KHỚP).
  GAP: 1.540.043 B / md5 `da0ecc2e52a3ab13030af5b419955640`, 2.907 dòng, §152 tại dòng 2888 (T01-225 append hợp pháp 03:43:37Z — diff-verified: chỉ thêm §152, §150/§151 byte-identical với bản `31b740e3`; xem F-225-T4-8).
  Các quyết liên quan T4: (d)-224 ENOSPC chuỗi **71 → 72**; (e)-224 ngưỡng OUTAGE VẪN CHƯA NGÃ NGŨ (1.580 s vs 1.600 s); (m)-224 T4 đo yên #92, (m) #168/#169 FINAL thuộc T2-225; luật cờ DECODE-MEASURING (o2)/(g)-223; (q) xem (i) dưới.
- **F-225-T4-1 — ghi trong W1a của P1/T5/T2 (4 file, giờ chính xác từng giây).**
  T2 `docs/PHASE9_ROUND225_T2_LIMITS.md` TẠO 04:02:55Z (trong W1a 04:02:37–04:06:24Z; sửa lại 04:10:47Z — ngoài cửa); P1 `docs/PHASE9_ROUND225_P1_LIMITS.md.done` tạo 04:03:09Z (trong W1a); P1 `hidden_files/round225-p1/.done` tạo 04:03:25Z (trong W1a); T5 `docs/PHASE9_ROUND225_T5_LIMITS.md` tạo 04:03:55Z (trong W1a).
  Đều là file đóng cờ (LIMITS/.done) — ghi nhẹ, KHÔNG can thiệp phép đo (att1 LOP B ĐẠT 5/5, load1 max 3,23; không có process nặng nào của P1/T5/T2 trong ps-before/after att1).
  Đề xuất của T4: KHÔNG tính vi phạm — theo tiền lệ (d)-224 (F-224-T56-3: "ghi nhẹ không can thiệp phép đo không phải vi phạm"). NHƯNG lưu ý: (d)-224 đồng thời cảnh báo "từ đợt 225, mọi luồng CHỈ ghi log ngoài cửa W1" — 4 ghi này đúng vào mẫu bị cảnh báo. T4 ghi cả hai chiều để T10/parent phán: nếu parent coi cảnh báo đợt 225 đã nâng ghi-nhẹ-đóng-cờ thành vi phạm thì chuỗi 0 vi phạm W1 đứt ở đây (0 → 0, giữ 0 nếu không tính; 1 vi phạm nhẹ nếu tính).
  Khoảng trống quy trình kèm theo: vòng chờ của T5 chỉ gắn cổng W1 cho việc ghi .done/paths, KHÔNG gắn cho việc ghi LIMITS.md — LIMITS.md của T5 (04:03:55Z) được ghi thẳng trong W1a. Tương tự P1/T2 ghi LIMITS/.done mà không qua vòng chờ nào. Muốn luật "chỉ ghi ngoài cửa W1" có hiệu lực thì agent chính cũng phải kiểm marker trước khi ghi LIMITS, không chỉ waiter trước khi ghi .done.
- **F-225-T4-2 — NGÂN SÁCH 3/3 ĐÃ HẾT — KHÔNG CHẠY ATTEMPT THỨ 4.**
  Ngân sách prereg của poller là **tối đa 3 attempt/đợt**, và poller đã thoát exit 11 lúc 04:16:16Z ("DA HET 3 ATTEMPT/DT, khong co luot hop le").
  Chạy attempt thứ 4 sẽ phá ngân sách prereg — tiền lệ đợt 222/224 (cùng tình huống 0/1, hết 3/3) T4 đóng 0/1, không chạy thêm.
  T4 KHÔNG chạy attempt mới; T10/parent phán chuỗi 0 lượt hợp lệ (đề xuất: lặp lại lần thứ 9, #84→#92).
- **F-225-T4-3 — att2 B2 VI PHẠM, nguồn tải KHÔNG xác định được từ dữ liệu T4.**
  att2 load1 max 4,71 @04:08:47–04:08:51Z (3 mẫu liên tiếp; pass 20 mean 4,42 — đúng lúc JSON 20/20 vừa ghi xong 04:08:46Z).
  ps-before/after chỉ thấy vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run, pid 12863) + vòng chờ ghi LIMITS của T5 (sleep 5 s/lần, nhẹ) — không có ffmpeg/chrome/node-test của luồng khác trong snapshot; B2 phần ps-before/after kiểm tay: không có process phân tích năng lượng khác.
  Khác F-222-T4-4 (đợt 222 xác định được ffmpeg P1 100% lúc spike max): đợt này T4 KHÔNG quy được tải cho một luồng cụ thể — tải leo đều theo pass phù hợp việc nặng đồng thời của các luồng khác trên cùng VM (P1/P2/P3 vẫn đang chạy trong lúc att2 đo), nhưng snapshot tức thời không bắt được.
  T10/parent có thể đối chiếu log các luồng khác để xác định nguồn tải; T4 chỉ ghi quan sát.
- **F-225-T4-4 — HAI lượt SẠCH TẢI đầy đủ 20/20 mà median vẫn >60 — bằng chứng mới cho câu hỏi ngưỡng (F-224-T4-7).**
  att1: LOP B ĐẠT 5/5, load1 max 3,23, median 70,0. att3: LOP B ĐẠT 5/5, load1 max 2,01 (phẳng cả lượt), median 65,0.
  Đây là lần đầu một đợt có HAI lượt sạch-tải đầy đủ đều vượt 60 (đợt 222: 2 lượt sạch 64,0/65,0; đợt 224: chỉ có att2 partial 65,0 sạch — không tính làm điểm dữ liệu đầy đủ).
  Mẫu tích lũy: các median sạch-tải đầy đủ gần đây đều >60 (64,0 / 65,0 / 70,0 / 65,0) trong khi chuỗi median hợp lệ đứng vẫn ≤60 (max 60,0, mean 47,8818). Hai khả năng: (a) ngưỡng 60 ms quá chặt với trạng thái máy hiện tại (tải nền cao kéo dài — load5 trung bình phiên ~3–5); (b) tickCost có thành phần chậm không phụ thuộc tải đo được.
  T4 KHÔNG đề xuất đổi ngưỡng (chỉ parent đổi) và KHÔNG dùng hai lượt này làm điểm dữ liệu hợp lệ — chỉ ghi bằng chứng để T10/parent theo dõi các đợt sau. Giữ ngưỡng 60 ms.
- **F-225-T4-5 — probe lặng ~117–118 s att1/att2/att3** (xem §2; lần thứ 12 mẫu này lặp theo đợt).
- **F-225-T4-6 — lag5 1 EVENT ở att2, lag max +17f — lớn nhất từng ghi (xem §4).**
  Đợt 221: 1 event ở att1; đợt 222: 1 event ở att2; đợt 224: 1 event ở att1 (max +5f); đợt 225: 1 event ở att2 (max +17f, 8 occ, seq 238–242). Đợt 218/219/220: 0 event; đợt 223: không có T4. Khối chính `skippedLatest=1` của att2 vẫn 0 occ ≥5f — chuỗi labellag (b) KHÔNG đứt. T4 ghi để T10/parent theo dõi.
- **F-225-T4-7 — (c2) chỉ 1 seq đợt này; sổ đề xuất KHÔNG thăng cấp; `valid_rounds_p3`=49 không phải số lượt hợp lệ** (xem §3).
- **F-225-T4-8 — GAP đổi md5 giữa đợt do append §152 HỢP PHÁP + MEMORY.md bị cắt.**
  GAP 31b740e3 → da0ecc2e lúc 03:43:37Z: T01-225 append §152 (đợt 224) — T4 diff-verified với bản sao `/tmp/gap-restored.md` (31b740e3): chỉ thêm 21 dòng (2887–2907), §150/§151 byte-identical. Đây KHÔNG phải lật nguồn; T4 tiếp tục đo, không dừng (đúng cập nhật nguồn của parent 04:0xZ: GAP đúng từ giờ = da0ecc2e; 5 aggregate không đổi).
  MEMORY.md bị cắt lúc ~03:54Z (33.945 B → 15.579 B: mất 5 mục đợt 219–223; mục đợt 224 viết lại theo narrative B — gọi aggregate-224 bản parent là 64.039 B / `306a214b`, "parent-224 = 255", ENOSPC 70 → 71 — TẤT CẢ trái với §14.2-224 trên đĩa mà T4 đã xác minh). MEMORY.md KHÔNG phải nguồn quyết của T4; T4 KHÔNG khôi phục MEMORY.md (không thuộc nhiệm vụ T4); ghi làm bằng chứng để parent/T10 xử lý.
- **F-225-T4-9 — T9-225 CHƯA ĐÓNG lúc T4 đóng (04:36Z); B2 #36 + live-check #44 + chuỗi birefnet xem LIMITS T9-225.**
  P3/P4/T8-225 cũng CHƯA ĐÓNG lúc T4 đóng. T9-method cross-check cho quét mtime (§7) chưa có — T9 đối chiếu khi đóng.
- **F-225-T4-10 — REBOOT #169 → #170 GIỮA LÚC MỞ ĐỢT (03:19:50Z) — T4 phát hiện độc lập lúc setup.**
  Boot #169 chết ~03:19:50Z (sống 7.271 s = 2h01m11s); boot #170 MỚI: btime 1796095190 = 03:19:50Z 01/12/2026, boot_id `460e2ba4-6d7e-4370-bf6e-b16fb752265e`.
  Bằng chứng độc lập (T4, 03:25Z): uptime -s = 2026-12-01 03:19:50; /proc/stat btime 1796095190; /proc/sys/kernel/random/boot_id 460e2ba4-…; khớp survey 12 nguồn của T01-225 (GAP §152).
  Hệ quả: brief giao T4 ghi "đo yên #92 trên boot #169" đã LỖI THỜI lúc giao (parent cập nhật 03:25Z: đo trên boot hiện tại #170 — T4 làm theo). Đo yên #92 (04:02–04:16Z) HOÀN TOÀN trên #170 — không bị ảnh hưởng (reboot xảy ra trước khi polling bắt đầu 13 phút).
  (m) #168/#169 FINAL + ENOSPC #168/#169 FINAL: thuộc T2-225 (theo (e)-223/T7-224 — số thô #168 44.255/44.373/44.473 đã có; số thô #169 thuộc T2-225). POSTBOOT #170 CÓ cờ (03:51:51Z). T10/parent phán.
- **F-225-T4-11 — chờ gate mở lần đầu ~29m41s — dài nhất từ trước tới nay (xem §7).**
  Nguyên nhân cộng dồn: repair apt (03:36–03:54Z) + postboot chưa có cờ tới 03:51Z + load5 >2 tới 04:02:37Z + cờ DECODE tới ~03:44Z. Poller chờ đúng luật (không chạy attempt khi gate chưa đủ); ngân sách thời gian vẫn đủ cho 3 attempt trước hạn cắt poller 04:30Z (attempt cuối xong 04:16:16Z).
  Poll test ghi đúng hạn cắt 04:30Z (không lặp F-220-T4-9/F-221-T4-10). Kiểm tra file bắt buộc ĐẠT lúc setup + trước mỗi attempt (quyết đợt 158).
- **F-225-T4-12 — khóa vite của CHÍNH T4 RELEASED trong CẢ 3 cửa** (bằng chứng nội dung, quét mtime chỉ bắt được W1c):
  W1a RELEASED 04:06:24Z (giữ 227 s), W1b RELEASED 04:10:46Z (giữ 220 s), W1c RELEASED 04:15:41Z (giữ 217 s);
  TICKET+ACQUIRED mỗi lần NGAY TRƯỚC khi cửa mở (04:02:37/38Z, 04:07:06Z, 04:12:04Z — ngoài cửa).
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. T4 đề xuất KHÔNG tính.
- **F-225-T4-13 — nhãn cũ trong script sao chép (chỉ là nhãn cũ — số liệu đã xác minh đúng).**
  `stats-225.py` in tiêu đề "script stats-224.py" (docstring chưa đổi token); `build-median-chain-225.py` in ghi chú gap "P3' 60 (dot 215) + 0 luot hop le dot 224" (chưa đổi 224→225). Số liệu đầu ra đã đối chiếu trực tiếp với file gốc (median-chain-225.json: n=55, mean 47,8818; stats: 44 poll) — nhãn cũ không ảnh hưởng số liệu. T4 ghi để đợt sau đổi token cho sạch.
- **F-225-T4-14 — check-only postboot ghi log trong cửa DECODE (3 lần) — T4 TỰ BÁO (xem §7).**
  Poller chạy check-only ở poll #5 (03:36Z), #9 (03:39Z), #13 (03:42Z) — cả ba lúc decode-flag=1 — ghi 3 file `postboot-t4-225-gate0wait-{5,9,13}.log` mà không kiểm marker DECODE trước (script poller viết trước luật DECODE).
  GHI CHÚ LÚC ĐÓNG: cờ DECODE xuất hiện LẠI sau kiểm 04:23Z — lần đóng đầu của T4 (~04:29Z) bị chặn đúng luật vì cờ đang có; kiểm lại 04:35:11Z cờ đã gỡ (cửa thứ hai này không chồng với attempt nào — attempt cuối đóng 04:15:41Z; T4 không xác định được luồng nào giơ cờ — P3-225 chưa đóng lúc T4 đóng, xem LIMITS P3-225).
  Đề xuất của T4: parent/T10 xác nhận bookkeeping của poller được miễn (cùng lớp với poll-t4.log — poller PHẢI log trong lúc chờ DECODE gỡ) + sửa poller để bỏ qua check-only khi DECODE đang bật (phòng thủ). T4 KHÔNG tự phán vi phạm — chờ parent/T10 phán.

- **F-224-T56-3 (đợt trước — nhắc lại để T10 đối chiếu chuỗi):** (d)-224 phán KHÔNG tính vi phạm → chuỗi 0 vi phạm W1 0 → 1. Xem F-225-T4-1 để biết chuỗi đợt này có đứt hay không (chờ T10/parent phán).

### Hệ quả cho T10 / parent

- (a) **Yên #92 0/1 HỢP LỆ.** Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 9 (#84→#85→#86→#87→#88→#89→#90→#91→#92). Ngân sách 3/3.
- (b) **P3' GIỮ 60 lượt; sổ distinct-seq KHÔNG thăng cấp** (sổ att3-215 vẫn là cơ sở đợt 226; sổ đề xuất 158/161 distinct đã ghi, chờ T10/parent phán thăng cấp); **chuỗi median GIỮ n=55 (mean 47,8818).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 att2 1 event MỚI (max +17f — lớn nhất từng ghi; F-225-T4-6), att1/att3 0 event.
- (d) T9-225 cần xác nhận B2 #36 + live-check #44 + chuỗi birefnet; P3/P4/T8-225 chưa đóng lúc T4 đóng. Reboot #170 (03:19:50Z — xem F-225-T4-10): (m) #168/#169 FINAL thuộc T2-225; watcher-225 + POSTBOOT #170 đã có (T56-225).
- (e) Hệ quả F-214-T4-3(i) KHÔNG ÁP DỤNG đợt này (không attempt nào wedged — cả 3 đều 20/20 exit 0; ngược với đợt 224).
- (f) **W1: T4 ghi 2 nhóm sự kiện chờ phán — F-225-T4-1 (P1/T5/T2 ghi 4 file trong W1a; đề xuất KHÔNG tính theo tiền lệ (d)-224, nhưng cảnh báo đợt 225 có thể đổi phán) + F-225-T4-14 (check-only của chính poller T4 trong cửa DECODE; đề xuất miễn bookkeeping + sửa poller);**
  F-225-T4-12 (vite-lock của chính T4) + log daemon: T4 khuyến nghị không tính;
  P3/P4/T8/T9 W1 chờ tự báo (T2 đã đóng 04:10Z — T2 tự báo xem LIMITS T2-225).
- (g) §14.2-224 trên đĩa là bản parent (59.224 B / `b9a1833b`) — T10-225 dùng bản này làm nguồn quyết (brief + kiểm đĩa 03:25Z/04:05Z/04:23Z đều khớp; GAP §152 append hợp pháp 03:43Z — xem F-225-T4-8). MEMORY.md bị cắt 03:54Z — không phải nguồn quyết, T4 không khôi phục.
- (h) Chuỗi 0 lượt hợp lệ lặp lại lần 9 — chân yên của FULL PASS đợt 225 KHÔNG ĐẠT.
- (i) **(q) đợt 225 (tính từ aggregate-224 BẢN PARENT 59.224 B / `b9a1833b`, theo §14.2 (q)-224 bản parent + GAP §152 — KHÔNG dùng số lượt cron): parent-224 = 254; T10-225 trước 254 → sau 255; điều phối-225 = 256; parent-225 trước 256 → sau 257.** (Chuỗi ENOSPC dùng 71 → 72 theo (d)-224 bản parent.)
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round225-t4/`):
  `poll-wait-t4-225.sh` md5 `24fe31e8999bf3485590a3dd48f7376b`,
  `run-attempt-225.sh` md5 `3f5635b4a2f1a435eaa65a0ed4d19b91`,
  `run-analyzers-225.sh` md5 `8a8d20bce799c3501a8df022c7516c24`,
  `distinct-seq-225.py` md5 `6345f2a85f274f5318e5cc0c615b9c97`.
  KHÔNG stage: `stats-225.py`, `build-median-chain-225.py`, `median-chain-225.json`, `check-classb-t4.sh`, `check-files-225.sh`, `t4-attempt-inner.sh`,
  `scan-windows-225.py`, `scan-windows-225-outer.py` — file làm việc trong `hidden_files/round225-t4/` (`median-chain-225.json` là danh sách đầy đủ 55 median đã xác minh;
  sổ đề xuất att3 vẫn là đề xuất, chưa thăng cấp). Không stage lại probe/b.json (byte-identical với đợt 221/222/224,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb/check-files chỉ đổi token 224→225.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round225-t4.txt`.

## Phụ lục A — số liệu poll (stats-225.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 03:32:01Z, boot 460e2ba4; RAM 3.914 MB; load1<2 0/1, load5<2 0/1;
  gate0 khong-dat=1 (cờ T5-225 chưa có — POSTBOOT #170 poll1 PASS 03:51:51Z; check-only FAIL vì thiếu lib); lock không=1; dpkg 2→2. Blockers=1 (vite preview :5193 của T8-225).
- **Instance 2 (poller thật):** 43 poll, 03:32:56–04:12:03Z, boot 460e2ba4;
  RAM min 1.923 max 5.742, ≥1024 43/43, 500–1023 0/43, <500 0/43; load1<2 14/43, load5<2 3/43, blockers>0 3, apt>0 21;
  gate0 T5=18, khong-dat=25; lock không=43; dpkg 2→786.
- **Tổng poll thật: 44;** RAM min 1.923 max 5.742; ≥1024 44/44; <500 0/44.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 3/44 (#40 04:02:37Z — mở W1a; #41 04:07:05Z — mở W1b; #43 04:12:03Z — mở W1c).
  (Poll test không đủ load1<2 nên không tính vào 3 poll đủ điều kiện tải.)

## Verdict (đóng cờ)

- **Yên #92: 0/1 HỢP LỆ (hết ngân sách 3/3).**
  Att1 (#170): 20/20 exit 0, median 70,0 ms, LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì median >60 — lượt sạch tải đầy đủ đầu tiên vượt 60).
  Att2 (#170): 20/20 exit 0, median 69,0 ms, LOP B VI PHẠM (B2: load1 max 4,71 — nguồn tải không xác định được từ dữ liệu T4).
  Att3 (#170): 20/20 exit 0, median 65,0 ms, LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì median >60 — lượt sạch tải thứ hai trong đợt vượt 60; load1 max chỉ 2,01).
- Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 9 (#84→#85→#86→#87→#88→#89→#90→#91→#92). P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean 47,8818 (gap 5 lượt lịch sử KHÔNG ĐỔI).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 att2 1 event MỚI (max +17f — lớn nhất từng ghi; F-225-T4-6), att1/att3 0 event.
- W1: 2 nhóm sự kiện chờ parent/T10 phán — F-225-T4-1 (P1/T5/T2 ghi 4 file trong W1a; T4 đề xuất KHÔNG tính theo tiền lệ (d)-224, nhưng cảnh báo đợt 225 có thể đổi phán) + F-225-T4-14 (check-only của chính poller T4 trong cửa DECODE; T4 đề xuất miễn bookkeeping + sửa poller);
  F-225-T4-12 (vite-lock của chính T4) + log daemon: T4 khuyến nghị không tính;
  P3/P4/T8/T9 W1 chờ tự báo (T2 đã đóng 04:10Z).
- F-225-T4-2 (ngân sách 3/3 đã hết — không chạy attempt thứ 4; tiền lệ đợt 222/224) + F-225-T4-3 (att2 B2 vi phạm, nguồn tải không xác định được) + F-225-T4-4 (hai lượt sạch tải đầy đủ median >60 — bằng chứng mới cho câu hỏi ngưỡng; giữ ngưỡng 60 ms) + F-225-T4-5 (probe lặng lần thứ 12) + F-225-T4-6 (lag5 event att2 max +17f) + F-225-T4-7 (sổ đề xuất 158/161 — không thăng cấp; valid_rounds 49 không phải số lượt hợp lệ) + F-225-T4-8 (GAP §152 append hợp pháp + MEMORY.md bị cắt 03:54Z — không phải nguồn quyết) + F-225-T4-9 (T9-225 chưa đóng) + F-225-T4-10 (reboot #169→#170 giữa lúc mở đợt) + F-225-T4-11 (chờ gate mở lần đầu ~29m41s — dài nhất từ trước tới nay) + F-225-T4-12 (vite-lock của chính T4 — miễn) + F-225-T4-13 (nhãn cũ trong script sao chép — chỉ là nhãn cũ, không ảnh hưởng số liệu) + F-225-T4-14 (check-only trong cửa DECODE — T4 tự báo).
