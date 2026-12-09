# PHASE9_ROUND227_T4_LIMITS.md — T4 đợt 227 (yên #94 trên boot #172)

T4 đợt 227 — luồng YÊN: đo yên #94 + gate W1. Editing Core — Audio Mixer, đợt thứ 37 theo hướng mới.
Đợt 227 mở trên boot #172 (run 240) — boot #171 chết 07:25:36Z TRƯỚC khi đợt mở (giữa lúc T8-226 chạy harness);
yên #94 đo HOÀN TOÀN trên boot #172 (không reboot trong lúc polling/đo — xem F-227-T4-11).
Hạn cờ ~11:00Z, hạn cứng 11:35:51Z 01/12/2026. T4 đóng cờ 09:26Z (xem .done).
T4 chạy 2 attempt 09:12–09:20Z (att2 HỢP LỆ → poller thoát sớm, KHÔNG chạy attempt thứ 3 — ngân sách dùng 2/3).

## §1. Verdict — ĐẠT: yên #94 1/1 lượt hợp lệ (attempt2)

- **Yên #94: 1/1 lượt hợp lệ (attempt2).** Poller thoát 09:20:22Z (exit 0 — LUOT HOP LE).
- **Chuỗi 0 lượt hợp lệ ĐỨT ở lần thứ 10: #84 → #93 (10 đợt) — lần hợp lệ gần nhất trước đó: #83 (đợt 215, attempt3, median 53,0 ms).** Yên #94 là lượt hợp lệ đầu tiên kể từ đợt 215 (12 đợt trước).
- Att1 median 52,0 ms + LOP B VI PHẠM (B2 — load1 max 4,02, chỉ 2 mẫu vượt 4 trong cửa đo); att2 median 53,0 ms + LOP B ĐẠT 5/5 (load1 max 2,62, RAM min 1.173 MB — lượt sạch nhất đợt về tải).
  Cả hai attempt đều median ≤60 — lần đầu tiên kể từ đợt 215 cả hai attempt của một đợt đều ≤60 (xem F-227-T4-3).
- P3' **60 → 61 lượt** (§3). Chuỗi median **n=55 → 56, mean 47,8818 → 47,9732** (§4). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5: **1 event ở att2 (max +7f) — chuỗi 0 event của đợt 226 KHÔNG kéo dài** (xem F-227-T4-4).
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212; mọi poll đều `tree=YES`.
- **Chân yên của FULL PASS đợt 227: ĐẠT (1/1).**
- T9-227 CHƯA ĐÓNG lúc T4 đóng — B2 #38 / live-check #46 / chuỗi birefnet xem LIMITS T9-227 (§5).

## §2. Hai attempt (cả 2 trên boot #172 — btime 1796109936 = 07:25:36Z 01/12/2026, boot_id `11d65114-e662-4d31-9e15-8bab439d8480`)

| Attempt | Cửa W1 (marker) | JSON 20/20 → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 09:12:26–09:15:59Z | 09:13:55Z → 09:15:52Z | 20/20, exit 0 | 52,0 ms (n=562; p90 79,9; max 107; min 28; hậu flip 52,0) | VI PHẠM (B2) |
| att2 | W1b 09:16:24–09:19:57Z | 09:17:53Z → 09:19:51Z | 20/20, exit 0 | 53,0 ms (n=594; p90 79,0; max 153; min 27; hậu flip 51,0) | ĐẠT 5/5 |

- **att1 (W1a, gate poll #29 09:12:25Z: load1 0,62, load5 1,86, RAM 1.626 MB, gate0=T5, postboot_exit=0, apt=0, dpkg 1519).**
  LOP B VI PHẠM: B2 load1 max 4,02 > 4 (sampler n=101, RAM min 581 MB, 0/101 mẫu <500; 86 mẫu <1024); B1 ĐẠT (load5 lúc kết thúc 1,69); B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 3.185.148 B. Load1 trung bình theo pass: 0,62 → 4,02, TĂNG DẦN ĐỀU suốt 20 pass (đỉnh mean 3,96 ở p19); median theo pass 40,0–62,5 — 4/20 pass <60; r=+0,08.
  **KHÔNG HỢP LỆ vì LOP B vi phạm** (dù median 52,0 ≤ 60).
  (c2) 1 seq [428] DAT (xem §3). Wallbands median theo pass: 53,5 (0–20k) / 43,0 (20–32k) / 53,0 (32–45k) / 55,0 (45–62k) / 55,0 (62–70k) / 47,0 (70–80k). F6' ĐÓNG (100% pixel-verified, 70/70 tick). Labellag (b) max 3f (n=154), 0 occ ≥5f. Lag5 0.
- **att2 (W1b, gate poll #30 09:16:24Z: load1 1,19, load5 1,71, RAM 1.631 MB, gate0=T5).**
  LOP B ĐẠT 5/5: sampler n=101, load1 max 2,62, RAM min 1.173 MB (0/101 mẫu <500; 0 mẫu <1024), load5 lúc kết thúc 1,36; B1/B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 3.210.052 B. Load1 trung bình theo pass: 2,04 → 2,04, dao động 1,68–2,62 (cao đầu, hạ giữa, về lại 2,04 cuối); median theo pass 39,0–63,0 — 7/20 pass <60; r=−0,03.
  **HỢP LỆ: 20/20 + LOP B ĐẠT 5/5 + median 53,0 ≤ 60 — YÊN #94 1/1.**
  (c2) 2 seq [190, 464] DAT (xem §3). Wallbands median theo pass: 63,0 (0–20k) / 55,0 (20–32k) / 55,5 (32–45k) / 50,0 (45–62k) / 56,5 (62–70k) / 45,0 (70–80k). F6' ĐÓNG (100% pixel-verified, 70/70 tick). Labellag (b) max 3f (n=154), 0 occ ≥5f. Lag5 1 event (xem §4).
- **F-227-T4-5 — probe lặng 117 s att1 / 118 s att2** (JSON 20/20 → inner-end: att1 09:13:55Z → 09:15:52Z = 117 s; att2 09:17:53Z → 09:19:51Z = 118 s). Lần thứ 14 mẫu này lặp theo đợt (F-213/214/215/216/217/218/219/220/221/222/224/225/226 + đợt này; att2 118 s là lần đầu lệch khỏi 117 s — chênh 1 s, cùng mẫu). Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch.

## §3. (c2) + P3' — 60 → 61 lượt (att2 HỢP LỆ)

- **(c2): att1 1 seq [428]; att2 2 seq [190, 464].**
- **att1 seq 428: DAT** (stall_truoc=3 ≥ 2; covered 1/1, delta −21 ms) — NHƯNG att1 KHÔNG HỢP LỆ (B2 vi phạm) nên seq 428 chỉ ghi nhận QUAN SÁT, KHÔNG đưa vào sổ đề xuất P3' (xem F-227-T4-6).
  P1 att1: **YẾU** (1/1 seq gần run-end, baseline 60/326 = 0,1840, p=0,1840 — n=1 < 3, p ≥ 0,01); P3-A1 att1: **YẾU** (1/1 đóng băng-tại-tick [428], baseline 90/325 = 0,2769, p=0,2769); P7: **DUNG** (làm yếu desync — tre ≥+1f: 0 entry).
- **att2 seq 190: DAT** (stall_truoc=7; covered 1/1, delta +23 ms); **seq 464: DAT** (stall_truoc=6; covered 1/1, delta +38 ms).
  P1 att2: **YẾU** (2/2 seq gần run-end, baseline 51/358 = 0,1425, p=0,0203 — n=2 < 3, p ≥ 0,01); P3-A1 att2: **YẾU** (2/2 đóng băng-tại-tick [190, 464], baseline 91/357 = 0,2549, p=0,0650); P7: **DUNG** (làm yếu desync — tre ≥+1f: 0 entry).
  P3' att2: 2/2 seq stall≥2 — P3' DAT.
- **P3' 60 → 61 lượt** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct-seq, P7 158/158 — các phân số tích lũy GIỮ NGUYÊN số liệu từ đợt 215, chờ T10/parent quyết cách cập nhật khi thăng cấp sổ; xem F-227-T4-6).
  Sổ cơ sở vẫn là `distinct-seq-ledger-215-proposed-att3.json` (157/160 distinct, occ 222/236, valid_rounds_p3 48).
  Sổ đề xuất mới đã ghi: `distinct-seq-ledger-227-proposed.json` (158 distinct DAT / 161 distinct tổng, occ 224/238 — cộng seq 190 MỚI vào seen_c2 + seen_dat; seq 464 ĐÃ CÓ trong sổ nên không cộng thêm distinct, chỉ cộng occurrence).
  Sổ đề xuất CHƯA THĂNG CẤP — T10/parent phán việc thăng cấp.
  LƯU Ý (F-227-T4-6, cùng cảnh báo F-226-T4-7): sổ đề xuất ghi `valid_rounds_p3` 49 — đây là số lượt-chạy-đóng-góp của script distinct-seq, KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng là **61** (60 + att2 đợt này). Không trích 49 (hay 48 của sổ cơ sở) làm số lượt hợp lệ.

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=55 → 56 lượt, mean 47,8818 → 47,9732 (verified_core), min 39,0, max 60,0, 0 lượt vượt 60.**
  Ghi chú hai mean: strict-valid 45 lượt có mean 47,9778; verified_core 56 lượt (45 strict-valid + 11 lượt kỷ P 128–138) có mean 47,9732 — hai con số khác nhau là đúng, không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round227-t4/median-chain-227.json`
  (185 attempt quét (+2 so với 183 đợt 226); strict-valid 45; verified_core 56, mean 47,9732; entries đợt 227: att1 52,0 exit 0 lopb False invalid (lopB!=DAT-5/5); att2 53,0 exit 0 lopb True valid (hop-le)).
  Gap với 61 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-227.py` (range tới đợt 227, 128–227).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f cả 2 attempt trong khối `skippedLatest=1`
  (att1 max 3f n=154; att2 max 3f n=154).
  Khối đối chứng `skippedLatest=0`: att1 0 occ ≥5f (max 4f, n=498); att2 2 occ ≥5f (max 7f, n=562 — seq 166, 167, xem lag5 dưới).
  T2-227 LIMITS đã có lúc T4 đóng (09:26Z) nhưng T4 chỉ ghi đề xuất (cùng mẫu đợt 216/217/218/219/220/221/222/224/225/226 — T2 không phán chuỗi labellag).
- **Lag5: att1 0 event; att2 1 event** (2 occ, cùng M=[25], tBlend 36985–37054, lag max +7f; seq 166/167, presented 22→24, label 18→18).
  **Chuỗi 0 event của đợt 226 KHÔNG kéo dài** (đợt 221: 1 event ở att1; đợt 222: 1 event ở att2; đợt 224: 1 event ở att1, max +5f; đợt 225: 1 event ở att2, max +17f — lớn nhất từng ghi; đợt 226: 0 event; đợt 227: 1 event ở att2, max +7f). Khối chính `skippedLatest=1` của cả 2 attempt đều 0 occ ≥5f — chuỗi labellag (b) 0 occ KHÔNG đứt. T4 ghi để T10/parent theo dõi (lag5 không nằm trong luật verdict yên — chỉ theo dõi).

## §5. B2 + live-check + spike-report ngưỡng 3,0 — T9-227 CHƯA ĐÓNG (F-227-T4-10)

- **T9-227 CHƯA ĐÓNG lúc T4 đóng (09:26Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-227.**
  Daemon T9-227 vẫn chạy lúc T4 đóng (`b2-spikes.log` + `ram-sampler.log` đang cập nhật; T9 đã chạy `sampler-autotrigger.py --dry-run` suốt đợt — xuất hiện trong ps-before/after cả 2 attempt của T4).
- **Spike-report ngưỡng đúng 3,0 (script `spike-report-227.py`, kết quả đầy đủ trong `spike-report-227-out.txt`):**
  Cửa đo = probe-start .. JSON 20/20 (20 pass đo tickCost); cửa lặng = JSON 20/20 .. inner-end; cửa W1 = CUA YEN MO .. W1-ACTIVE xoa.
  | Attempt | Sampler n | Spike ≥3,0 | Trong cửa đo | Vượt 4 (phạm B2) | load1 max |
  |---|---|---|---|---|---|
  | att1 | 101 | **20** | **14** (09:13:29–09:13:55Z, 3,00–4,02) | **2** (09:13:49Z, 09:13:51Z, 4,02) | 4,02 |
  | att2 | 101 | **0** | 0 | 0 | 2,62 |
  **Phán về verdict LOP B: KHÔNG cần đính chính verdict nào.**
  - att1: 14 spike rơi vào cửa đo, 2 vượt 4 (4,02 lúc 09:13:49Z + 09:13:51Z, trong cửa đo, pass 19–20) — CHỨNG MINH B2 vi phạm xảy ra NGAY TRONG cửa đo (không chỉ ở đuôi lượt). Verdict B2 VI PHẠM đã ghi trong classb là ĐÚNG, không cần đính chính thêm. Các spike là tải nền leo đều trong cửa (load1 mean theo pass 0,62 → 3,96), không phải spike đơn lẻ do ghi đóng cờ.
  - att2: 0 spike — lượt sạch nhất đợt về tải (load1 max 2,62), phù hợp verdict LOP B ĐẠT 5/5.
- **Số liệu đối chiếu từ phía T4 (chỉ dùng làm đối chiếu):**
  `ram-sampler.log`: mẫu trong mỗi cửa (log daemon, miễn theo (p2)).
- Top process trong các cửa (theo ps-before/after của T4 — snapshot tức thời, không phải top lúc spike vì không có spike đơn lẻ):
  W1a — vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run) + vòng chờ của T56 (bash, sleep 1800 s/lần); không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1b — như W1a.
  (Cùng mẫu F-226-T4-3: att1 tải leo đều theo pass, không quy được cho một luồng cụ thể — xem F-227-T4-2.)
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-227.
- P3/P4/T8/T56-227 cũng CHƯA ĐÓNG lúc T4 đóng (09:26Z) (xem §8 (d)); P1/P2/T01/T5/T7-227 đã đóng; T2-227 đã có LIMITS (chưa có .done).

## §6. GST / apt / postboot — boot #172

- **Boot #172** (btime 1796109936 = 07:25:36Z 01/12/2026; boot_id `11d65114-e662-4d31-9e15-8bab439d8480`):
  **XÁC NHẬN 12/12 nguồn** (T01-227 survey — xem LIMITS T01-227 + GAP §154; T4 đối chiếu độc lập 3 điểm neo lúc mở lượt: uptime -s = 2026-12-01 07:25:36, /proc/stat btime 1796109936, boot_id 11d65114 — KHỚP; kiểm lại trước khi đóng 09:25Z — KHÔNG ĐỔI, không reboot trong đợt).
  Replay EARLY-REPAIR (T56-227): dpkg.log 1519 dòng (đóng băng từ đầu đợt); repair 175 .deb cache + 30 lists (theo POSTBOOT #172, poll0 PASS 08:39:11Z — T56-227);
  POSTBOOT #172 CÓ cờ (T56-227, ghi 08:39:11Z — T4 dùng làm gate0 chính từ poll #1 08:51:16Z; không cần check-only dự phòng ngoài 3 lần check-only theo lịch 4 poll).
  **#171** (chết ~07:25:36Z, sống 7.295 s theo btime): **ĐÃ XÁC NHẬN** (survey T01-226 12/12; marker 111 → 112 — xem GAP §154); replay #171 = REPLAY (sơ bộ — verdict chính thức thuộc T5-227).
  **#170**: XÁC NHẬN đứng (survey T01-225 12/12); replay #170 = REPAIR (chính thức); FINAL #170 = 1 (MARGINAL) — phán (m)-226.
  **#169**: KHÔNG BAO GIỜ được xác nhận chính thức (không có survey T01 trong đời #169).
  **#168**: XÁC NHẬN đứng (marker 109 → 110); FINAL #168 = 1 (STRONG).
- dpkg.log: 1519 → 1519 dòng trong lúc polling và trong cửa attempt (delta 0).
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0; B4 ĐẠT cả 2 attempt).
- vite chạy được (probe 20/20 cả 2 attempt; không attempt nào wedged).
- RAM (quan sát): poll min 862 MB (poll #25 09:09:24Z, lúc chờ gate att1); poll max 2.861 MB.
  RAM min theo attempt: att1 581 MB → att2 1.173 MB (att1: 0 mẫu <500; 86/101 mẫu <1024 — RAM eo hẹp suốt lượt; att2: 0 mẫu <1024; chuỗi E-247 xem T9-227; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-227.py — `hidden_files/round227-t4/poll-t4.log`)

- Tổng **31 poll thật** (1 test + 30 instance thật), 08:51:16–09:16:24Z, boot 11d65114 duy nhất (không reboot giữa lúc polling).
  RAM 862–2.861 MB (≥1024: 29/31; <500: 0/31); load1<2 14/30, load5<2 2/30 (instance thật); blockers (comm-based) >0 3 poll; apt>0 0 poll;
  gate0 T5=30, T4-check-only=0, khong-dat=0; lock không=30; dpkg 1519→1519.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 2/31** —
  #29 09:12:25Z (mở W1a), #30 09:16:24Z (mở W1b).
  Chỉ 2 poll trong 30 poll thật mở được cửa — các poll còn lại bị chặn bởi tải (load5 >2 kéo dài) / DECODE (xem dưới).
- Chờ gate mở lần đầu: **~21m09s** (poll #1 08:51:16Z → #29 09:12:25Z). Nguyên nhân chính: load5 >2 tới ~09:12Z + cờ DECODE chặn poll #23–#28 (09:07:54–09:11:40Z, xem dưới).
- Chờ gate giữa att1 và att2: **~25 s** (W1a đóng ngoài 09:15:59Z → gate #30 09:16:24Z; analyzer att1 + eval xong trong 25 s — quyết-149-h; mở W1b 09:16:24Z).
- Blockers>0 ở 3 poll (comm-based): #2 08:52:01Z (vite preview :5193 của luồng khác); #4 08:53:32Z (vite preview :5193); #7 08:55:49Z (`vite build` của luồng khác). Cả ba đều là vite của luồng khác, thoáng qua, không chặn cửa nào khi gate mở (mọi poll mở cửa đều blockers=0).
- **F-227-T4-1 — poll test ghi đúng hạn cắt 10:30Z — không lặp F-220-T4-9/F-221-T4-10:**
  dòng TEST-start 08:51:10Z ghi đúng "deadline=2026-12-01T10:30:00Z"; `DEADLINE_S` trong script ĐÚNG là 10:30Z. Chuỗi header đã sạch từ đợt 222.
- Kiểm tra file bắt buộc (quyết đợt 158): `check-files-227.sh` chạy ĐẠT lúc setup (08:51Z — đủ file, md5 đúng: probe `4291e539`, b.json `078938cf`, vite config `e3e874e1`, preview.tsx `4ee77197`, CẢ 10 script analyzer đã kiểm — xem F-227-T4-1) VÀ trước mỗi attempt (poller gọi trước run-attempt — cả 2 lần đều ĐẠT, không lần nào chặn attempt).

### DECODE-MEASURING trong đợt — 2 cửa sổ (luật hợp nhất §7.2)

- **Cửa DECODE-1 (P3 smoke+long, TRƯỚC khi poller thật bắt đầu): 08:42:29Z → ~08:50:46Z.**
  T4 quan sát trực tiếp: cờ CÓ lúc 08:43:55Z, 08:44:07Z, 08:46:32Z, 08:49:07Z, 08:49:15Z; VẮNG lúc 08:51:07Z. Khớp tái dựng của T2-227 (§12.1): mở 08:42:29Z (marker mtime 08:42:29.928Z), đóng ∈ (08:50:45Z, 08:51:19Z], ước tốt nhất ~08:50:46Z; smoke 08:42:29–08:45:29Z + long 08:45:32–08:50:46Z (marker tụt ~3 s giữa smoke và long 08:45:29–08:45:32Z — ghi là MỘT cửa sổ).
  Poller thật bắt đầu 08:51:16Z — SAU khi DECODE-1 đóng nên KHÔNG có poll nào trong cửa này (T2-227 §12.1 ghi đúng). Test poller của T4 chạy 08:44:07Z TRONG cửa này (xem F-227-T4-1): mọi dòng log chỉ đệm trong bộ nhớ, KHÔNG ghi file nào; test poller bị T4 kill 08:49:15Z trước khi final_flush (tránh đường force-flush sau 600 s) nên bộ nhớ đệm mất theo process — 0 file ghi trong DECODE-1.
- **Cửa DECODE-2 (P3 pass a, TRONG lúc polling): 09:07:54Z → 09:12:25Z theo poll (xem dưới).**
  Poller ghi rõ: `DECODE-WINDOW-MO 09:07:54Z (mở giữa 09:07:09Z poll #22 flag=0 và 09:07:54Z poll #23 flag=1)` +
  `DECODE-WINDOW-DONG 09:07:54Z..09:12:25Z (đóng giữa 09:11:40Z poll #28 flag=1 và 09:12:25Z poll #29 flag=0; dài ~271 s theo poll)`.
  Cờ DECODE CÓ trong 6 poll: #23–#28 (09:07:54–09:11:40Z). Poller giữ gate đóng đúng cả 6 poll (decode-flag=1 chặn mở cửa — poll #29 đủ tải mới mở được ngay sau khi cờ gỡ 09:12:25Z).
  Mốc hẹp hơn từ mtime cờ: file DECODE-MEASURING tạo 09:07:46.563Z (T4 kiểm 09:11:00Z) — nằm trong khung poll (09:07:09–09:07:54Z), KHỚP. **Không có cửa DECODE nào trong lúc 2 attempt chạy** (decode-flag=0 ở cả 2 poll mở cửa #29/#30; W1a/W1b đều sạch DECODE).
  Tóm tắt đầy đủ cho T2-227 đối chiếu biên cửa trong `decode-windows-227.txt` (trích từ poll-t4.log lúc poller thoát).
- **F-227-T4-1 — POLLER ĐÃ SỬA THEO LUẬT HỢP NHẤT (nợ (b)-227 ĐÃ TRẢ): 0 lần ghi file trong cửa DECODE.**
  Poller chạy check-only đúng 3 lần theo lịch 4 poll, tất cả khi DECODE TẮT (poll #1, #5, #9 — gate0wait-1/5/9; các poll %4==1 còn lại rơi vào lúc DECODE bật hoặc sau khi gate đã mở); trong 6 poll có DECODE (#23–#28), poller ghi đúng 6 dòng "check-only BO QUA (DECODE-MEASURING dang bat — no F-227-T4-2)" vào BỘ NHỚ ĐỆM (không ghi file lúc đó) và KHÔNG chạy postboot-check, KHÔNG ghi file `postboot-t4-227-gate0wait-*.log` nào trong cửa. Đối chiếu: danh sách gate0wait (1, 5, 9, 13, 17, 21, 25 — đều ngoài cửa) ∩ 6 poll DECODE = ∅.
  MỚI so với đợt 226: cả dòng log poll chi tiết + dòng "BO QUA" + snapshot ps đều KHÔNG ghi file khi DECODE bật — poll #23–#28 chỉ tồn tại trong bộ nhớ đệm của poller, xả ra poll-t4.log/chain-t4.log lúc poll #29 (09:12:25Z, sau khi cờ gỡ). Bằng chứng: không file `poll-t4.log`/`chain-t4.log` nào tồn tại trước 09:12:25Z trong cửa (kiểm 09:11:00Z — cả hai chưa tồn tại trên đĩa); `ps-snap-tmp.txt`/`blockers-matched-tmp.txt` không được tạo trong 6 poll DECODE (chỉ chạy qua pipe).
  Cùng sửa: output run-attempt/run-analyzers/check-files lấy qua command substitution rồi emit qua log_write SAU KHI lệnh xong (không tee trực tiếp ra file trong lúc chạy); trước run-analyzers poller đợi marker sạch (wait_markers_clear — cả 2 lần đều sạch ngay, 0 s chờ).
  T4 đề xuất: nợ (b)-227 ĐÓNG — poller đã sửa xong và đã chứng minh bằng log.

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-227.py` (354.824 file mtime + 354.824 file birth-time: repo-1 + hidden_files; mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`).
Cửa dùng theo marker (mở → đóng ngoài): W1a 09:12:26–09:15:59Z, W1b 09:16:24–09:19:57Z.
Khe inner-end → đóng ngoài (09:15:52–09:15:59Z; 09:19:51–09:19:57Z) nằm trong cửa W1 nên đã quét chung: 0 file cả 2 khe (xem bảng dưới).
Quét lần 2 (`scan-windows-227-outer.py`, cùng cửa) cho kết quả IDENTICAL (354.824 file).

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round227-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 09:12:26–09:15:59Z | **0 file** | **0 file** | 10 file (T4 tự, toàn bộ) |
| W1b 09:16:24–09:19:57Z | **0 file** | **0 file** | 14 file (T4 tự, toàn bộ — xem F-227-T4-8) |

- T9-method cross-check: T9-227 CHƯA ĐÓNG lúc T4 đóng nên chưa có cross-check độc lập — T9 đối chiếu khi đóng (F-227-T4-10).
- Birth-time scan: W1a đúng 10 file của chính T4 được TẠO trong cửa (ps-before/dpkg/apt/marker/vite-log/load-mid/run-webkit/JSON/stop-sampler/ps-after att1); W1b 14 file của chính T4 (4 file analyzer att1 + 10 file att2 — xem F-227-T4-8).
- **Điểm mù quét mtime (F-214-T4-4):** `vite-lock-v2.log` append trong CẢ 2 cửa
  (RELEASED 09:15:59Z W1a + 09:19:57Z W1b, hold 213 s mỗi lần) nhưng quét mtime chỉ thấy lần append cuối — đối chiếu nội dung log (F-227-T4-12).
  TICKET+ACQUIRED mỗi lần NGAY KHI cửa mở (09:12:26Z, 09:16:24Z — ngoài cửa đo).
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 227: KHÔNG có ứng viên vi phạm nào từ phía T4** (xem F-227-T4-8/F-227-T4-12 — cả hai đều là ghi của chính T4 / bookkeeping khóa đo, có bằng chứng thứ tự).
  Log daemon (b2-spikes/ram-sampler) miễn theo (p2).
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã có LIMITS — xem LIMITS T2-227 §12–§13).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-226 BẢN PARENT 54.459 B / md5 `0af70ac3` (kiểm trên đĩa lúc mở lượt 08:37Z + kiểm lại 09:25Z — KHỚP brief cả hai mốc, KHÔNG ĐỔI).
  aggregate-225 BẢN PARENT 46.629 B / md5 `bc290ee2`; aggregate-224 BẢN PARENT 64.039 B / md5 `306a214b`; aggregate-223 BẢN PARENT 58.225 B / md5 `82964e95`; aggregate-222 BẢN PARENT 43.004 B / md5 `7044a2ed`; aggregate-221 BẢN PARENT 51.576 B / md5 `0258e7a2`; aggregate-220 BẢN PARENT 42.230 B / md5 `708fef18` (cùng các mốc — KHỚP).
  GAP: 1.541.235 B / md5 `79c8fa637b909c65e5024868fd42c086`, 2.911 dòng, §154 tại dòng 2905 (T01-227 append hợp pháp — xem F-227-T4-14).
  Các quyết liên quan T4: (b)/(c)-227 poller DECODE + analyzer check-files (nợ đã trả — F-227-T4-1); (g)-225 luật W1 siết + chuỗi 0 vi phạm W1 **0** (sau vi phạm F-226-T4-1/F-226-P4-5, theo T2-227 §7.6); (m)-226 n 84/98, ENOSPC chuỗi 73 → 74 → 75 (dự kiến — T2-227 FINAL #171); (q)-226 xem (i) dưới; luật hợp nhất W1/DECODE T2-226 §7 (hiệu lực từ đợt 227).
- **F-227-T4-1 — POLLER VIẾT LẠI THEO LUẬT HỢP NHẤT + ANALYZER VÀO CHECK-FILES (nợ (a)/(b)-227 ĐÃ TRẢ — xem §7).**
  (a) `check-files-227.sh` kiểm CẢ 10 script analyzer (tồn tại + md5 8 ký tự) — lỗi F-226-T4-2 không thể lặp lại: setup ĐẠT với đủ 10 analyzer (md5 khớp bản 226); check trước mỗi attempt đều ĐẠT.
  (b) Poller là port-bound waiter cho MỌI lần ghi: log qua `log_write()` (kiểm 4 marker ngay trước khi ghi, đệm bộ nhớ khi marker hiện, xả khi sạch); ps snapshot qua pipe khi DECODE bật; output run-attempt/run-analyzers/check-files qua command substitution + emit sau khi lệnh xong; đợi marker sạch trước run-analyzers (0 s chờ cả 2 lần); final_flush đợi tối đa 600 s + viết `decode-windows-227.txt`.
  Bằng chứng hiệu lực: trong DECODE-2 (6 poll, 09:07:54–09:11:40Z) poller KHÔNG ghi file nào (poll-t4.log/chain-t4.log chưa tồn tại lúc kiểm 09:11:00Z; toàn bộ 6 poll + 6 dòng BO QUA xả ra lúc poll #29 09:12:25Z sau khi cờ gỡ). Test poller trong DECODE-1 cũng 0 file (bị kill trước flush — xem dưới).
  Test poller chạy trong DECODE-1 (08:44:07Z, POLL_TEST=1): poll #1 thấy DECODEF=1 → mọi dòng đệm bộ nhớ; T4 kill test poller 08:49:15Z (trước final_flush 600 s) để tránh đường force-flush — bộ nhớ đệm mất theo process, 0 file ghi trong DECODE-1. Đây là hành vi ĐÚNG theo luật (không ghi trong cửa bằng mọi giá); test poller chạy lại 08:51:10Z khi DECODE đã tắt → exit 7, ĐẠT (gate0 T5, postboot_exit=0, tree YES).
  T4 đề xuất: nợ (a)/(b)-227 ĐÓNG.
- **F-227-T4-2 — att1 B2 VI PHẠM SÁT NGƯỠNG, nguồn tải KHÔNG xác định được từ dữ liệu T4 (cùng mẫu F-226-T4-3).**
  att1 load1 max 4,02 @09:13:49Z + 09:13:51Z (2 mẫu liên tiếp 4,02, trong cửa đo, pass 19–20); load1 leo đều theo pass (mean 0,62 → 3,96 ở p19); 14/20 spike ≥3,0 rơi vào cửa đo.
  ps-before/after chỉ thấy vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run) + vòng chờ của T56 (bash, sleep 1800 s/lần, nhẹ) — không có ffmpeg/chrome/node-test của luồng khác trong snapshot; B2 phần ps-before/after kiểm tay: không có process phân tích năng lượng khác.
  Khác F-222-T4-4 (đợt 222 xác định được ffmpeg P1 100% lúc spike max): đợt này T4 KHÔNG quy được tải cho một luồng cụ thể — tải leo đều theo pass phù hợp việc nặng đồng thời của các luồng khác trên cùng VM (P3/P4 vẫn đang chạy trong lúc att1 đo), nhưng snapshot tức thời không bắt được.
  T10/parent có thể đối chiếu log các luồng khác để xác định nguồn tải; T4 chỉ ghi quan sát. Verdict B2 VI PHẠM của att1 là ĐÚNG (spike-report §5 chứng minh 2 mẫu vượt 4 nằm trong cửa đo).
- **F-227-T4-3 — att2 HỢP LỆ — lượt hợp lệ đầu tiên kể từ đợt 215 (chuỗi 0 lượt hợp lệ ĐỨT ở 10).**
  att2: 20/20 exit 0, LOP B ĐẠT 5/5, median 53,0 ≤ 60 — đủ cả ba điều kiện. Đây là lượt hợp lệ đầu tiên sau 11 đợt không có lượt hợp lệ nào (đợt 216–226; lần hợp lệ gần nhất #83 đợt 215 att3 median 53,0 ms — trùng median 53,0 với att2 đợt này).
  Cả hai attempt đợt này đều median ≤60 (52,0 / 53,0) — lần đầu tiên kể từ đợt 215 cả hai attempt của một đợt đều ≤60. Bằng chứng mới cho câu hỏi ngưỡng (F-224-T4-7/F-226-T4-4): khi tải nền hạ đủ (att2 load1 max 2,62, 0 spike ≥3,0), median về lại ~53 — ngưỡng 60 ms vẫn phân biệt được lượt sạch-tải và lượt nhiễm tải (att1 median 52,0 nhưng B2 vi phạm nên vẫn loại). T4 KHÔNG đề xuất đổi ngưỡng (chỉ parent đổi).
- **F-227-T4-4 — lag5 1 event ở att2 (max +7f) — chuỗi 0 event của đợt 226 KHÔNG kéo dài; labellag (b) 0 occ GIỮ 0.**
  att2 lag5: 1 event (2 occ seq 166/167, cùng M=[25], tBlend 36985–37054, lag max +7f). Khối chính `skippedLatest=1` cả 2 attempt đều 0 occ ≥5f — chuỗi labellag (b) 0 occ KHÔNG đứt (đề xuất).
  Khối đối chứng `skippedLatest=0` att2 có 2 occ ≥5f (max 7f) — chính là 2 occ của event lag5. T4 ghi để T10/parent theo dõi.
- **F-227-T4-5 — probe lặng 117 s att1 / 118 s att2** (xem §2; lần thứ 14 mẫu này lặp theo đợt; att2 118 s là lần đầu lệch khỏi 117 s — chênh 1 s).
- **F-227-T4-6 — P3' 60 → 61; sổ đề xuất 158/161 distinct, occ 224/238; `valid_rounds_p3`=49 KHÔNG phải số lượt hợp lệ.**
  Sổ đề xuất `distinct-seq-ledger-227-proposed.json` xây từ att2 (lượt HỢP LỆ): seq 190 MỚI + seq 464 ĐÃ CÓ → distinct 157/160 → 158/161, occ 222/236 → 224/238. Sổ CHƯA THĂNG CẤP — T10/parent phán.
  Seq 428 của att1 (KHÔNG hợp lệ) chỉ ghi nhận quan sát trong LIMITS này, KHÔNG đưa vào sổ đề xuất (khác đợt 226 — đợt 226 đưa seq 97 của att1 không hợp lệ vào sổ đề xuất vì đó là attempt duy nhất có seq; đợt này att2 hợp lệ là nguồn sổ đúng luật). T10/parent quyết có ghi 428 vào sổ quan sát hay không.
  Các phân số tích lũy P1 259/264, P2 254/255, P3-A1 224/264, P7 158/158 GIỮ NGUYÊN số liệu từ đợt 215: chúng là text tĩnh carry-forward trong `stats-*.py` từ đợt 215 (không có script nào tính lại theo từng đợt), T4 không tự suy ra cách cập nhật — chờ T10/parent quyết khi thăng cấp sổ. Verdict riêng của att2: P1 YẾU (2/2, p=0,0203), P3-A1 YẾU (2/2, p=0,0650), P7 DUNG.
  LƯU Ý: sổ đề xuất ghi `valid_rounds_p3` 49 — đây là số lượt-chạy-đóng-góp của script distinct-seq (cộng 1 mỗi lần chạy, bất kể hợp lệ hay không), KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng là **61**. Không trích 49 làm số lượt hợp lệ (cùng cảnh báo F-226-T4-7).
- **F-227-T4-7 — chuỗi median n=55 → 56, mean 47,8818 → 47,9732; gap 5 lượt lịch sử KHÔNG ĐỔI.**
  verified_core 56 lượt (45 strict-valid + 11 lượt kỷ P 128–138), mean 47,9732, min 39,0, max 60,0, 0 lượt vượt 60. Strict-valid 45 lượt, mean 47,9778.
  Gap với 61 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2). Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — đã biết từ đợt 212).
  Sửa nhỏ trong script đợt này: `build-median-chain-227.py` range quét đã sửa 128–226 → 128–227 (bản sao chép từ 226 còn range cũ nên lần chạy đầu quét thiếu đợt 227 — đã phát hiện và chạy lại, số liệu trong `median-chain-227.json` là bản đã sửa); `claimed_P3_luot` 60 → 61 + công thức gap sửa theo (60 → 61).
- **F-227-T4-8 — 4 file analyzer att1 sinh trong cùng GIÂY với lúc W1b mở (09:16:24Z) — dương tính GIẢ ở độ phân giải 1 s, KHÔNG phải ghi trong cửa.**
  Quét birth-time (độ phân giải 1 s) liệt 4 file analyzer att1 (`analyze-t4-attempt1-*-c2coverage.txt`, `-stall.txt`, `-p1p3p7.txt`, `coverage-check-attempt1-*.txt`) vào W1b [09:16:24–09:19:57Z). Bằng chứng chúng KHÔNG nằm trong cửa:
  (1) birth-time nano-giây: 09:16:24.018Z / .102Z / .175Z / .286Z — đều trong giây :24;
  (2) thứ tự chương trình trong `chain-t4.log`: dòng 558 "analyzers att1 done 09:16:24Z" → dòng 559 eval "chay xong" → dòng 563 "CUA YEN MO poll #30" → dòng 589 "W1-ACTIVE tao 09:16:24Z" — poller chạy run-analyzers tới xong MỚI poll gate rồi mới mở W1b; mọi lần ghi analyzer đều xảy ra TRƯỚC khi marker W1b được tạo;
  (3) 2 file analyzer còn lại của att1 (tickcost 09:16:23.326Z, classb 09:15:59.860Z) nằm NGOÀI W1b — cùng một lần chạy analyzer, chỉ 4 file cuối rơi vào giây :24.
  T4 đề xuất: KHÔNG phải vi phạm (ghi của chính T4, trước khi cửa mở, cùng mẫu quy tắc độ trễ §7.1(2) — lệnh ghi phát ra trước khi marker mở). T10/parent đối chiếu thứ tự dòng 558 → 589 trong chain-t4.log.
- **F-227-T4-9 — 2 cửa DECODE trong đợt (xem §7): DECODE-1 08:42:29Z → ~08:50:46Z (T2 tái dựng; T4 quan sát cờ CÓ 08:43:55–08:49:15Z, VẮNG 08:51:07Z — KHỚP) + DECODE-2 pass a 09:07:54–09:12:25Z theo poll (mở giữa poll #22 09:07:09Z flag=0 và poll #23 09:07:54Z flag=1; đóng giữa poll #28 09:11:40Z flag=1 và poll #29 09:12:25Z flag=0; mtime cờ 09:07:46.563Z nằm trong khung mở).**
  Poller T4-227 có log đầy đủ cho DECODE-2 (6 poll #23–#28 + 2 dòng DECODE-WINDOW-MO/DONG + `decode-windows-227.txt`) — trả nợ (c)-227. DECODE-1 chỉ có quan sát ngoài log của T4 (test poller bị kill trước flush, 0 file) — T2-227 §12.1 đã tái dựng đầy đủ từ log P3.
  T2-227 chưa cập nhật DECODE-2/3/4/5 (pass a/b/c/d) lúc T4 đóng — T10 đối chiếu khi T2/P3 đóng.
- **F-227-T4-10 — T9-227 CHƯA ĐÓNG lúc T4 đóng (09:26Z); B2 #38 + live-check #46 + chuỗi birefnet xem LIMITS T9-227.**
  P3/P4/T8/T56-227 cũng CHƯA ĐÓNG lúc T4 đóng. T9-method cross-check cho quét mtime (§7) chưa có — T9 đối chiếu khi đóng.
- **F-227-T4-11 — Chờ gate mở lần đầu ~21m09s (poll #1 08:51:16Z → #29 09:12:25Z).**
  Nguyên nhân: load5 >2 kéo dài tới ~09:12Z + cờ DECODE-2 chặn 6 poll (#23–#28). Poller chờ đúng luật (không chạy attempt khi gate chưa đủ); ngân sách thời gian vẫn đủ cho 2 attempt trước hạn cắt poller 10:30Z (attempt cuối xong 09:20:22Z).
  Poll test ghi đúng hạn cắt 10:30Z (không lặp F-220-T4-9/F-221-T4-10). Kiểm tra file bắt buộc ĐẠT lúc setup + trước mỗi attempt (quyết đợt 158) — CẢ analyzer đã kiểm (F-227-T4-1).
  RAM phiên 862–2.861 MB; poll min 862 MB (poll #25 09:09:24Z, lúc chờ gate att1, DECODE đang bật — gate A chặn đúng).
  Boot #172 KHÔNG ĐỔI suốt đợt (kiểm 3 điểm neo lúc mở + trước khi đóng — KHÔNG ĐỔI, không reboot).
- **F-227-T4-12 — khóa vite của CHÍNH T4 RELEASED trong CẢ 2 cửa** (bằng chứng nội dung, quét mtime chỉ bắt được lần append cuối):
  W1a RELEASED 09:15:59Z (giữ 213 s), W1b RELEASED 09:19:57Z (giữ 213 s);
  TICKET+ACQUIRED mỗi lần NGAY KHI cửa mở (09:12:26Z, 09:16:24Z — ngoài cửa đo).
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. T4 đề xuất KHÔNG tính.
- **F-227-T4-13 — MEMORY.md đổi trên đĩa ~08:49Z (một dòng bị gỡ — bullet "Đợt 225").**
  T4 quan sát qua system file watcher lúc 08:51Z (diff: gỡ 1 dòng bullet "Đợt 225", giữ bullet "Đợt 226"). MEMORY.md KHÔNG phải nguồn quyết của T4 (T4 không đọc/sửa MEMORY.md); T4 chỉ ghi provenance, không hành động. T2-227 §1 cũng ghi nhận đổi này. T10/parent xử lý theo thẩm quyền.
- **F-227-T4-14 — GAP §154 append HỢP PHÁP (T01-227) — nguồn ổn định.**
  GAP 46838cd5 (1.534.003 B, 2.903 dòng — số dòng đếm được 2.903, brief ghi 2.904 do quy ước đếm) → 79c8fa63 (1.541.235 B, 2.911 dòng, §154 tại dòng 2905) lúc ~08:40Z: T01-227 append §154 (đợt 226) — T4 xác minh 08:41Z: §150/§151/§152/§153 giữ nguyên dòng (2851/2868/2884/2896), nội dung §154 KHỚP `section154.md` của T01; §154 ghi đợt 226 KHÔNG sạch (bị điền sẵn #32), parent-226 = 263, (q) T10-226 260 → 261 / điều phối-226 262 / parent-226 262 → 263. Đây KHÔNG phải lật nguồn; T4 tiếp tục đo, không dừng.
  Cả 7 aggregate 220–226 kiểm lại trước khi đóng 09:25Z — KHỚP brief, KHÔNG ĐỔI.

- **F-226-T4-1 / (g)-225 (đợt trước — nhắc lại để T10 đối chiếu chuỗi):** (g)-225 phán luật W1 siết từ đợt 226 + chuỗi 0 vi phạm W1 1 → 2; parent (i)-226 phán F-226-T4-1/F-226-P4-5 VI PHẠM → chuỗi **2 → 0**. Đợt 227: T4 đề xuất KHÔNG có vi phạm mới (xem F-227-T4-8/F-227-T4-12) — chuỗi 0 vi phạm W1 **0 → 1** nếu parent chấp nhận.

### Hệ quả cho T10 / parent

- (a) **Yên #94 1/1 HỢP LỆ (attempt2, median 53,0 ms).** Chuỗi 0 lượt hợp lệ ĐỨT ở lần thứ 10 (#84→#93). Ngân sách dùng 2/3 (att1 B2 vi phạm, att2 hợp lệ → poller thoát sớm).
- (b) **P3' 60 → 61 lượt; sổ distinct-seq ĐỀ XUẤT 158/161 distinct, occ 224/238** (chưa thăng cấp — chờ T10/parent phán); **chuỗi median n=55 → 56 (mean 47,8818 → 47,9732).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 **1 event ở att2 (max +7f)** — chuỗi 0 event của đợt 226 KHÔNG kéo dài (F-227-T4-4).
- (d) T9-227 cần xác nhận B2 #38 + live-check #46 + chuỗi birefnet; P3/P4/T8/T56-227 chưa đóng lúc T4 đóng. Boot #172 (07:25:36Z — xem F-227-T4-11): (m) #171 FINAL + ENOSPC #171 thuộc T2-227; watcher-227 + POSTBOOT #172 đã có (T56-227, 08:39:11Z).
- (e) Hệ quả F-214-T4-3(i) KHÔNG ÁP DỤNG đợt này (không attempt nào wedged — cả 2 đều 20/20 exit 0).
- (f) **W1: T4 đề xuất 0 vi phạm mới** — F-227-T4-8 (4 file analyzer att1 cùng giây với W1b mở — bằng chứng thứ tự chương trình + birth-time nano-giây, đề xuất KHÔNG vi phạm);
  F-227-T4-12 (vite-lock của chính T4) + log daemon: T4 khuyến nghị không tính;
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã có LIMITS — xem LIMITS T2-227 §12–§13).
- (g) §14.2-226 trên đĩa là bản parent (54.459 B / `0af70ac3`) — T10-227 dùng bản này làm nguồn quyết (brief + kiểm đĩa 08:37Z/09:25Z đều khớp; GAP §154 append hợp pháp 08:40Z — xem F-227-T4-14).
- (h) Chuỗi 0 lượt hợp lệ lặp lại 10 lần ĐỨT — chân yên của FULL PASS đợt 227 ĐẠT.
- (i) **(q) đợt 227 (tính từ aggregate-226 BẢN PARENT 54.459 B / `0af70ac3`, theo §14.2 (q)-226 bản parent + GAP §154 — KHÔNG dùng số của T10-226): parent-226 = 263; T10-227 trước 263 → sau 264; điều phối-227 = 265; parent-227 trước 265 → sau 266.** (Chuỗi ENOSPC dùng 73 → 74 theo (m)-226 bản parent; #171 FINAL thuộc T2-227.)
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round227-t4/`):
  `poll-wait-t4-227.sh` md5 `cf96f2d2e23c5e3d0572d641199934ef`,
  `run-attempt-227.sh` md5 `f9b49ec09471e301db32cc2a12e2fa6d`,
  `run-analyzers-227.sh` md5 `ca232bccef25f3b31274626e1db91b88`,
  `distinct-seq-227.py` md5 `65d26aa266c4d29d8a5318026ae10f40`,
  `spike-report-227.py` md5 `adadb0d53063d4ff9d8c2f3d4371331b` (kế thừa bản 226, đổi token),
  `check-files-227.sh` md5 `9825de195fa439341289ab99d422717c` (MỚI — thêm 10 analyzer, nợ (a)-227).
  KHÔNG stage: `stats-227.py`, `build-median-chain-227.py`, `median-chain-227.json`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `scan-windows-227.py`, `scan-windows-227-outer.py` — file làm việc trong `hidden_files/round227-t4/` (`median-chain-227.json` là danh sách đầy đủ 56 median đã xác minh;
  sổ đề xuất att2 vẫn là đề xuất, chưa thăng cấp). Không stage lại probe/b.json (byte-identical với đợt 221/222/224/225/226,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb chỉ đổi token 226→227.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round227-t4.txt`.

## Phụ lục A — số liệu poll (stats-227.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 08:51:10Z, boot 11d65114; RAM 1.933 MB; load1<2 0/1, load5<2 0/1;
  gate0 T5=1 (cờ T5-227 đã có — POSTBOOT #172 poll0 PASS 08:39:11Z); lock không=1; dpkg 1519→1519. Blockers=0.
- **Instance 2 (poller thật):** 30 poll, 08:51:16–09:16:24Z, boot 11d65114;
  RAM min 862 max 2.861, ≥1024 28/30, 500–1023 2/30, <500 0/30; load1<2 14/30, load5<2 2/30, blockers>0 3, apt>0 0;
  gate0 T5=30, T4-check-only=0, khong-dat=0; lock không=30; dpkg 1519→1519.
- **Tổng poll thật: 31;** RAM min 862 max 2.861; ≥1024 29/31; <500 0/31.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 2/31 (#29 09:12:25Z — mở W1a; #30 09:16:24Z — mở W1b).
  (Poll test không đủ load1<2 nên không tính vào 2 poll đủ điều kiện tải.)
  6 poll có DECODE (#23–#28, 09:07:54–09:11:40Z) — mọi dòng log của 6 poll này chỉ đệm bộ nhớ, xả ra file lúc poll #29 (xem §7).

## Verdict (đóng cờ)

- **Yên #94: 1/1 HỢP LỆ (attempt2).**
  Att1 (#172): 20/20 exit 0, median 52,0 ms, LOP B VI PHẠM (B2: load1 max 4,02 — 2 mẫu 4,02 trong cửa đo, pass 19–20).
  Att2 (#172): 20/20 exit 0, median 53,0 ms, LOP B ĐẠT 5/5 (load1 max 2,62, RAM min 1.173 MB, 0 spike ≥3,0).
- Chuỗi 0 lượt hợp lệ ĐỨT ở lần thứ 10 (#84→#93). P3' 60 → 61 lượt. Chuỗi median n=55 → 56, mean 47,8818 → 47,9732 (gap 5 lượt lịch sử KHÔNG ĐỔI).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 1 event ở att2 (max +7f) — chuỗi 0 event của đợt 226 KHÔNG kéo dài (F-227-T4-4).
  Spike ngưỡng 3,0: att1 20 (14 trong cửa đo, 2 vượt 4 — B2 vi phạm đã đúng, không cần đính chính); att2 0.
- W1: T4 đề xuất 0 vi phạm mới (F-227-T4-8 4 file analyzer cùng giây với W1b mở — bằng chứng thứ tự + birth-time nano-giây; F-227-T4-12 vite-lock của chính T4 — miễn);
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã có LIMITS).
- Nợ (a)/(b)/(c)-227 ĐÃ TRẢ: analyzer vào check-files (10 script, md5) + poller port-bound waiter (0 ghi file trong cửa DECODE — 6 poll DECODE-2 đệm bộ nhớ, xả sau khi cờ gỡ) + log poller đầy đủ cho T10 đối chiếu biên cửa DECODE (DECODE-1 + DECODE-2 kèm khung poll + mtime cờ + `decode-windows-227.txt`).
- F-227-T4-1 (poller viết lại + analyzer vào check-files — nợ ĐÃ TRẢ) + F-227-T4-2 (att1 B2 sát ngưỡng, nguồn tải không xác định được) + F-227-T4-3 (att2 hợp lệ — lượt hợp lệ đầu tiên kể từ đợt 215) + F-227-T4-4 (lag5 1 event ở att2) + F-227-T4-5 (probe lặng 117 s / 118 s) + F-227-T4-6 (P3' 60 → 61; sổ đề xuất 158/161 — chưa thăng cấp; valid_rounds 49 không phải số lượt hợp lệ) + F-227-T4-7 (chuỗi median 56, mean 47,9732; sửa range quét + claimed_P3) + F-227-T4-8 (4 file analyzer cùng giây W1b mở — dương tính giả 1 s) + F-227-T4-9 (2 cửa DECODE — DECODE-1 khớp T2, DECODE-2 đầy đủ biên) + F-227-T4-10 (T9-227 chưa đóng) + F-227-T4-11 (chờ gate mở lần đầu ~21m09s; boot #172 không đổi) + F-227-T4-12 (vite-lock của chính T4 — miễn) + F-227-T4-13 (MEMORY.md đổi trên đĩa ~08:49Z — chỉ ghi provenance) + F-227-T4-14 (GAP §154 append hợp pháp + aggregate ổn định).
