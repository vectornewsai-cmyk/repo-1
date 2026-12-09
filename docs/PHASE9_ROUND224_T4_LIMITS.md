# PHASE9_ROUND224_T4_LIMITS.md — T4 đợt 224 (yên #91 trên boot #168)

T4 đợt 224 — luồng YÊN: đo yên #91 + gate W1. Editing Core — Audio Mixer, đợt thứ 34 theo hướng mới.
Đợt 224 mở trên boot #168 (run 237); yên #91 đo HOÀN TOÀN trên boot #168.
Hạn cờ ~02:00Z, hạn cứng 02:35:51Z 01/12/2026. T4 đóng cờ 01:38Z (lần 2 — LIMITS viết trên boot #169 từ dữ liệu T4 gốc đã đo xong lúc 01:26Z; các attempt chạy trên #168; .done/paths giữ lại tới 01:38Z vì cờ DECODE-MEASURING — xem F-224-T4-13).
T4 gốc chạy đủ 3 attempt 00:17–00:38Z rồi DỪNG lúc ~01:00Z khi chuẩn bị viết LIMITS (sóng viết lại 00:50:06Z);
T4 lần 2 xác minh lại toàn bộ dữ liệu gốc trên đĩa (attempt-done, JSON, analyzer, chain log, poll log) rồi viết LIMITS này —
KHÔNG đo lại, KHÔNG chạy attempt thứ 4 (xem F-224-T4-2).

## §1. Verdict — KHÔNG ĐẠT: yên #91 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #91: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách 3/3 đã dùng hết. Poller thoát 00:38:09Z (exit 11 — hết ngân sách, không có lượt hợp lệ).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 8: #84 → #85 → #86 → #87 → #88 → #89 → #90 → #91.** Lần hợp lệ gần nhất: #83 (đợt 215, attempt3, median 53,0 ms).
- Att1 median 64,0 ms + LOP B VI PHẠM (B2 — load1 max 4,07); att2 chỉ 10/20 pass, exit 3 (trang wedged, pass-timeout) — LOP B ĐẠT 5/5 nhưng KHÔNG hoàn thành; att3 median 62,0 ms + LOP B VI PHẠM (B2 — load1 max 4,90).
  Không attempt nào vừa hoàn thành 20/20 vừa LOP B ĐẠT vừa median ≤60 — cả ba điều kiện đều thiếu ít nhất một.
- P3' GIỮ 60 lượt (§3). Chuỗi median GIỮ n=55, mean 47,8818 (§4). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5: att1 1 EVENT MỚI (F-224-T4-10), att2/att3 0 event.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212; mọi poll đều `tree=YES`.
- **Chân yên của FULL PASS đợt 224: KHÔNG ĐẠT (0/1).**
- T9-224 CHƯA ĐÓNG lúc T4 đóng — B2 #34 / live-check #42 / chuỗi birefnet xem LIMITS T9-224 (§5).

## §2. Ba attempt (cả 3 trên boot #168 — btime 1796080681 = 23:18:01Z 30/11, boot_id `c71cef72-b6db-40f1-8503-5f3dd83f183b`)

| Attempt | Cửa W1 (marker) | JSON 20/20 → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 00:24:37–00:28:22Z | 00:26:18Z → 00:28:14Z | 20/20, exit 0 | 64,0 ms (n=487; p90 90,0; max 154; min 31; hậu flip 64,0) | VI PHẠM (B2) |
| att2 | W1b 00:28:57–00:33:28Z | — (dừng ở pass 11) → inner-end 00:33:23Z | 10/20, exit 3 | 65,0 ms (n=241 partial; p90 91,0; max 172; min 31; hậu flip 65,0) | ĐẠT 5/5 |
| att3 | W1c 00:34:03–00:37:38Z | 00:35:35Z → 00:37:32Z | 20/20, exit 0 | 62,0 ms (n=485; p90 88,0; max 201; min 31; hậu flip 60,0) | VI PHẠM (B2) |

- **att1 (W1a, gate poll #9 00:24:35Z: load1 0,60, load5 0,94, RAM 1.914 MB, gate0=T5, postboot_exit=0, apt=0, dpkg 786).**
  LOP B VI PHẠM: B2 load1 max 4,07 > 4 (sampler n=106, RAM min 1.184 MB, 0/106 mẫu <500, 0/106 mẫu <1.024; max lúc 00:26:17Z); B1 ĐẠT (load5 lúc kết thúc 1,56 ≤ 2,5); B3/B4/B5 ĐẠT (không reboot trong lúc đo; dpkg delta 0; RAM min 1.184 MB).
  JSON 2.748.445 B. Load1 trung bình theo pass: 0,71 → 3,96, TĂNG DẦN (p1–p12: 0,37–0,71; p13–p20: 0,69–3,96); median theo pass 44,0–82,0 — chỉ 2/20 pass <60 (p6 44,0; p9 58,0); r=+0,49/−0,45.
  Nguồn tải (xem F-224-T4-3): KHÔNG xác định được process cụ thể — ps-before/after chỉ có vite của chính T4 + `home-assistant ensure`; không có ffmpeg/chrome/node-test của luồng khác trong snapshot; tải leo đều theo pass, phù hợp việc nặng đồng thời của các luồng khác trên cùng VM nhưng không quy được cho một process từ dữ liệu T4.
  (c2) 3 seq distinct [103, 261, 280] (xem §3). Wallbands median theo pass: 63,5 (0–20k) / 62,0 (20–32k) / 63,0 (32–45k) / 63,0 (45–62k) / 68,0 (62–70k) / 68,0 (70–80k). F6' ĐÓNG (100% pixel-verified, 74/74 tick). Labellag (b) max 4f (n=148), 0 occ ≥5f. Lag5 1 EVENT (xem F-224-T4-10).
- **att2 (W1b, gate poll #10 00:28:54Z: load1 1,21, load5 1,49, RAM 3.441 MB, gate0=T5).**
  **KHÔNG HOÀN THÀNH: pass 11 timeout sau 120.000 ms wall-clock (kẹt rAF/renderer, trang wedged)** — 00:31:52Z; cả 3 lần fetch partial sau đó đều timeout 30 s (tickCost giữ n=241, blendTick giữ n=195, c2DrawLog giữ n=466); partial JSON đã ghi 10/20 pass, thoát 3 (xem F-224-T4-4).
  LOP B ĐẠT 5/5: sampler n=132, load1 max 2,91, RAM min 2.089 MB (0/132 mẫu <1.024), load5 lúc kết thúc 1,24.
  JSON partial 1.337.884 B. Load1 trung bình theo pass: 1,99–2,73, CAO ĐỀU cả lượt (không leo như att1/att3); median theo pass 59,0–74,0 — chỉ 1/10 pass <60 (p9 59,0); r=−0,27/+0,29.
  **KHÔNG HỢP LỆ vì exit=3 (không hoàn thành) và median 65,0 > 60** (luật F-146-T4-1) — dù LOP B sạch.
  (c2)=0 — không có seq để kiểm P3'. F6' CHƯA ĐỦ MẪU (18 tick <30) — vẫn mở. Labellag (b) max 3f (n=36), 0 occ ≥5f. Lag5 0. Wallbands median theo pass: 69,0 (0–20k) / 63,5 (20–32k) / 62,0 (32–45k) / 65,0 (45–62k); 62–80k n=0.
- **att3 (W1c, gate poll #11 00:34:00Z: load1 1,29, load5 1,31, RAM 3.484 MB, gate0=T5).**
  LOP B VI PHẠM: B2 load1 max 4,90 > 4 (sampler n=103, RAM min 2.136 MB, 0/103 mẫu <1.024; max lúc 00:35:33Z); B1 ĐẠT (load5 lúc kết thúc 1,71); B3/B4/B5 ĐẠT (không reboot; dpkg delta 0; RAM min 2.136 MB).
  JSON 2.667.370 B. Load1 trung bình theo pass: 1,84 → 4,90, TĂNG DẦN ĐỀU suốt 20 pass (p1 1,84 → p20 4,90); median theo pass 50,5–69,5 — 7/20 pass <60 (p7 50,5; p10 55,0; p12 57,0; p15 57,0; p16 57,0; p19 58,0; p20 57,0); r=−0,20/+0,17.
  **KHÔNG HỢP LỆ vì LOP B vi phạm và median 62,0 > 60** (hậu flip 60,0 — đúng ngưỡng nhưng median toàn lượt vượt).
  Nguồn tải (xem F-224-T4-3): như att1 — không xác định được process cụ thể từ snapshot.
  (c2) 2 seq [116, 147], cả hai DAT (xem §3). Wallbands median theo pass: 66,0 (0–20k) / 67,5 (20–32k) / 63,0 (32–45k) / 59,0 (45–62k) / 61,0 (62–70k) / 64,0 (70–80k). F6' ĐÓNG (100%, 65/65 tick). Labellag (b) max 4f (n=130), 0 occ ≥5f. Lag5 0.
- **F-224-T4-6 — probe lặng ~116 s att1 / ~117 s att3** (JSON 20/20 → inner-end: att1 00:26:18Z → 00:28:14Z = 116 s; att3 00:35:35Z → 00:37:32Z = 117 s). Lần thứ 11 mẫu này lặp theo đợt (F-213/214/215/216/217/218/219/220/221/222/224). Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch.

## §3. (c2) + P3' — GIỮ 60 lượt (KHÔNG thăng cấp sổ)

- **(c2): att1 3 seq distinct [103, 261, 280]; att2 0 seq; att3 2 seq [116, 147].**
- **att1 seq 103: KHÔNG DAT** (stall_truoc=1 < 2; covered 2 dòng trùng trong c2DrawLog, delta −25 ms).
  **att1 seq 261: DAT** (stall_truoc=2 ≥ 2; covered 1/1, delta −23 ms).
  **att1 seq 280: DAT** (stall_truoc=3 ≥ 2; covered 1/1, delta −23 ms).
  P1 att1: **DUNG** (4/4 seq gần run-end, baseline 87/289 = 0,3010, p=0,0082); P3-A1 att1: **SAI** (2/4 đóng băng-tại-tick [261, 280], baseline 89/288 = 0,3090, p=0,3643); P7: **DUNG** (làm yếu desync — tre ≥+1f: 0 entry).
  P3' att1: 2/4 seq stall≥2 — P3' KHÔNG DAT tròn (seq 103 lặp 2 lần trong stall log — cùng một seq, tính 1 lần ở distinct).
- **att3 seq 116: DAT** (stall_truoc=2 ≥ 2; covered 1/1, delta −23 ms).
  **att3 seq 147: DAT** (stall_truoc=4 ≥ 2; covered 1/1, delta −26 ms).
  P1 att3: **YẾU** (2/2 seq gần run-end, baseline 63/280 = 0,2250, p=0,0506 — n=2 < 3, p ≥ 0,01); P3-A1 att3: **YẾU** (2/2 đóng băng-tại-tick [116, 147], baseline 79/279 = 0,2832, p=0,0802); P7: **DUNG** (làm yếu desync — tre ≥+1f: 0 entry).
  P3' att3: 2/2 seq stall≥2 — P3' DAT.
- **P3' GIỮ 60 lượt** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct-seq, P7 158/158).
  Sổ cơ sở vẫn là `distinct-seq-ledger-215-proposed-att3.json` (157/160 distinct, occ 222/236, valid_rounds_p3 48).
  Sổ đề xuất mới đã ghi nhưng **KHÔNG THĂNG CẤP**: `distinct-seq-ledger-224-proposed-att1.json` (162 distinct / 158 dat, occ 224/240 — cộng seq 103 vào seen_c2, seq 280 vào seen_dat; seq 261 đã có trong sổ cơ sở từ đợt trước) và `distinct-seq-ledger-224-proposed.json` (164 distinct / 160 dat, occ 226/242 — cộng thêm seq 116 + 147).
  Lý do không thăng cấp: P3' chỉ đếm các lượt HỢP LỆ thuộc kỷ stall — đợt 224 KHÔNG có lượt hợp lệ nào, nên các seq chỉ ghi nhận quan sát, chưa tính vào P3'. T10/parent phán việc thăng cấp.
  LƯU Ý (F-224-T4-8): hai sổ đề xuất ghi `valid_rounds_p3` 49 (att1) / 50 (cộng att3) — đây là số lượt-chạy-đóng-góp của script distinct-seq, KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng vẫn là 48 (sổ cơ sở). Không trích 49/50 làm số lượt hợp lệ.

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=55 lượt, mean 47,8818 (verified_core), min 39,0, max 60,0, 0 lượt vượt 60 — KHÔNG ĐỔI so với đợt 222.**
  Ghi chú hai mean: strict-valid 44 lượt có mean 47,8636; verified_core 55 lượt (44 strict-valid + 11 lượt kỷ P 128–138) có mean 47,8818 — hai con số khác nhau là đúng, không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round224-t4/median-chain-224.json`
  (177 attempt quét (+3 so với 174 đợt 222); strict-valid 44; verified_core 55, mean 47,8818; entries đợt 224: att1 64,0 exit 0 lopb False invalid; att2 65,0 exit 3 lopb True invalid (exit=3; median>60); att3 62,0 exit 0 lopb False invalid).
  Gap với 60 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-224.py` (range tới đợt 224, 128–224).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f cả 3 attempt trong khối `skippedLatest=1`
  (att1 max 4f n=148; att2 max 3f n=36; att3 max 4f n=130).
  Khối đối chứng `skippedLatest=0`: att1 2 occ ≥5f (chính là event lag5 F-224-T4-10); att2 0 occ ≥5f (max 3f, n=148); att3 0 occ ≥5f (max 4f, n=430).
  T2-224 LIMITS chưa có lúc T4 đóng nên T4 chỉ ghi đề xuất (cùng mẫu đợt 216/217/218/219/220/221/222).
- **Lag5: att1 1 EVENT; att2 0; att3 0.** Event att1: 2 occ, seq 102–103, M=[59], tBlend 34009–34098 (89 ms), presented 57→59, label 54→54, lag max +5f (~167 ms); flip wallMs=31063 (event ~3 s sau flip). Đợt thứ 3 liên tiếp có lag5 event (đợt 221: 1 event ở att1; đợt 222: 1 event ở att2; đợt 224: 1 event ở att1 — đợt 223 không có T4). Khối chính `skippedLatest=1` của att1 vẫn 0 occ ≥5f (max 4f, n=148) — chuỗi labellag (b) 0 occ KHÔNG đứt. T4 ghi để T10/parent theo dõi (lag5 không nằm trong luật verdict yên — chỉ theo dõi).

## §5. B2 + live-check — T9-224 CHƯA ĐÓNG (F-224-T4-9)

- **T9-224 CHƯA ĐÓNG lúc T4 đóng (01:26Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-224.**
  Daemon T9-224 vẫn chạy lúc T4 đóng (`b2-spikes.log` + `ram-sampler.log` đang cập nhật; spike đầu tiên trong log 00:44:24Z load1 9,39 — SAU khi W1c đóng).
- **Số liệu đối chiếu từ phía T4 (đếm lại từ spike log của T9, chỉ dùng làm đối chiếu):**
  Trong cửa: W1a 0 spike, W1b 0 spike, W1c 0 spike
  — max load1 theo sampler T4 (4,07 / 2,91 / 4,90) đều dưới ngưỡng ghi spike của T9 (spike đầu tiên 00:44:24Z load1 9,39).
  `ram-sampler.log`: mẫu trong mỗi cửa (log daemon, miễn theo (p2)).
- Top process trong các cửa (theo ps-before/after của T4 — snapshot tức thời, không phải top lúc spike vì không có spike):
  W1a — chỉ vite của chính T4 + `home-assistant ensure`; không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1b — như W1a (chỉ vite T4 + home-assistant).
  W1c — như W1a/W1b.
  (Khác đợt 222: đợt này không có spike nào trong cửa nên không có bảng top-lúc-spike-max để đối chiếu.)
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-224.
- P3/P4/T2/T8/T9-224 cũng CHƯA ĐÓNG lúc T4 đóng (xem §8 (d)); P1/P2/T01/T5/T56/T7-224 đã đóng.

## §6. GST / apt / postboot — boot #168

- **Boot #168** (btime 1796080681 = 23:18:01Z 30/11; boot_id `c71cef72-b6db-40f1-8503-5f3dd83f183b`):
  **XÁC NHẬN 11/11 nguồn** (T01-224 survey tươi — xem LIMITS T01-224; T01-224 lần 3 kiểm lại 3 điểm neo — uptime -s, /proc/stat btime, boot_id — KHỚP TỪNG SỐ lúc kiểm 01:16Z; reboot #169 xảy ra 01:18:39Z SAU đó — xem F-224-T4-12).
  Replay EARLY-REPAIR (T56-224): dpkg.log 2 → 786 dòng (đóng băng 00:22:57Z); repair 106 gói mới + 3 nâng cấp (theo POSTBOOT #168, poll1 PASS 00:22:58Z);
  POSTBOOT #168 CÓ cờ (T56-224 watcher, early-repair; T4 check-only độc lập — gate0 lúc poll là T5 từ 00:23:05Z).
  **#167** (chết ~23:18:01Z, sống 7.215 s): POSTBOOT CÓ cờ; verdict replay #167 = **CHẠY THẬT** (T5-224 — verdict chính thức theo (o)-223; xem LIMITS T5-224 §3).
  **#166**: XÁC NHẬN đứng (phán (j)-223); **#165**: XÁC NHẬN đứng (phán (j)-223).
  **Boot #169 MỚI** (btime 1796087919 = 01:18:39Z 01/12/2026; boot_id `07f147c2-18bc-4860-928d-f5b082625dc4`): #168 chết ~01:18:39Z (sống 7.238 s); T4 lần 2 xác minh độc lập 01:34:44Z (uptime -s, btime, boot_id — khớp log driver P3-224). Watcher-224 (pid 20059) chết theo #168. POSTBOOT #169 chưa xác định (T5/T56-225); (m) #168 FINAL thuộc T2-225.
  Verdict replay #168 thuộc T5-225 (T5-224 chỉ quan sát live — #168 REPAIR theo quan sát, verdict chính thức đợt 225).
- dpkg.log: 2 → 786 dòng trong lúc polling (early-repair 00:20:45Z); trong cửa attempt: 786 → 786, delta 0.
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0; B4 ĐẠT cả 3 attempt).
- vite chạy được (probe 20/20 att1/att3; att2 wedged ở pass 11 — lỗi renderer, không phải lỗi vite).
- RAM (quan sát): poll min 1.914 MB (poll #9 00:24:35Z); poll max 3.922 MB (poll test 00:17:40Z).
  RAM min theo attempt: att1 1.184 MB → att2 2.089 MB → att3 2.136 MB (cả ba: 0 mẫu <1.024 — không có cảnh báo nào; chuỗi E-247 xem T9-224; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-224.py — `hidden_files/round224-t4/poll-t4.log`)

- Tổng **12 poll thật** (1 preflight + 11 instance thật), 00:17:40–00:34:00Z, boot c71cef72 duy nhất (không reboot giữa lúc polling — reboot #167→#168 xảy ra TRƯỚC khi polling bắt đầu).
  RAM 1.914–3.922 MB (≥1024: 12/12; <500: 0/12); load1<2 11/12 (poll test ≥2); load5<2 12/12; blockers (comm-based) >0 0 poll; apt>0 3 poll;
  gate0 T5=5 (poll #7–#11) + T4-check-only=0 (test poll gate0 khong-dat — cờ T5-224 chưa có lúc test); lock không=12; dpkg 2→786.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 11/12** —
  #7 00:23:05Z, #8 00:23:50Z, #9 00:24:35Z (mở W1a), #10 00:28:54Z (mở W1b), #11 00:34:00Z (mở W1c) + 6 poll đầu (#1–#6, trước khi cờ T5 có/apt còn chạy — xem dưới).
  Chỉ 3 poll trong 11 poll đủ điều kiện tải mới mở được cửa — 8 poll còn lại bị chặn bởi cờ/postboot/apt (xem dưới).
- Chờ gate mở lần đầu: ~6m02s (poll #1 00:18:33Z → #9 00:24:35Z) — chờ T56 early-repair apt xong (apt>0 ở poll #4–#6, 00:20:49–00:22:20Z) + chờ postboot_exit=0 (poll #7/#8 gate0=T5 nhưng postboot_exit=1, pb_age 2x/3x45s; poll #9 postboot_exit=0 mới mở cửa).
- Chờ gate giữa att1 và att2: ~32s (W1a đóng ngoài 00:28:22Z → gate #10 00:28:54Z, poll ngay sau khi poller quay lại — quyết-149-h).
- Chờ gate giữa att2 và att3: ~32s (W1b đóng ngoài 00:33:28Z → gate #11 00:34:00Z).
- Blockers>0 ở 0 poll (comm-based); legacy=1 ở poll #8 duy nhất (00:23:50Z — bộ đếm legacy cũ, không dùng làm verdict).
- **F-224-T4-11 — poll test ghi đúng hạn cắt (không lặp F-220-T4-9/F-221-T4-10):**
  dòng TEST-start 00:17:40Z ghi đúng "deadline=2026-12-01T01:30:00Z"; `DEADLINE_S` trong script ĐÚNG là 01:30Z. Chuỗi header đã sạch từ đợt 222.

### DECODE-MEASURING trong đợt (luật (o2))

- **Không có cờ DECODE-MEASURING trong cả phiên polling (decode-flag=0 ở cả 12 poll).**
  Không có phiên S1 nào trước khi polling bắt đầu (test poll 00:17:40Z decode-flag=0).
  Poller giữ gate đóng đúng khi có lý do khác (apt/postboot — xem trên); cờ DECODE không xuất hiện lần nào nên không có lần giữ gate nào vì DECODE.
  Chuỗi DECODE riêng GIỮ 2 (không có cửa DECODE trong lúc T4 hoạt động — theo đính chính #3 của parent).
- P3-224 (luồng DECODE) chưa đóng lúc T4 đóng; T4 không trích cờ DECODE từ LIMITS P3 (chưa có) — chỉ ghi quan sát poll của mình.

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-224.py` (351.928 file mtime + 351.934 file birth-time: repo-1 + hidden_files; mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`).
Cửa dùng theo marker (mở → đóng ngoài): W1a 00:24:37–00:28:22Z, W1b 00:28:57–00:33:28Z, W1c 00:34:03–00:37:38Z.
Khe inner-end → đóng ngoài (00:28:18–00:28:22Z; 00:33:27–00:33:28Z; 00:37:35–00:37:38Z) quét riêng: 0 file cả 3 khe.

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round224-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 00:24:37–00:28:22Z | **0 file** | **5 file** — round224-parent 5 (bản cách ly bằng chứng của parent, xem F-224-T4-1) | 15 file (T4 tự ~10 + round224-parent 5) |
| W1b 00:28:57–00:33:28Z | **0 file** | **3 file** — T56 2 (F-224-T56-3) + round224-parent 1 (F-224-T4-1) | 13 file (T4 tự 10 + T56 2 + round224-parent 1) |
| W1c 00:34:03–00:37:38Z | **0 file** | **0 file** | 15 file (T4 tự, toàn bộ — gồm 5 file analyzer att2 sinh 00:34:00Z) |

- T9-method cross-check: T9-224 CHƯA ĐÓNG lúc T4 đóng nên chưa có cross-check độc lập — T4 ghi để T9 đối chiếu khi đóng (F-224-T4-9).
- Birth-time scan: W1a đúng 5 file round224-parent được TẠO trong cửa (bản cách ly bằng chứng — aggregate-223-forged-001236Z, aggregate-220/221/222-rewritten-001112Z, MEMORY-forged-001623Z); W1b đúng 2 file T56 + 1 file round224-parent (GAP-forged-79ec6127) được tạo trong cửa; W1c 0 file phi-T4 được tạo trong cửa.
- **Điểm mù quét mtime (F-214-T4-4):** `vite-lock-v2.log` append trong CẢ 3 cửa
  (RELEASED 00:28:18Z W1a + 00:33:27Z W1b + 00:37:35Z W1c) nhưng quét mtime chỉ thấy lần append cuối — đối chiếu nội dung log (F-224-T4-5).
  **Biến thể (F-224-T4-1):** các file bằng chứng của parent trong round224-parent có mtime trong W1a/W1b — đây là hành động cách ly bằng chứng của parent trong lúc mở đợt, KHÔNG phải hành động của luồng nào trong đợt 224.
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 224: 1 VI PHẠM NHẸ (F-224-T56-3 — T56 tự báo ghi nhẹ trong W1b; T4 XÁC NHẬN ĐỘC LẬP bằng mtime 00:29:03.460Z + 00:29:04.106Z, khớp từng mốc với tự báo 00:29:03–00:29:04Z).**
  KHÔNG tính: F-224-T4-1 (5+1 file bằng chứng của parent trong W1a/W1b — không phải hành động của luồng nào trong đợt 224; tiền lệ (m)-221: F-221-T4-3/T4-4 KHÔNG vi phạm),
  F-224-T4-5 (vite-lock của chính T4 trong cả 3 cửa — bookkeeping khóa đo, miễn theo tiền lệ F-218-T4-15(a)/F-215-T4-6),
  b2-spikes/ram-sampler (log daemon, miễn (p2)),
  5 file analyzer att2 sinh trong W1c (file đo của chính T4, sinh lúc 00:34:00Z ngay khi W1c mở — cùng lớp file đo của T4, không phải ghi của luồng khác).
  P1/P2 tự báo 0 vi phạm (P1 việc nặng đầu tiên 00:41:51Z; P2 lần chạy nặng đầu tiên sau khi W1c đóng 00:37:38Z — cả hai sau mọi cửa; khớp quét repo-1 = 0).
  P3/P4/T2/T8/T9 chưa đóng lúc T4 đóng — chờ tự báo khi đóng; T10 phán khi có báo cáo.

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-223 BẢN PARENT 58.614 B / md5 `33caa827c1e1ad742f2fec215445679d` (kiểm trên đĩa lúc mở lượt lần 2 01:13:24Z + trước khi ghi 01:22:07Z + 01:26:25Z — KHỚP brief cả ba mốc, KHÔNG ĐỔI).
  aggregate-222 BẢN PARENT 47.705 B / md5 `1f78e6ba2bd8463933c2fd6495759e66` (cùng các mốc — KHỚP).
  aggregate-221 BẢN PARENT 49.381 B / md5 `4e2d74e695d21d669e5b4d52a2e87489` (cùng các mốc — KHỚP).
  aggregate-220 BẢN PARENT 40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3` (cùng các mốc — KHỚP).
  GAP §151 đã viết (T01-224 lần 3): 2.886 dòng / 1.526.656 B / md5 `31b740e3bcbc4754239f77701f1d9eea` (viết 01:16:09Z, §151 tại dòng 2869, ngay sau §150; trước khi append: 1.508.994 B / `b8d8a95c` — đúng bản parent-khôi phục).
  Các quyết liên quan T4: (d)-223 ENOSPC chuỗi **69 → 71** (KHÔNG phải 69→70 — đính chính của parent; T7-224 LIMITS §11 ghi cả hai số, T4 dùng 69→71); (m)-223 T4 trở lại, yên #91; (o2) luật cờ DECODE-MEASURING; (e)-223 ngưỡng OUTAGE VẪN CHƯA NGÃ NGŨ (1.580 s vs 1.600 s); (q) T10-224 trước 251 → sau 252, điều phối-224 = 253, parent-224 trước 253 → sau 254 (T7-224 LIMITS §11 ghi sai 252→253 — T4 KHÔNG chép theo).
- **F-224-T4-1 — file bằng chứng của parent có mtime trong W1a/W1b (6 file round224-parent).**
  W1a (5 file): aggregate-223-forged-001236Z.md, aggregate-220/221/222-rewritten-001112Z.md, MEMORY-forged-001623Z.md — đều là bản sao cách ly bằng chứng do parent tạo trong lúc mở đợt (trước/sau sóng viết lại).
  W1b (1 file): GAP-forged-79ec6127.md.
  Đây KHÔNG phải hành động của luồng nào trong đợt 224 — T4 đề xuất KHÔNG tính vi phạm (tiền lệ (m)-221: F-221-T4-3/T4-4 KHÔNG vi phạm). T4 ghi sự kiện để T10/parent có đủ hồ sơ cửa.
- **F-224-T4-2 — NGÂN SÁCH 3/3 ĐÃ HẾT — KHÔNG CHẠY ATTEMPT THỨ 4.**
  Brief lần 2 của parent (giao T4 lần 2) có bước (3) "chưa có attempt hợp lệ nào thì chạy attempt mới" — nhưng ngân sách prereg của poller là **tối đa 3 attempt/đợt** (`poll-wait-t4-224.sh`: "NGAN SACH RETRY THEO DOT: toi da 3 attempt/DT"), và poller đã thoát exit 11 lúc 00:38:09Z ("DA HET 3 ATTEMPT/DT, khong co luot hop le").
  Chạy attempt thứ 4 sẽ phá ngân sách prereg — tiền lệ đợt 222 (cùng tình huống 0/1, hết 3/3) T4 đóng 0/1, không chạy thêm.
  T4 lần 2 KHÔNG chạy attempt mới; T10/parent phán chuỗi 0 lượt hợp lệ (đề xuất: lặp lại lần thứ 8, #84→#91).
- **F-224-T4-3 — att1/att3 B2 VI PHẠM, nguồn tải KHÔNG xác định được từ dữ liệu T4.**
  att1 load1 max 4,07 @00:26:17Z (leo từ pass 13); att3 load1 max 4,90 @00:35:33Z (leo đều cả 20 pass).
  ps-before/after cả hai attempt chỉ thấy vite của chính T4 + `home-assistant ensure` — không có ffmpeg/chrome/node-test của luồng khác trong snapshot; B2 phần ps-before/after kiểm tay: không có process phân tích năng lượng khác.
  Khác F-222-T4-4 (đợt 222 xác định được ffmpeg P1 100% lúc spike max): đợt này T4 KHÔNG quy được tải cho một luồng cụ thể — tải leo đều theo pass phù hợp việc nặng đồng thời của các luồng gốc khác trên cùng VM (các luồng gốc vẫn đang chạy trong lúc att1/att3 đo, trước khi dừng theo lệnh đính chính ~00:35Z), nhưng snapshot tức thời không bắt được.
  T10/parent có thể đối chiếu log các luồng khác (P1/P2/P3 gốc) để xác định nguồn tải; T4 chỉ ghi quan sát.
- **F-224-T4-4 — att2 WEDGED (pass-timeout, exit 3) — hệ quả F-214-T4-3(i) ÁP DỤNG đợt này.**
  Pass 11 không tiến trong 120.000 ms wall-clock (kẹt rAF/renderer); 3 lần fetch partial sau đó timeout 30 s mỗi lần; partial JSON giữ 10/20 pass; thoát 3.
  Ngược với đợt 222 (không có attempt wedged — hệ quả F-214-T4-3(i) KHÔNG áp dụng). Đợt 224 CÓ attempt wedged nên hệ quả F-214-T4-3(i) áp dụng — nội dung hệ quả theo quyết đứng, T10/parent áp dụng.
- **F-224-T4-5 — khóa vite của CHÍNH T4 RELEASED trong CẢ 3 cửa** (bằng chứng nội dung, quét mtime chỉ bắt được W1c):
  W1a RELEASED 00:28:18Z (giữ 222 s), W1b RELEASED 00:33:27Z (giữ 273 s), W1c RELEASED 00:37:35Z (giữ 214 s);
  TICKET+ACQUIRED mỗi lần NGAY TRƯỚC khi cửa mở (00:24:36Z, 00:28:54Z, 00:34:00/01Z — ngoài cửa).
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. T4 đề xuất KHÔNG tính.
- **F-224-T4-6 — probe lặng ~116 s att1 / ~117 s att3** (xem §2; lần thứ 11 mẫu này lặp theo đợt).
- **F-224-T4-7 — median cao — KHÔNG có điểm dữ liệu sạch-tải mới đợt này.**
  Mẫu F-218-T4-11 (attempt sạch tải mà median >60) KHÔNG được bổ sung đợt này: không có attempt hoàn thành nào vừa LOP B ĐẠT vừa median ≤60; att2 partial (65,0, LOP B ĐẠT 5/5) phù hợp mẫu nhưng chỉ là partial 10/20 — không dùng làm điểm dữ liệu.
  att1 64,0 / att3 62,0 đều nhiễm tải (B2 vi phạm) nên không so sánh được với các median sạch 64,0/65,0 đợt 222; att3 hậu-flip 60,0 đúng ngưỡng nhưng median toàn lượt 62,0 vượt.
  Kết luận: giữ ngưỡng 60 ms; không có bằng chứng mới để nới hay đổi luật. Ghi để T10/parent theo dõi các đợt sau.
- **F-224-T4-8 — sổ đề xuất distinct-seq ghi `valid_rounds_p3` 49/50 (xem §3).**
  Script distinct-seq đếm mỗi lượt-chạy-đóng-góp là một valid_round — hai sổ đề xuất ghi 49 (att1) / 50 (att1+att3) trong khi đợt 224 KHÔNG có lượt hợp lệ nào. Số lượt hợp lệ đứng vẫn là 48 (sổ cơ sở 215-att3). T4 KHÔNG sửa tay sổ đề xuất (giữ đúng output script để đối chiếu); T10/parent không trích 49/50 làm số lượt hợp lệ.
- **F-224-T4-9 — T9-224 CHƯA ĐÓNG lúc T4 đóng (01:26Z); B2 #34 + live-check #42 + chuỗi birefnet xem LIMITS T9-224.**
  T9-method cross-check cho quét mtime (§7) chưa có — T9 đối chiếu khi đóng.
- **F-224-T4-10 — lag5 1 EVENT ở att1 (2 occ, lag max +5f) — đợt thứ 3 liên tiếp có event.**
  Đợt 221: 1 event ở att1; đợt 222: 1 event ở att2; đợt 224: 1 event ở att1 (seq 102–103, M=[59], tBlend 34009–34098, 89 ms, presented 57→59, label 54→54). Đợt 218/219/220: 0 event; đợt 223: không có T4. Khối chính `skippedLatest=1` của att1 vẫn 0 occ ≥5f — chuỗi labellag (b) KHÔNG đứt. T4 ghi để T10/parent theo dõi.
- **F-224-T4-11 — poll test ghi đúng hạn cắt 01:30Z — không lặp F-220-T4-9/F-221-T4-10 (xem §7).**
- **F-224-T4-12 — REBOOT #169 GIỮA LÚC ĐÓNG (01:18:39Z) — T4-224 lần 2 phát hiện độc lập.**
  Boot #168 chết ~01:18:39Z (sống 7.238 s); boot #169 MỚI: btime 1796087919 = 01:18:39Z 01/12/2026, boot_id `07f147c2-18bc-4860-928d-f5b082625dc4`.
  Bằng chứng độc lập (T4 lần 2, 01:34:44Z): uptime -s = 2026-12-01 01:18:39; /proc/stat btime 1796087919; /proc/sys/kernel/random/boot_id 07f147c2-18bc-4860-928d-f5b082625dc4; uptime 16 min. Khớp log driver P3-224 (`resume-bcd224` 01:22:05Z: "sau reboot 01:18:39Z, boot 07f147c2…, BOOT_NUM=169").
  Hệ quả: watcher-224 (pid 20059, T56-224) CHẾT theo #168 (ps 01:34:44Z không thấy); P3-224 resume b/c/d trên #169 (probe-b xong 01:32:02Z, probe-c đang chạy lúc phát hiện); T01-224 (01:17:34Z) + P1/P2-224 (01:17–01:18Z) đóng TRƯỚC reboot — LIMITS của họ đứng trên #168; T5/T56/T7-224 (00:50–01:07Z) cũng trên #168.
  Đo yên #91 (00:17–00:38Z) HOÀN TOÀN trên #168 — không bị ảnh hưởng (trước reboot 40 phút).
  (m) #168 FINAL + ENOSPC #168 FINAL: thuộc T2-225 (theo (e)-223/T7-224 — số thô #168 44.255/44.373/44.473 đã có); POSTBOOT #169 chưa xác định (T5/T56-225). T10/parent phán.
  Lưu ý: §6 LIMITS này ban đầu ghi "không reboot mới" theo kiểm của T01-224 lúc 01:16Z (đúng lúc đó); đã đính chính ở đây — reboot xảy ra 01:18:39Z, SAU khi T01 đóng.
- **F-224-T4-13 — ĐÓNG CỜ BỊ GIỮ BỞI CỜ DECODE-MEASURING (lần đầu tiên).**
  LIMITS viết 01:26–01:27Z khi cờ VẮNG (kiểm 01:26:25Z: W1-ACTIVE vắng cả 3 đường, DECODE-MEASURING vắng) — SẠCH.
  Cờ DECODE-MEASURING xuất hiện 01:28:07Z (P3-224 bắt đầu probe decode normal-b trên #169) → T4 DỪNG VIẾT .done/paths (kỷ luật cờ: kiểm DECODE trước mọi lần ghi; từ đợt 224, ghi trong lúc cờ DECODE mà không kiểm sẽ bị phán vi phạm — (g)-223).
  Cờ gỡ ~01:32:xxZ (probe-b xong 01:32:02Z) rồi đặt lại 01:33:20Z (probe-c bắt đầu); T4 chờ khe cờ vắng rồi mới ghi .done/paths (kiểm + ghi trong cùng một tiến trình).
  Đây là lần đầu tiên một lượt đóng cờ bị giữ bởi DECODE-MEASURING (không phải W1) — xác nhận luật (o2)/(g)-223 hoạt động trong thực tế. T10/parent ghi nhận (T2-224 đang viết đính chính luật DECODE — xem LIMITS T2-224 khi đóng).

- **F-224-T56-3 (T56 tự báo — T4 XÁC NHẬN ĐỘC LẬP; đề xuất TÍNH thành 1 vi phạm nhẹ, chờ T10 phán):**
  T56 ghi 2 file trong W1b: `round224-t56/dpkg-786-frozen-c71cef72.log` (mtime 00:29:03.460Z) + `round224-t56/t56-postboot-independent-c71cef72.log` (mtime 00:29:04.106Z) — khớp từng mốc với tự báo (W1b 00:29:03–00:29:04Z, 2 file).
  Ghi nhẹ, KHÔNG gây nhiễu tải đo được của att2 (att2 LOP B ĐẠT, load1 max 2,91 là chính probe + tải nền).
  **T5-224 tự báo 0 VI PHẠM** (LIMITS 01:06Z); **T56-224 tự báo 1 VI PHẠM NHẸ (F-224-T56-3)** — T4 xác nhận độc lập (xem trên).
  **P1-224 tự báo 0 VI PHẠM** (việc nặng đầu tiên 00:41:51Z — sau mọi cửa; LIMITS 01:18Z).
  **P2-224 tự báo 0 VI PHẠM** (lần chạy nặng đầu tiên sau khi W1c đóng 00:37:38Z; LIMITS 01:18Z).
  **T01-224 (lần 3):** không ghi lần nào trong cửa (GAP §151 append 01:16:09Z + LIMITS 01:17Z — sau mọi cửa).
  **T7-224:** LIMITS 00:50Z + .done 00:51Z — sau mọi cửa; §11 LIMITS T7 có 2 lỗi số liệu (xem §8 đầu — T4 đã dùng số đúng của parent, không chép theo).

- **Đính chính sau đóng (01:42ZZ, theo đính chính #3/#4 của parent — tới T4 sau khi đóng 01:38Z):**
  (1) LIMITS viết trên boot #169 (reboot 01:18:39Z) — các attempt chạy trên #168 (đã ghi ở §1/§2/§6; nay ghi rõ theo #4).
  (2) Chuỗi DECODE riêng GIỮ 2 (xem §7 — theo #3).
  (3) Lệch số F của ứng viên vi phạm T56: LIMITS T56-224 ghi F-224-T56-3 (F-224-T56-1 đã bị T56 retract vì lý do khác — xem LIMITS T56-224), đính chính #3 của parent ghi F-224-T56-1 — T4 GIỮ F-224-T56-3 theo LIMITS T56 (nguồn gốc của số F), T10/parent phán số cuối. Nội dung vi phạm thì khớp nhau: T56 ghi 2 log trong W1b 00:29:03–00:29:04Z.
  (4) Sửa lỗi gõ '01:38ZZ' → '01:38Z' ở §1 (do mẫu .done/LIMITS cộng thêm 'Z' sau giờ đã có 'Z').

### Hệ quả cho T10 / parent

- (a) **Yên #91 0/1 HỢP LỆ.** Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 8 (#84→#85→#86→#87→#88→#89→#90→#91). Ngân sách 3/3.
- (b) **P3' GIỮ 60 lượt; sổ distinct-seq KHÔNG thăng cấp** (sổ att3-215 vẫn là cơ sở đợt 225; sổ đề xuất 162/164 distinct đã ghi, chờ T10/parent phán thăng cấp); **chuỗi median GIỮ n=55 (mean 47,8818).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 att1 1 event MỚI (F-224-T4-10), att2/att3 0 event.
- (d) T9-224 cần xác nhận B2 #34 + live-check #42 + chuỗi birefnet; P3/P4/T2/T8/T9-224 chưa đóng lúc T4 đóng. Reboot #169 (01:18:39Z — xem F-224-T4-12): (m) #168 FINAL thuộc T2-225; watcher-224 chết theo #168; POSTBOOT #169 chưa xác định.
- (e) Hệ quả F-214-T4-3(i) ÁP DỤNG đợt này (att2 wedged — xem F-224-T4-4; ngược với đợt 222).
- (f) **W1: đề xuất 1 VI PHẠM NHẸ (F-224-T56-3 — T56 tự báo ghi nhẹ trong W1b, T4 xác nhận độc lập)**; F-224-T4-1 (file bằng chứng của parent trong W1a/W1b) + F-224-T4-5 (vite-lock của chính T4) + log daemon: T4 khuyến nghị không tính; P3/P4/T2/T8/T9 W1 chờ tự báo.
- (g) §14.2-223 trên đĩa là bản parent (58.614 B / `33caa827`) — T10-224 dùng bản này làm nguồn quyết (brief + kiểm đĩa 01:13Z/01:22Z/01:26Z đều khớp; các lần viết lại trong đợt 224 xem F-224-T4-1 + hồ sơ round224-parent). §14.2-222 trên đĩa là bản parent (47.705 B / `1f78e6ba`) — cùng các mốc kiểm. GAP §151 đã viết (2.886 dòng / 1.526.656 B / `31b740e3`, T01-224 lần 3).
- (h) Chuỗi 0 lượt hợp lệ lặp lại lần 8 — chân yên của FULL PASS đợt 224 KHÔNG ĐẠT.
- (i) **(q) đợt 224 (tính từ aggregate-223 BẢN PARENT 58.614 B / `33caa827`, theo §14.2 (q)-223 bản parent + đính chính của parent — KHÔNG dùng số lượt cron, KHÔNG dùng (q) trong LIMITS T7-224 §11): parent-223 = 251; T10-224 trước 251 → sau 252; điều phối-224 = 253; parent-224 trước 253 → sau 254.** (Chuỗi ENOSPC dùng 69 → 71 theo (d)-223 bản parent.)
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round224-t4/`):
  `poll-wait-t4-224.sh` md5 `5b04f21abcd7f313860a6c29f007be25`,
  `run-attempt-224.sh` md5 `e9a42a427f4fbeb49e82e02931786780`,
  `run-analyzers-224.sh` md5 `0e408778e1c1af2a91a7c2295116d359`,
  `distinct-seq-224.py` md5 `404d0f6a96a9ce8262a6a22721827e08`.
  KHÔNG stage: `stats-224.py`, `build-median-chain-224.py`, `median-chain-224.json`, `check-classb-t4.sh`, `t4-attempt-inner.sh`,
  `windows-watcher-224.sh`, `scan-windows-224.py`, `scan-windows-224-outer.py` — file làm việc trong `hidden_files/round224-t4/` (`median-chain-224.json` là danh sách đầy đủ 55 median đã xác minh;
  sổ đề xuất att1/att1+att3 vẫn là đề xuất, chưa thăng cấp). Không stage lại probe/b.json (byte-identical với đợt 221/222,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb chỉ đổi token 223→224.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round224-t4.txt`.

## Phụ lục A — số liệu poll (stats-224.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 00:17:40Z, boot c71cef72; RAM 3.922 MB; load1<2 0/1, load5<2 1/1;
  gate0 khong-dat=1 (cờ T5-224 chưa có — POSTBOOT #168 poll1 PASS 00:22:58Z); lock không=1; dpkg 2→2. Blockers=0.
- **Instance 2 (poller thật):** 11 poll, 00:18:33–00:34:00Z, boot c71cef72;
  RAM min 1.914 max 3.712, ≥1024 11/11, 500–1023 0/11, <500 0/11; load1<2 11/11, load5<2 11/11, blockers>0 0, apt>0 3;
  gate0 T5=5; lock không=11; dpkg 2→786.
- **Tổng poll thật: 12;** RAM min 1.914 max 3.922; ≥1024 12/12; <500 0/12.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 11/12 (#7 00:23:05Z; #8 00:23:50Z; #9 00:24:35Z — mở W1a; #10 00:28:54Z — mở W1b; #11 00:34:00Z — mở W1c; + #1–#6).
  (Poll test không đủ load1<2 nên không tính vào 11 poll đủ điều kiện tải.)

## Verdict (đóng cờ)

- **Yên #91: 0/1 HỢP LỆ (hết ngân sách 3/3).**
  Att1 (#168): 20/20 exit 0, median 64,0 ms, LOP B VI PHẠM (B2: load1 max 4,07 — nguồn tải không xác định được từ dữ liệu T4).
  Att2 (#168): 10/20 exit 3 (wedged, pass-timeout), median 65,0 ms (partial), LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì không hoàn thành + median >60).
  Att3 (#168): 20/20 exit 0, median 62,0 ms (hậu flip 60,0), LOP B VI PHẠM (B2: load1 max 4,90 — nguồn tải không xác định được từ dữ liệu T4).
- Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 8 (#84→#85→#86→#87→#88→#89→#90→#91). P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean 47,8818 (gap 5 lượt lịch sử KHÔNG ĐỔI).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 att1 1 event MỚI (F-224-T4-10), att2/att3 0 event.
- W1: đề xuất 1 vi phạm nhẹ (F-224-T56-3 — T56 tự báo ghi nhẹ trong W1b, T4 xác nhận độc lập bằng mtime 00:29:03.460Z/00:29:04.106Z);
  F-224-T4-1 (file bằng chứng của parent trong W1a/W1b) + F-224-T4-5 (vite-lock của chính T4) + log daemon: T4 khuyến nghị không tính;
  P3/P4/T2/T8/T9 W1 chờ tự báo (chưa đóng lúc T4 đóng).
- F-224-T4-2 (ngân sách 3/3 đã hết — không chạy attempt thứ 4; tiền lệ đợt 222) + F-224-T4-4 (att2 wedged — hệ quả F-214-T4-3(i) áp dụng) + F-224-T4-3 (B2 vi phạm, nguồn tải không xác định được) + F-224-T4-6 (probe lặng lần thứ 11) + F-224-T4-7 (không có điểm dữ liệu sạch-tải mới — giữ ngưỡng 60 ms) + F-224-T4-8 (sổ đề xuất ghi valid_rounds 49/50 — không phải số lượt hợp lệ) + F-224-T4-9 (T9-224 chưa đóng) + F-224-T4-10 (lag5 event att1) + F-224-T4-11 (poll test ghi đúng hạn cắt 01:30Z) + F-224-T4-12 (reboot #169 01:18:39Z — phát hiện trong lúc đóng) + F-224-T4-13 (đóng cờ bị giữ bởi cờ DECODE-MEASURING).
