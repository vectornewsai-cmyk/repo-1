# PHASE9_ROUND226_T4_LIMITS.md — T4 đợt 226 (yên #93 trên boot #171)

T4 đợt 226 — luồng YÊN: đo yên #93 + gate W1. Editing Core — Audio Mixer, đợt thứ 36 theo hướng mới.
Đợt 226 mở trên boot #171 (run 239) — boot #170 chết 05:24:01Z TRƯỚC khi đợt mở (giữa lúc T10-225 đóng);
yên #93 đo HOÀN TOÀN trên boot #171 (không reboot trong lúc polling/đo — xem F-226-T4-8).
Hạn cờ ~08:00Z, hạn cứng 08:35:51Z 01/12/2026. T4 đóng cờ 07:11Z (xem .done).
T4 chạy đủ 3 attempt 06:33–06:55Z rồi viết LIMITS này — KHÔNG chạy attempt thứ 4 (ngân sách 3/3 đã hết — xem F-226-T4-2).

## §1. Verdict — KHÔNG ĐẠT: yên #93 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #93: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách 3/3 đã dùng hết. Poller thoát 06:56:01Z (exit 11 — hết ngân sách, không có lượt hợp lệ).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 10: #84 → #85 → #86 → #87 → #88 → #89 → #90 → #91 → #92 → #93.** Lần hợp lệ gần nhất: #83 (đợt 215, attempt3, median 53,0 ms).
- Att1 median 80,0 ms + LOP B ĐẠT 5/5 (lượt SẠCH TẢI mà median vẫn >60 — lần thứ 3 trong 2 đợt, xem F-226-T4-4); att2 median 76,5 ms + LOP B VI PHẠM (B5 — RAM min 477 MB); att3 median 70,0 ms + LOP B VI PHẠM (B2 — load1 max 4,23).
  Không attempt nào vừa hoàn thành 20/20 vừa LOP B ĐẠT vừa median ≤60 — cả ba điều kiện đều thiếu ít nhất một (att1 thiếu median; att2/att3 thiếu cả hai).
- P3' GIỮ 60 lượt (§3). Chuỗi median GIỮ n=55, mean 47,8818 (§4). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5: **0 event cả 3 attempt — chuỗi 4 đợt liên tiếp có event ĐỨT** (xem F-226-T4-6).
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212; mọi poll đều `tree=YES`.
- **Chân yên của FULL PASS đợt 226: KHÔNG ĐẠT (0/1).**
- T9-226 CHƯA ĐÓNG lúc T4 đóng — B2 #37 / live-check #45 / chuỗi birefnet xem LIMITS T9-226 (§5).

## §2. Ba attempt (cả 3 trên boot #171 — btime 1796102641 = 05:24:01Z 01/12/2026, boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57`)

| Attempt | Cửa W1 (marker) | JSON 20/20 → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 06:33:54–06:37:46Z | 06:35:42Z → 06:37:39Z | 20/20, exit 0 | 80,0 ms (n=445; p90 105,6; max 202; min 32; hậu flip 79,0) | ĐẠT 5/5 |
| att2 | W1b 06:37:47–06:41:52Z | 06:39:48Z → 06:41:45Z | 20/20, exit 0 | 76,5 ms (n=472; p90 99,0; max 183; min 31; hậu flip 77,0) | VI PHẠM (B5) |
| att3 | W1c 06:51:42–06:55:28Z | 06:53:25Z → 06:55:22Z | 20/20, exit 0 | 70,0 ms (n=469; p90 98,0; max 258; min 30; hậu flip 70,5) | VI PHẠM (B2) |

- **att1 (W1a, gate poll #56 06:33:54Z: load1 0,70, load5 1,15, RAM 2.064 MB, gate0=T5, postboot_exit=0, apt=0, dpkg 1506).**
  LOP B ĐẠT 5/5: sampler n=109, load1 max 3,81, RAM min 887 MB (0/109 mẫu <500; 14 mẫu <1024), load5 lúc kết thúc 1,73; B1/B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 2.487.737 B. Load1 trung bình theo pass: 1,82 → 3,09, TĂNG DẦN nửa đầu (đỉnh mean 3,68 ở p13) rồi hạ nhẹ; median theo pass 68,0–92,0 — **0/20 pass <60**; r=−0,14.
  **KHÔNG HỢP LỆ vì median 80,0 > 60** (luật F-146-T4-1) — dù LOP B sạch 5/5. Đây là median sạch-tải CAO NHẤT từng ghi (trước đây 70,0 đợt 225) — xem F-226-T4-4.
  (c2) 1 seq [97] DAT (xem §3). Wallbands median theo pass: 75,0 (0–20k) / 83,5 (20–32k) / 77,5 (32–45k) / 77,5 (45–62k) / 73,0 (62–70k) / 80,0 (70–80k). F6' ĐÓNG (100% pixel-verified, 70/70 tick). Labellag (b) max 3f (n=140), 0 occ ≥5f. Lag5 0.
  LƯU Ý: median att1 ban đầu KHÔNG đọc được lúc poller đánh giá (analyzer thiếu file — xem F-226-T4-2); số 80,0 ms này là khôi phục hậu kiểm từ JSON đã lưu, chạy lại analyzer ngoài cửa sổ. Poller retry fail-closed là ĐÚNG hướng (median thật 80,0 > 60 nên lượt này vốn đã không hợp lệ).
- **att2 (W1b, gate poll #57 06:37:46Z: load1 1,31, load5 1,73, RAM 1.340 MB, gate0=T5).**
  LOP B VI PHẠM: B5 RAM min 477 MB (5 mẫu <500 MB, 103/108 mẫu <1024 MB — RAM sụt suốt lượt, mean theo pass 733 → 500); B1 ĐẠT (load5 lúc kết thúc 1,22); B2 ĐẠT (load1 max 1,85 — THẤP NHẤT đợt); B3/B4 ĐẠT (không reboot; dpkg delta 0).
  JSON 2.557.399 B. Load1 trung bình theo pass: 1,65 → 0,64, GIẢM DẦN ĐỀU suốt 20 pass (tải rút dần); median theo pass 55,0–87,5 — chỉ 1/20 pass <60 (p14 55,0); r=+0,15.
  **KHÔNG HỢP LỆ vì LOP B vi phạm và median 76,5 > 60.**
  (c2) 0 seq (xem §3). Wallbands median theo pass: 72,0 (0–20k) / 77,0 (20–32k) / 83,0 (32–45k) / 78,5 (45–62k) / 68,0 (62–70k) / 77,5 (70–80k). F6' ĐÓNG (100%, 83/83 tick). Labellag (b) max 3f (n=166), 0 occ ≥5f. Lag5 0.
- **att3 (W1c, gate poll #71 06:51:42Z: load1 1,46, load5 1,97, RAM 1.132 MB, gate0=T5).**
  LOP B VI PHẠM: B2 load1 max 4,23 > 4 (sampler n=106, RAM min 712 MB, 0/106 mẫu <500; 11 mẫu >4,0 — xem §5 spike-report); B1 ĐẠT (load5 lúc kết thúc 2,13); B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 2.578.541 B. Load1 trung bình theo pass: 2,77 → 3,66, TĂNG DẦN (đỉnh mean 4,23 ở p13); median theo pass 57,5–83,5 — chỉ 1/20 pass <60 (p7 57,5); r=+0,07.
  **KHÔNG HỢP LỆ vì LOP B vi phạm và median 70,0 > 60.**
  Nguồn tải (xem F-226-T4-3): KHÔNG xác định được process cụ thể từ dữ liệu T4 — ps-before/after chỉ có vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run) + vòng chờ của T56 (bash, sleep 1500 s, nhẹ); tải leo đều theo pass, phù hợp việc nặng đồng thời của các luồng khác trên cùng VM nhưng snapshot tức thời không bắt được (cùng mẫu F-225-T4-3).
  (c2) 0 seq (xem §3). Wallbands median theo pass: 71,0 (0–20k) / 67,0 (20–32k) / 70,5 (32–45k) / 72,0 (45–62k) / 74,0 (62–70k) / 71,0 (70–80k). F6' ĐÓNG (100%, 77/77 tick). Labellag (b) max 4f (n=154), 0 occ ≥5f. Lag5 0.
- **F-226-T4-5 — probe lặng 117 s att1/att2/att3** (JSON 20/20 → inner-end: att1 06:35:42Z → 06:37:39Z = 117 s; att2 06:39:48Z → 06:41:45Z = 117 s; att3 06:53:25Z → 06:55:22Z = 117 s). Lần thứ 13 mẫu này lặp theo đợt (F-213/214/215/216/217/218/219/220/221/222/224/225/226). Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch.

## §3. (c2) + P3' — GIỮ 60 lượt (KHÔNG thăng cấp sổ)

- **(c2): att1 1 seq [97]; att2 0 seq; att3 0 seq.**
- **att1 seq 97: DAT** (stall_truoc=2 ≥ 2; covered 1/1, delta −24 ms).
  P1 att1: **YẾU** (1/1 seq gần run-end, baseline 120/263 = 0,4563, p=0,4563 — n=1 < 3, p ≥ 0,01); P3-A1 att1: **YẾU** (1/1 đóng băng-tại-tick [97], baseline 84/262 = 0,3206, p=0,3206); P7: **DUNG** (làm yếu desync — tre ≥+1f: 0 entry).
  P3' att1: 1/1 seq stall≥2 — P3' DAT.
- **P3' GIỮ 60 lượt** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct-seq, P7 158/158).
  Sổ cơ sở vẫn là `distinct-seq-ledger-215-proposed-att3.json` (157/160 distinct, occ 222/236, valid_rounds_p3 48).
  Sổ đề xuất mới đã ghi nhưng **KHÔNG THĂNG CẤP**: `distinct-seq-ledger-226-proposed-att1.json` (158 distinct c2 / 161 distinct tổng, occ 223/237 — cộng seq 97 vào seen_c2 + seen_dat).
  Lý do không thăng cấp: P3' chỉ đếm các lượt HỢP LỆ thuộc kỷ stall — đợt 226 KHÔNG có lượt hợp lệ nào, nên seq chỉ ghi nhận quan sát, chưa tính vào P3'. T10/parent phán việc thăng cấp.
  LƯU Ý (F-226-T4-7): sổ đề xuất ghi `valid_rounds_p3` 49 — đây là số lượt-chạy-đóng-góp của script distinct-seq, KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng vẫn là 48 (sổ cơ sở). Không trích 49 làm số lượt hợp lệ (cùng cảnh báo F-225-T4-7). Trùng hợp số học: sổ đề xuất 226 (158/161, occ 223/237) trùng từng số với sổ đề xuất 225 — nhưng seq mới khác (97 thay vì 271); cả hai đều là đề xuất trên cùng sổ cơ sở 215, chưa thăng cấp.

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=55 lượt, mean 47,8818 (verified_core), min 39,0, max 60,0, 0 lượt vượt 60 — KHÔNG ĐỔI so với đợt 225.**
  Ghi chú hai mean: strict-valid 44 lượt có mean 47,8636; verified_core 55 lượt (44 strict-valid + 11 lượt kỷ P 128–138) có mean 47,8818 — hai con số khác nhau là đúng, không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round226-t4/median-chain-226.json`
  (183 attempt quét (+3 so với 180 đợt 225); strict-valid 44; verified_core 55, mean 47,8818; entries đợt 226: att1 80,0 exit 0 lopb True invalid (median>60); att2 76,5 exit 0 lopb False invalid (lopB!=DAT-5/5; median>60); att3 70,0 exit 0 lopb False invalid (lopB!=DAT-5/5; median>60)).
  Gap với 60 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-226.py` (range tới đợt 226, 128–226).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f cả 3 attempt trong khối `skippedLatest=1`
  (att1 max 3f n=140; att2 max 3f n=166; att3 max 4f n=154).
  Khối đối chứng `skippedLatest=0`: att1 0 occ ≥5f (max 4f, n=386); att2 0 occ ≥5f (max 4f, n=400); att3 0 occ ≥5f (max 4f, n=400).
  T2-226 LIMITS đã có lúc T4 đóng (07:11Z) nhưng T4 chỉ ghi đề xuất (cùng mẫu đợt 216/217/218/219/220/221/222/224/225 — T2 không phán chuỗi labellag).
- **Lag5: att1 0 event; att2 0 event; att3 0 event.** **Chuỗi 4 đợt liên tiếp có lag5 event ĐỨT** (đợt 221: 1 event ở att1; đợt 222: 1 event ở att2; đợt 224: 1 event ở att1, max +5f; đợt 225: 1 event ở att2, max +17f — lớn nhất từng ghi; đợt 226: 0 event). Khối chính `skippedLatest=1` của cả 3 attempt đều 0 occ ≥5f — chuỗi labellag (b) 0 occ KHÔNG đứt. T4 ghi để T10/parent theo dõi (lag5 không nằm trong luật verdict yên — chỉ theo dõi).

## §5. B2 + live-check + spike-report ngưỡng 3,0 — T9-226 CHƯA ĐÓNG (F-226-T4-9)

- **T9-226 CHƯA ĐÓNG lúc T4 đóng (07:11Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-226.**
  Daemon T9-226 vẫn chạy lúc T4 đóng (`b2-spikes.log` + `ram-sampler.log` đang cập nhật; T9 đã chạy `sampler-autotrigger.py --dry-run` suốt đợt — xuất hiện trong ps-before/after cả 3 attempt của T4).
- **Spike-report ngưỡng đúng 3,0 (nợ (h)-225 / (r)(4)-225 — script `spike-report-226.py`, kết quả đầy đủ trong `spike-report-226-out.txt`):**
  Cửa đo = probe-start .. JSON 20/20 (20 pass đo tickCost); cửa lặng = JSON 20/20 .. inner-end; cửa W1 = CUA YEN MO .. W1-ACTIVE xoa.
  | Attempt | Sampler n | Spike ≥3,0 | Trong cửa đo | Vượt 4 (phạm B2) | load1 max |
  |---|---|---|---|---|---|
  | att1 | 109 | **39** | **29** (06:34:44–06:35:42Z, 3,09–3,81) | 0 | 3,81 |
  | att2 | 108 | **0** | 0 | 0 | 1,85 |
  | att3 | 106 | **46** | **40** (06:51:54–06:53:24Z, 3,00–4,23) | **11** (06:52:39–06:53:16Z, 4,00–4,23) | 4,23 |
  **Phán về verdict LOP B (trả nợ (h)-225): KHÔNG cần đính chính verdict nào.**
  - att1: 29 spike rơi vào cửa đo, NHƯNG tất cả ≤3,81 < 4 — KHÔNG phạm tiêu chí B2 (load1 ≤4). Verdict LOP B att1 **GIỮ NGUYÊN DAT 5/5**; att1 không hợp lệ chỉ vì median 80,0 > 60. Các spike là tải nền leo dần trong cửa (load1 mean theo pass 1,82 → 3,68), không phải spike đơn lẻ do ghi đóng cờ — khác mẫu W1a đợt 225 (3 spike 3,05/3,16/3,23 do ghi đóng cờ).
  - att3: 40 spike trong cửa đo, 11 vượt 4 — CHỨNG MINH B2 vi phạm xảy ra NGAY TRONG cửa đo (không chỉ ở đuôi lượt). Verdict B2 VI PHẠM đã ghi trong classb là ĐÚNG, không cần đính chính thêm.
  - att2: 0 spike — lượt sạch nhất đợt về tải (load1 max 1,85), nhưng B5 vi phạm (RAM) + median 76,5 > 60.
- **Số liệu đối chiếu từ phía T4 (chỉ dùng làm đối chiếu):**
  `ram-sampler.log`: mẫu trong mỗi cửa (log daemon, miễn theo (p2)).
- Top process trong các cửa (theo ps-before/after của T4 — snapshot tức thời, không phải top lúc spike vì không có spike đơn lẻ):
  W1a — vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run); không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1b — như W1a + vòng chờ của T56 (bash, sleep 1500 s/lần) trong ps-after; không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1c — như W1a (chỉ vite T4 + sampler-autotrigger của T9 + vòng chờ T56).
  (Khác đợt 224/225: đợt này att3 có 11 mẫu >4 TRONG cửa đo, không phải spike đơn lẻ ngoài cửa — xem F-226-T4-3.)
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-226.
- P3/P4/T8/T56-226 cũng CHƯA ĐÓNG lúc T4 đóng (07:11Z) (xem §8 (d)); P1/P2/T01/T2/T5/T7-226 đã đóng.

## §6. GST / apt / postboot — boot #171

- **Boot #171** (btime 1796102641 = 05:24:01Z 01/12/2026; boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57`):
  **XÁC NHẬN 12/12 nguồn** (T01-226 survey — xem LIMITS T01-226 + GAP §153; T4 đối chiếu độc lập 3 điểm neo lúc mở lượt: uptime -s = 2026-12-01 05:24:01, /proc/stat btime 1796102641, boot_id 5a83b732 — KHỚP; kiểm lại trước khi đóng 07:06Z — KHÔNG ĐỔI, không reboot trong đợt).
  Replay EARLY-REPAIR (T56-226): dpkg.log 1151 → 1506 dòng (đóng băng ~06:03Z); repair 174 .deb cache + 28 lists (theo POSTBOOT #171, poll0 PASS 06:05:52Z — T56-226);
  POSTBOOT #171 CÓ cờ (T56-226, ghi 06:05:52Z — T4 dùng làm gate0 chính từ poll #22 06:07:59Z; trước đó dùng check-only dự phòng của chính T4 — xem §7).
  **#170** (chết ~05:24:01Z, sống 7.451 s = 2h04m11s): **ĐÃ XÁC NHẬN** (survey T01-225 12/12; xem GAP §153); replay #170 = REPAIR (quan sát sơ bộ — verdict chính thức thuộc T5-226).
  **#169**: KHÔNG BAO GIỜ được xác nhận chính thức (không có survey T01 trong đời #169; boot_id `07f147c2` được 8 file LIMITS đợt 224 + §14.2-224 đối chứng — xem GAP §152/§153).
  **#168**: XÁC NHẬN đứng (marker 109 → 110 — phán (h)-224); FINAL #168 = 1 (STRONG), FINAL #169 = 1 (robust) — phán (m)-225.
- dpkg.log: 1151 → 1506 dòng trong lúc polling (early-repair ~05:53–06:03Z); trong cửa attempt: 1506 → 1506, delta 0.
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0; B4 ĐẠT cả 3 attempt).
- vite chạy được (probe 20/20 cả 3 attempt; không attempt nào wedged).
- RAM (quan sát): poll min 738 MB (poll #59 06:42:37Z, lúc chờ gate att3, DECODE đang bật); poll max 2.890 MB (poll #5x).
  RAM min theo attempt: att1 887 MB → att2 477 MB → att3 712 MB (att2: 5 mẫu <500 — B5 vi phạm; att1/att3: 0 mẫu <500; chuỗi E-247 xem T9-226; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-226.py — `hidden_files/round226-t4/poll-t4.log`)

- Tổng **72 poll thật** (1 test + 71 instance thật), 05:51:55–06:51:42Z, boot 5a83b732 duy nhất (không reboot giữa lúc polling — reboot #170→#171 xảy ra TRƯỚC khi polling bắt đầu).
  RAM 738–2.890 MB (≥1024: 67/72; <500: 0/72); load1<2 27/71, load5<2 11/71 (instance thật); blockers (comm-based) >0 8 poll; apt>0 18 poll;
  gate0 T5=52, T4-check-only=7, khong-dat=12; lock không=71; dpkg 1151→1506.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 8/72** —
  #51 06:30:06Z, #52 06:30:52Z, #53 06:31:38Z, #54 06:32:23Z, #55 06:33:09Z (cả 5 đều bị chặn bởi cờ DECODE — xem dưới),
  #56 06:33:54Z (mở W1a), #57 06:37:46Z (mở W1b), #71 06:51:42Z (mở W1c).
  Chỉ 3 poll trong 71 poll thật mở được cửa — các poll còn lại bị chặn bởi tải / apt (repair) / postboot / DECODE (xem dưới).
- Chờ gate mở lần đầu: **~41m59s** (poll #1 05:51:55Z → #56 06:33:54Z) — **dài nhất từ trước tới nay** (đợt 225: ~29m41s). Nguyên nhân cộng dồn: repair apt (05:53–06:03Z, dpkg 1151→1506) + load5 >2 tới ~06:29Z + cờ DECODE chặn 5 poll đủ điều kiện liên tiếp (#51–#55, 06:30:06–06:33:09Z — load đã đủ nhưng DECODE đang bật) + chờ cờ DECODE gỡ (~06:33:30Z).
- Chờ gate giữa att1 và att2: **~1 s** (W1a đóng ngoài 06:37:46Z → gate #57 06:37:46Z, poll ngay sau khi poller quay lại — quyết-149-h; mở W1b 06:37:47Z).
- Chờ gate giữa att2 và att3: **~9m50s** (W1b đóng ngoài 06:41:52Z → gate #71 06:51:42Z; poll #58 06:41:52Z bị chặn vì RAM 1016 < 1024; poll #59–#64 bị chặn vì DECODE; các poll còn lại bị chặn vì load5 2,05–2,22 > 2).
- Blockers>0 ở 8 poll (comm-based): #1 05:51:55Z (vite preview :5193 của T8-226); #3 05:53:27Z (vite preview :5193); #16 06:03:20Z, #18 06:04:52Z, #19 06:05:39Z, #20 06:06:25Z (`vite build` của luồng khác); #29 06:13:22Z, #33 06:16:26Z (`vite build` + vite preview :5193). Cả tám đều là vite của luồng khác, thoáng qua, không chặn cửa nào khi gate mở (mọi poll mở cửa đều blockers=0).
- **F-226-T4-11 — poll test ghi đúng hạn cắt 07:30Z — không lặp F-220-T4-9/F-221-T4-10:**
  dòng TEST-start 05:51:45Z ghi đúng "deadline=2026-12-01T07:30:00Z"; `DEADLINE_S` trong script ĐÚNG là 07:30Z. Chuỗi header đã sạch từ đợt 222.
- Kiểm tra file bắt buộc (quyết đợt 158): `check-files-226.sh` chạy ĐẠT lúc setup (05:51Z — đủ file, md5 đúng: probe `4291e539`, b.json `078938cf`, vite config `e3e874e1`, preview.tsx `4ee77197`) VÀ trước mỗi attempt (poller gọi trước run-attempt — cả 3 lần đều ĐẠT, không lần nào chặn attempt).
  LƯU Ý: check-files KHÔNG kiểm sự tồn tại của 10 script `analyze-t4-*.py` — chính khoảng trống này để lọt lỗi F-226-T4-2 (analyzer thiếu mà check vẫn ĐẠT). Nợ: T4-227 bổ sung analyzer vào check-files (xem §8).

### DECODE-MEASURING trong đợt (luật (o2))

- **Cờ DECODE-MEASURING CÓ trong 24 poll, 3 đợt riêng biệt: #3–#14 (05:53:27–06:01:49Z); #50–#55 (06:29:20–06:33:09Z); #59–#64 (06:42:37–06:46:26Z).** Poller giữ gate đóng đúng cả 3 đợt (decode-flag=1 chặn mở cửa — 5 poll #51–#55 đủ tải nhưng vẫn đóng đúng). **Không có cửa DECODE nào trong lúc 3 attempt chạy** (decode-flag=0 ở cả 3 poll mở cửa #56/#57/#71).
- **F-226-T4-14 — SỬA POLLER ĐÃ CÓ HIỆU LỰC (nợ (d)-225 ĐÃ TRẢ): 0 lần ghi check-only trong cửa DECODE.**
  Poller chạy check-only đúng 13 lần, tất cả khi DECODE TẮT (poll #1, #17, #21, #25, #29, #33, #37, #41, #45, #49, #57, #65, #69); trong 24 poll có DECODE, poller ghi đúng 24 dòng "check-only BO QUA (DECODE-MEASURING dang bat — no F-226-T4-14)" vào poll-t4.log và KHÔNG chạy postboot-check, KHÔNG ghi file `postboot-t4-226-gate0wait-*.log` nào. Đối chiếu: danh sách 13 file gate0wait ∩ 24 poll DECODE = ∅.
  Cùng sửa: snapshot blockers cũng KHÔNG lưu file khi DECODE đang bật (poll #3: blockers=1 nhưng chỉ đếm, không lưu `blockers-ps-3.txt` — trong khi các poll DECODE-tắt có blockers>0 đều lưu snapshot đủ).
  Hệ quả phụ: khi DECODE bật dài, PB_AGE vượt 3 → gate0 dự phòng T4-check-only tạm "khong-dat" (poll #13/#14, #63/#64) — nhưng gate vẫn đóng đúng vì DECODEF=1 chặn mở cửa; khi DECODE gỡ, check-only chạy lại ở poll %4==1 tiếp theo và gate0 khôi phục. Không attempt nào bị ảnh hưởng.
  T4 đề xuất: nợ (d)-225 ĐÓNG — poller đã sửa xong và đã chứng minh bằng log.

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-226.py` (353.948 file mtime + 353.948 file birth-time: repo-1 + hidden_files; mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`).
Cửa dùng theo marker (mở → đóng ngoài): W1a 06:33:54–06:37:46Z, W1b 06:37:47–06:41:52Z, W1c 06:51:42–06:55:28Z.
Khe inner-end → đóng ngoài (06:37:39–06:37:46Z; 06:41:45–06:41:52Z; 06:55:22–06:55:28Z) quét riêng: 0 file cả 3 khe.
Quét lần 2 (`scan-windows-226-outer.py`, cùng cửa) cho kết quả IDENTICAL (353.949 file — chênh 1 file do T4 tự ghi thêm giữa 2 lần quét).

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round226-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 06:33:54–06:37:46Z | **0 file** | **3 file** — P4 scratch (xem F-226-T4-1) | 13 file (T4 tự 10 + P4 scratch 3) |
| W1b 06:37:47–06:41:52Z | **0 file** | **0 file** | 10 file (T4 tự, toàn bộ) |
| W1c 06:51:42–06:55:28Z | **0 file** | **0 file** | 10 file (T4 tự, toàn bộ) |

- T9-method cross-check: T9-226 CHƯA ĐÓNG lúc T4 đóng nên chưa có cross-check độc lập — T9 đối chiếu khi đóng (F-226-T4-9).
- Birth-time scan: W1a đúng 3 file phi-T4 được TẠO trong cửa (P4 scratch — xem F-226-T4-1); W1b/W1c 0 file phi-T4 được tạo trong cửa.
- **Điểm mù quét mtime (F-214-T4-4):** `vite-lock-v2.log` append trong CẢ 3 cửa
  (RELEASED 06:37:46Z W1a + 06:41:51Z W1b + 06:55:28Z W1c) nhưng quét mtime chỉ thấy lần append cuối — đối chiếu nội dung log (F-226-T4-12).
  TICKET+ACQUIRED mỗi lần NGAY TRƯỚC khi cửa mở (06:33:54Z, 06:38:01Z — chờ lock 14 s, ACQUIRED sau khi cửa mở 14 s nhưng TRƯỚC probe-start 06:38:03Z, 06:51:43Z — ngoài cửa đo).
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 226: XEM F-226-T4-1 (P4 ghi 3 file scratch trong W1a — ứng viên vi phạm theo luật siết (g)-225).**
  KHÔNG tính: vite-lock của chính T4 trong cả 3 cửa — bookkeeping khóa đo, miễn theo tiền lệ F-218-T4-15(a)/F-215-T4-6 (F-226-T4-12);
  b2-spikes/ram-sampler (log daemon, miễn (p2));
  postboot-t4-226-gate0wait-57.log sinh trong W1b (file đo của chính poller T4 — cùng lớp file đo của T4, không phải ghi của luồng khác; poll #57 chạy check-only TRƯỚC khi cửa mở trong cùng poll, theo đúng trình tự gate).
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã đóng — xem LIMITS T2-226 §8; P4 chưa đóng lúc T4 đóng).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-225 BẢN PARENT 43.837 B / md5 `2daf2cdb6986760fb440f48a11a82f4c` (kiểm trên đĩa lúc mở lượt 05:47Z + kiểm lại 07:08Z — KHỚP brief cả hai mốc, KHÔNG ĐỔI).
  aggregate-224 BẢN PARENT 59.224 B / md5 `b9a1833b79d53a86588e1390db5e9d31` (cùng các mốc — KHỚP).
  aggregate-223 BẢN PARENT 58.614 B / md5 `33caa827c1e1ad742f2fec215445679d` (cùng các mốc — KHỚP).
  aggregate-222 BẢN PARENT 47.705 B / md5 `1f78e6ba2bd8463933c2fd6495759e66` (cùng các mốc — KHỚP).
  aggregate-221 BẢN PARENT 49.381 B / md5 `4e2d74e695d21d669e5b4d52a2e87489` (cùng các mốc — KHỚP).
  aggregate-220 BẢN PARENT 40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3` (cùng các mốc — KHỚP).
  GAP: 1.553.516 B / md5 `d15a231dd0f9a51a8cf9244b47fde827`, 2.920 dòng, §153 tại dòng 2909 (T01-226 append hợp pháp 06:06:55Z — chỉ thêm §153, §150/§151/§152 byte-identical với bản brief `da0ecc2e`; xem F-226-T4-8).
  Các quyết liên quan T4: (d)-225 poller DECODE (nợ đã trả — F-226-T4-14); (g)-225 luật W1 siết từ đợt 226 + chuỗi 0 vi phạm W1 **1 → 2**; (h)-225 ngưỡng spike 3,0 (nợ đã trả — §5); (m)-225 n 83/97, ENOSPC chuỗi 72 → 73 → 74; (q)-225 xem (i) dưới; luật cờ DECODE-MEASURING (o2)/(g)-223.
- **F-226-T4-1 — P4 ghi 3 file scratch trong W1a (06:34:52Z — TRONG cửa đo att1).**
  `hidden_files/round226-p4/scratch/analyze226-normal-a-p4.log` (33.906 B) + `longA226-dive-a-p4.log` (261.313 B) + `longA226-normal-a-clusters.json` (301.196 B) — cả 3 được TẠO + sửa lúc 06:34:52Z, trong W1a (06:33:54–06:37:46Z) và trong cửa đo att1 (probe-start 06:33:57Z .. JSON 20/20 06:35:42Z), tổng ~596 KB.
  Đây là file làm việc phân tích của P4 (không phải file đóng cờ .done/paths/LIMITS, không phải deliverable đã khai báo trước đợt). Theo luật W1 siết (g)-225 có hiệu lực từ đợt 226 ("lệnh ghi phát ra trong lúc marker W1 đang hiện = vi phạm, không phân biệt kích thước — NGOẠI TRỪ ghi đóng cờ đã kiểm gate sạch trước khi marker mở"), đây là ứng viên vi phạm W1.
  Chiều giảm nhẹ: att1 vẫn hoàn thành 20/20, LOP B ĐẠT 5/5 (load1 max 3,81 — không có spike đơn lẻ nào tại 06:34:52Z; sampler 06:34:51Z 3,56 / 06:34:53Z 3,56, nằm trong đà leo chung của lượt); P4 chưa đóng lúc T4 đóng nên chưa tự báo — T10/parent đối chiếu LIMITS P4-226 khi đóng.
  T4 ghi cả hai chiều để T10/parent phán: nếu tính vi phạm thì chuỗi 0 vi phạm W1 **2 → 0 (ĐỨT)**; nếu không tính (ghi nhẹ không can thiệp phép đo, theo tiền lệ (d)-224/F-225-T56-3) thì chuỗi **2 → 3**.
  LƯU Ý: luật hợp nhất W1/DECODE của T2-226 (§7) chỉ áp dụng từ đợt 227 — đợt 226 vẫn dùng luật cũ (g)-225 + miễn trừ (p2)-218. T4 không tự phán — chờ parent/T10 phán.
- **F-226-T4-2 — ANALYZER THIẾU LÚC CHẠY (lỗi setup của chính T4) — poller retry fail-closed, đã khôi phục hậu kiểm, KHÔNG cần đính chính verdict.**
  Lỗi: lệnh copy script setup dùng glob `analyze-t4-*.py` mở rộng trong thư mục `hidden_files/` (không có file nào khớp) thay vì trong `round225-t4/` — 10 script analyzer KHÔNG được copy sang `round226-t4/`. `check-files-226.sh` không kiểm analyzer nên vẫn ĐẠT.
  Hậu quả: `run-analyzers` cho att1/att2 chạy "thành công" ngoài (exit 0) nhưng mọi analyzer python đều lỗi `can't open file` — file `analyze-t4-attempt{1,2}-*-*.txt` chỉ chứa dòng lỗi; poller đọc tickcost att1 không được → fail-closed retry (đúng luật). att2 cũng thiếu tickcost nhưng B5 đã vi phạm nên retry cũng đúng hướng.
  Khôi phục: sau khi poller thoát (không còn cửa W1), T4 copy đủ 10 script (md5 khớp bản 225) rồi chạy lại toàn bộ analyzer cho att1/att2 từ JSON đã lưu (`recover-analyzers-226.sh`, ngoài cửa sổ; KHÔNG chạy lại check-classb vì B1 đọc load5 hiện tại sẽ sai — classb gốc att1/att2 đã đúng). Kết quả khôi phục: att1 median **80,0 ms** (LOP B DAT 5/5) — vốn đã không hợp lệ vì median >60; att2 median **76,5 ms** (B5 vi phạm) — vốn đã không hợp lệ. **Quyết định retry của poller ĐÚNG VỀ KẾT QUẢ cho cả hai lượt; KHÔNG có verdict nào cần đính chính.**
  Nợ: T4-227 bổ sung 10 script analyzer vào `check-files` (kiểm tồn tại + md5) để lỗi này không lặp lại. att3 không bị ảnh hưởng (script đã copy xong trước khi att3 chạy 06:51:42Z — analyzer att3 chạy đúng trong lần đầu).
- **F-226-T4-3 — att3 B2 VI PHẠM, nguồn tải KHÔNG xác định được từ dữ liệu T4; LỖI NHỎ trong spike-report đã sửa.**
  att3 load1 max 4,23 @06:52:53–06:52:58Z (3 mẫu liên tiếp 4,23) + 11 mẫu >4,0 trong cửa đo (06:52:39–06:53:16Z); load1 leo đều theo pass (mean 2,77 → 4,23 ở p13).
  ps-before/after chỉ thấy vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run) + vòng chờ của T56 (bash, sleep 1500 s/lần, nhẹ) — không có ffmpeg/chrome/node-test của luồng khác trong snapshot; B2 phần ps-before/after kiểm tay: không có process phân tích năng lượng khác.
  Khác F-222-T4-4 (đợt 222 xác định được ffmpeg P1 100% lúc spike max): đợt này T4 KHÔNG quy được tải cho một luồng cụ thể — tải leo đều theo pass phù hợp việc nặng đồng thời của các luồng khác trên cùng VM (P3/P4 vẫn đang chạy trong lúc att3 đo), nhưng snapshot tức thời không bắt được.
  Lỗi nhỏ đã sửa trong lúc làm: `spike-report-226.py` bản đầu dùng `find1` (lấy lần xuất hiện ĐẦU TIÊN) cho probe-start/inner-end trong `chain-t4.log` — att2/att3 bị gán nhầm cửa đo của att1. Đã sửa thành `find_nth` (lấy lần thứ N theo số attempt) và chạy lại — số liệu §5 là bản đã sửa, đối chiếu trực tiếp với chain-t4.log từng attempt.
  T10/parent có thể đối chiếu log các luồng khác để xác định nguồn tải; T4 chỉ ghi quan sát.
- **F-226-T4-4 — Lượt SẠCH TẢI đầy đủ thứ ba trong 2 đợt có median >60 — bằng chứng mới cho câu hỏi ngưỡng (F-224-T4-7).**
  att1: LOP B ĐẠT 5/5, load1 max 3,81, median 80,0 — CAO NHẤT trong các median sạch-tải từng ghi.
  Mẫu tích lũy: các median sạch-tải đầy đủ gần đây đều >60 (64,0 / 65,0 đợt 222; 70,0 / 65,0 đợt 225; 80,0 đợt 226) trong khi chuỗi median hợp lệ đứng vẫn ≤60 (max 60,0, mean 47,8818). Hai khả năng: (a) ngưỡng 60 ms quá chặt với trạng thái máy hiện tại (tải nền cao kéo dài — load5 trung bình phiên ~2–6); (b) tickCost có thành phần chậm không phụ thuộc tải đo được.
  T4 KHÔNG đề xuất đổi ngưỡng (chỉ parent đổi) và KHÔNG dùng lượt này làm điểm dữ liệu hợp lệ — chỉ ghi bằng chứng để T10/parent theo dõi các đợt sau. Giữ ngưỡng 60 ms.
- **F-226-T4-5 — probe lặng 117 s att1/att2/att3** (xem §2; lần thứ 13 mẫu này lặp theo đợt).
- **F-226-T4-6 — lag5 0 event cả 3 attempt — chuỗi 4 đợt có event ĐỨT** (xem §4).
- **F-226-T4-7 — (c2) chỉ 1 seq đợt này; sổ đề xuất KHÔNG thăng cấp; `valid_rounds_p3`=49 không phải số lượt hợp lệ** (xem §3).
- **F-226-T4-8 — GAP đổi md5 giữa đợt do append §153 HỢP PHÁP + nguồn aggregate ổn định.**
  GAP da0ecc2e → d15a231d lúc 06:06:55Z: T01-226 append §153 (đợt 225) — T4 xác minh: 2.907 → 2.920 dòng, §152 tại dòng 2909, §150/§151/§152 byte-identical với bản brief; §153 ghi đợt 225 SẠCH thứ 20, parent-225 = 257, (q) kỳ vọng T10-226 257 → 258. Đây KHÔNG phải lật nguồn; T4 tiếp tục đo, không dừng.
  Cả 6 aggregate 220–225 kiểm lại trước khi đóng 07:08Z — KHỚP brief, KHÔNG ĐỔI. MEMORY.md: T4 không kiểm (không phải nguồn quyết của T4).
- **F-226-T4-9 — T9-226 CHƯA ĐÓNG lúc T4 đóng (07:11Z); B2 #37 + live-check #45 + chuỗi birefnet xem LIMITS T9-226.**
  P3/P4/T8/T56-226 cũng CHƯA ĐÓNG lúc T4 đóng. T9-method cross-check cho quét mtime (§7) chưa có — T9 đối chiếu khi đóng.
- **F-226-T4-10 — CHỜ GATE MỞ LẦN ĐẦU ~41m59s — dài nhất từ trước tới nay (xem §7).**
  Nguyên nhân cộng dồn: repair apt (05:53–06:03Z) + load5 >2 tới ~06:29Z + cờ DECODE chặn 5 poll đủ điều kiện liên tiếp (#51–#55) + chờ cờ DECODE gỡ. Poller chờ đúng luật (không chạy attempt khi gate chưa đủ); ngân sách thời gian vẫn đủ cho 3 attempt trước hạn cắt poller 07:30Z (attempt cuối xong 06:56:01Z).
  Poll test ghi đúng hạn cắt 07:30Z (không lặp F-220-T4-9/F-221-T4-10). Kiểm tra file bắt buộc ĐẠT lúc setup + trước mỗi attempt (quyết đợt 158) — trừ khoảng trống analyzer (F-226-T4-2).
- **F-226-T4-11 — RAM sụt dưới 1024 trong lúc chờ gate att3 (poll #58 1016 MB, #59 738 MB, #62 935 MB) — gate A chặn đúng; att2 B5 vi phạm là cùng hiện tượng RAM eo hẹp kéo dài (att2 RAM min 477 MB, 103/108 mẫu <1024 MB).**
  RAM phiên 738–2.890 MB; 5/71 poll thật <1024 MB. T4 chỉ quan sát (chuỗi E-247 xem T9-226).
- **F-226-T4-12 — khóa vite của CHÍNH T4 RELEASED trong CẢ 3 cửa** (bằng chứng nội dung, quét mtime chỉ bắt được W1c):
  W1a RELEASED 06:37:46Z (giữ 232 s), W1b RELEASED 06:41:51Z (giữ 230 s), W1c RELEASED 06:55:28Z (giữ 225 s);
  TICKET+ACQUIRED mỗi lần NGAY TRƯỚC khi cửa mở (06:33:54Z, 06:38:01Z — chờ lock 14 s nhưng TRƯỚC probe-start 06:38:03Z, 06:51:43Z — ngoài cửa đo).
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. T4 đề xuất KHÔNG tính.
- **F-226-T4-13 — nhãn cũ trong script sao chép (chỉ là nhãn cũ — số liệu đã xác minh đúng, đã sửa trước khi đóng).**
  `build-median-chain-226.py` in ghi chú gap "0 luot hop le dot 225" (chưa đổi 225→226 sau khi sed). Đã sửa thành "dot 226" và chạy lại — `median-chain-226.json` đã tái tạo đúng (n=55, mean 47,8818). Số liệu đầu ra đã đối chiếu trực tiếp với file gốc — nhãn cũ không ảnh hưởng số liệu. T4 ghi để đợt sau đổi token cho sạch (cùng lớp F-225-T4-13).
- **F-226-T4-14 — SỬA POLLER ĐÃ CÓ HIỆU LỰC (nợ (d)-225 ĐÃ TRẢ — xem §7).**
  24 poll có DECODE → 24 lần "check-only BO QUA", 0 file gate0wait nào ghi trong cửa DECODE; snapshot blockers cũng bỏ qua khi DECODE bật. Nợ (d)-225 ĐÓNG.
- **F-226-T4-15 — T4 TỰ BÁO: ghi LIMITS trong cửa DECODE (không kiểm marker trước khi ghi — lỗi quy trình của chính T4).**
  Cờ DECODE-MEASURING xuất hiện LẠI lúc 07:09:24Z (sau khi poller thoát 06:56:01Z; P3-226 đang đo decode — xem ps check 07:13Z). T4 viết LIMITS này lúc 07:11:38Z (42.003 B) mà KHÔNG kiểm marker trước — lần kiểm marker cuối của T4 là trong lúc polling; cờ xuất hiện lại sau đó và T4 không kiểm lại trước khi ghi đóng cờ.
  T4 ghi đầy đủ để parent/T10 phán: file ghi là deliverable đã khai báo của chính T4 (LIMITS đóng cờ), 1 lần ghi duy nhất, không chạm probe/vite/media, không gây tải đo được — cùng lớp với phán (d)-225 cho F-225-T4-14 (bookkeeping của chính tiến trình, KHÔNG phải vi phạm DECODE). T4 đã DỪNG ngay khi phát hiện (không ghi .done/paths/script copies lúc 07:12Z) và CHỜ cờ gỡ (~07:13Z) rồi mới ghi tiếp. Đề xuất của T4: KHÔNG phải vi phạm (cùng mẫu (d)-225) + bổ sung checklist đóng cờ cho T4-227: kiểm marker DECODE/W1 NGAY TRƯỚC khi ghi LIMITS/.done (không chỉ kiểm lúc polling).

- **F-225-T56-3 / (g)-225 (đợt trước — nhắc lại để T10 đối chiếu chuỗi):** (g)-225 phán luật W1 siết từ đợt 226 + chuỗi 0 vi phạm W1 **1 → 2**. Xem F-226-T4-1 để biết chuỗi đợt này có đứt hay không (chờ T10/parent phán).

### Hệ quả cho T10 / parent

- (a) **Yên #93 0/1 HỢP LỆ.** Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 10 (#84→#85→#86→#87→#88→#89→#90→#91→#92→#93). Ngân sách 3/3.
- (b) **P3' GIỮ 60 lượt; sổ distinct-seq KHÔNG thăng cấp** (sổ att1-215 vẫn là cơ sở đợt 227; sổ đề xuất 158/161 distinct đã ghi, chờ T10/parent phán thăng cấp); **chuỗi median GIỮ n=55 (mean 47,8818).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 **0 event cả 3 attempt — chuỗi 4 đợt có event ĐỨT** (F-226-T4-6).
- (d) T9-226 cần xác nhận B2 #37 + live-check #45 + chuỗi birefnet; P3/P4/T8/T56-226 chưa đóng lúc T4 đóng. Boot #171 (05:24:01Z — xem F-226-T4-8): (m) #170/#171 FINAL thuộc T2-227; watcher-226 + POSTBOOT #171 đã có (T56-226, 06:05:52Z).
- (e) Hệ quả F-214-T4-3(i) KHÔNG ÁP DỤNG đợt này (không attempt nào wedged — cả 3 đều 20/20 exit 0; ngược với đợt 224).
- (f) **W1: T4 ghi 1 nhóm sự kiện chờ phán — F-226-T4-1 (P4 ghi 3 file scratch ~596 KB trong W1a, trong cửa đo att1; đề xuất của T4: ứng viên vi phạm theo luật siết (g)-225, nhưng ghi nhẹ không can thiệp phép đo đo được — T10/parent phán; nếu tính, chuỗi 0 vi phạm W1 2 → 0; nếu không, 2 → 3);**
  F-226-T4-12 (vite-lock của chính T4) + log daemon: T4 khuyến nghị không tính;
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã đóng 07:11Z — T2 tự báo xem LIMITS T2-226 §8).
- (g) §14.2-225 trên đĩa là bản parent (43.837 B / `2daf2cdb`) — T10-226 dùng bản này làm nguồn quyết (brief + kiểm đĩa 05:47Z/07:08Z đều khớp; GAP §153 append hợp pháp 06:06Z — xem F-226-T4-8).
- (h) Chuỗi 0 lượt hợp lệ lặp lại lần 10 — chân yên của FULL PASS đợt 226 KHÔNG ĐẠT.
- (i) **(q) đợt 226 (tính từ aggregate-225 BẢN PARENT 43.837 B / `2daf2cdb`, theo §14.2 (q)-225 bản parent + GAP §153 — KHÔNG dùng số lượt cron): parent-225 = 257; T10-226 trước 257 → sau 258; điều phối-226 = 259; parent-226 trước 259 → sau 260.** (Chuỗi ENOSPC dùng 72 → 73 → 74 theo (m)-225 bản parent.)
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round226-t4/`):
  `poll-wait-t4-226.sh` md5 `5661ba9b5971b002f2449fe40dd6b591`,
  `run-attempt-226.sh` md5 `e0b95d8115bf9f774cce507ed0b48b56`,
  `run-analyzers-226.sh` md5 `2a804da72712affb3377025d507243f6`,
  `distinct-seq-226.py` md5 `9fc49b30faed00d08a660ecb3a680a5c`,
  `spike-report-226.py` md5 `f09342f208ac35f02da82f3bde413f38` (MỚI — nợ (h)-225).
  KHÔNG stage: `stats-226.py`, `build-median-chain-226.py`, `median-chain-226.json`, `check-classb-t4.sh`, `check-files-226.sh`, `t4-attempt-inner.sh`, `recover-analyzers-226.sh`,
  `scan-windows-226.py`, `scan-windows-226-outer.py` — file làm việc trong `hidden_files/round226-t4/` (`median-chain-226.json` là danh sách đầy đủ 55 median đã xác minh;
  sổ đề xuất att1 vẫn là đề xuất, chưa thăng cấp). Không stage lại probe/b.json (byte-identical với đợt 221/222/224/225,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb/check-files chỉ đổi token 225→226.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round226-t4.txt`.

## Phụ lục A — số liệu poll (stats-226.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 05:51:45Z, boot 5a83b732; RAM 1.267 MB; load1<2 0/1, load5<2 0/1;
  gate0 T4-check-only=1 (cờ T5-226 chưa có — POSTBOOT #171 poll0 PASS 06:05:52Z; check-only PASS vì đủ lib); lock không=1; dpkg 1151→1151. Blockers=1 (vite preview :5193 của T8-226).
- **Instance 2 (poller thật):** 71 poll, 05:51:55–06:51:42Z, boot 5a83b732;
  RAM min 738 max 2.890, ≥1024 66/71, 500–1023 5/71, <500 0/71; load1<2 27/71, load5<2 11/71, blockers>0 8, apt>0 18;
  gate0 T5=52, T4-check-only=7, khong-dat=12; lock không=71; dpkg 1151→1506.
- **Tổng poll thật: 72;** RAM min 738 max 2.890; ≥1024 67/72; <500 0/72.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 8/72 (#51 06:30:06Z; #52 06:30:52Z; #53 06:31:38Z; #54 06:32:23Z; #55 06:33:09Z — cả 5 bị DECODE chặn; #56 06:33:54Z — mở W1a; #57 06:37:46Z — mở W1b; #71 06:51:42Z — mở W1c).
  (Poll test không đủ load1<2 nên không tính vào 8 poll đủ điều kiện tải.)

## Verdict (đóng cờ)

- **Yên #93: 0/1 HỢP LỆ (hết ngân sách 3/3).**
  Att1 (#171): 20/20 exit 0, median 80,0 ms, LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì median >60 — median sạch-tải cao nhất từng ghi; median khôi phục hậu kiểm sau lỗi analyzer F-226-T4-2, poller retry đúng về kết quả).
  Att2 (#171): 20/20 exit 0, median 76,5 ms, LOP B VI PHẠM (B5: RAM min 477 MB, 5 mẫu <500 MB — RAM sụt suốt lượt).
  Att3 (#171): 20/20 exit 0, median 70,0 ms, LOP B VI PHẠM (B2: load1 max 4,23 — 11 mẫu >4 trong cửa đo).
- Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 10 (#84→#85→#86→#87→#88→#89→#90→#91→#92→#93). P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean 47,8818 (gap 5 lượt lịch sử KHÔNG ĐỔI).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 3 attempt — chuỗi 4 đợt có event ĐỨT (F-226-T4-6).
  Spike ngưỡng 3,0: att1 39 (29 trong cửa đo, 0 vượt 4 — verdict LOP B GIỮ NGUYÊN); att2 0; att3 46 (40 trong cửa đo, 11 vượt 4 — B2 vi phạm đã đúng, không cần đính chính).
- W1: 1 nhóm sự kiện chờ parent/T10 phán — F-226-T4-1 (P4 ghi 3 file scratch ~596 KB trong W1a, trong cửa đo att1; T4 đề xuất là ứng viên vi phạm theo luật siết (g)-225, chờ phán; chuỗi 0 vi phạm W1 2 → 0 nếu tính, 2 → 3 nếu không);
  F-226-T4-12 (vite-lock của chính T4) + log daemon: T4 khuyến nghị không tính;
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã đóng 07:11Z).
- Nợ (d)-225 + (h)-225 ĐÃ TRẢ: poller sửa xong (0 ghi check-only trong cửa DECODE, 24 lần bỏ qua đã log) + spike báo ngưỡng đúng 3,0 với cửa đo từng spike.
- F-226-T4-2 (analyzer thiếu lúc chạy — lỗi setup của chính T4; đã khôi phục hậu kiểm, không cần đính chính verdict; nợ T4-227 bổ sung analyzer vào check-files) + F-226-T4-3 (att3 B2 vi phạm, nguồn tải không xác định được; lỗi nhỏ spike-report đã sửa) + F-226-T4-4 (lượt sạch-tải thứ ba trong 2 đợt median >60; giữ ngưỡng 60 ms) + F-226-T4-5 (probe lặng lần thứ 13) + F-226-T4-6 (lag5 0 event — chuỗi 4 đợt ĐỨT) + F-226-T4-7 (sổ đề xuất 158/161 — không thăng cấp; valid_rounds 49 không phải số lượt hợp lệ) + F-226-T4-8 (GAP §153 append hợp pháp + aggregate ổn định) + F-226-T4-9 (T9-226 chưa đóng) + F-226-T4-10 (chờ gate mở lần đầu ~41m59s — dài nhất từ trước tới nay) + F-226-T4-11 (RAM sụt dưới 1024 lúc chờ gate att3) + F-226-T4-12 (vite-lock của chính T4 — miễn) + F-226-T4-13 (nhãn cũ trong script sao chép — đã sửa trước khi đóng) + F-226-T4-14 (sửa poller DECODE đã có hiệu lực — nợ (d)-225 ĐÃ TRẢ) + F-226-T4-15 (T4 tự báo ghi LIMITS trong cửa DECODE — chờ parent/T10 phán; T4 đề xuất KHÔNG phải vi phạm, cùng mẫu (d)-225).
