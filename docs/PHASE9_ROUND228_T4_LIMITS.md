# PHASE9_ROUND228_T4_LIMITS.md — T4 đợt 228 (yên #95 trên boot #175 đề xuất)

T4 đợt 228 — luồng YÊN: đo yên #95 + gate W1. Editing Core — Audio Mixer, đợt thứ 38 theo hướng mới.
Đợt 228 mở trên boot #175 đề xuất (run d7b65d91) — boot #174 chết 20:34:37Z TRƯỚC khi đợt mở 74 s (sống 10.934 s);
yên #95 đo HOÀN TOÀN trên boot #175 (không reboot trong lúc polling/đo — xem F-228-T4-15).
Hạn cờ ~23:00Z, hạn cứng 23:35:51Z 03/12/2026. T4 đóng cờ 21:25Z (xem .done).
T4 chạy 2 attempt 21:02–21:10Z (att2 HỢP LỆ → poller thoát sớm, KHÔNG chạy attempt thứ 3 — ngân sách dùng 2/3).

## §1. Verdict — ĐẠT: yên #95 1/1 lượt hợp lệ (attempt2)

- **Yên #95: 1/1 lượt hợp lệ (attempt2).** Poller thoát 21:10:50Z (exit 0 — LUOT HOP LE).
- **2 đợt hợp lệ liên tiếp (#94 đợt 227 + #95 đợt này)** — chuỗi 0 lượt hợp lệ GIỮ 0 (đợt 227 đã đứt ở lần thứ 10, #84 → #93).
- Att1 wedged 4/20, exit 3 (kẹt rAF/renderer ở pass 5, KHÔNG do tải — load1 max 1,87); att2 median 48,0 ms + LOP B ĐẠT 5/5 (load1 max 0,99 — lượt sạch nhất từng ghi về tải; 0 spike ≥3,0 cả hai attempt).
  Cả hai attempt đều median 48,0 — lần đầu hai attempt một đợt cùng median 48,0 (att1 chỉ 4/20 nên không tính verdict).
- P3' **61 → 62 lượt** (§3). Chuỗi median **n=56 → 57, mean 47,9732 → 47,9737** (§4). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5: **0 event ở att2** (att1 không flip — không phân tích được) — **chuỗi 0 event MỚI = 1** (đợt 227 có 1 event nên chuỗi của 226 không kéo dài; xem F-228-T4-5).
- P1 att2 **DUNG** (3/3, p=0,00176 — đợt 227 YẾU, p=0,0203); P3-A1 SAI (3/3, p=0,0109); P7 DUNG.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212; mọi poll đều `tree=YES`.
- **Chân yên của FULL PASS đợt 228: ĐẠT (1/1).**
- T9-228 CHƯA ĐÓNG lúc T4 đóng — B2 #39 / live-check #47 / chuỗi birefnet xem LIMITS T9-228 (§5).

## §2. Hai attempt (cả 2 trên boot #175 đề xuất — btime 1796330077 = 20:34:37Z 03/12/2026, boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`)

| Attempt | Cửa W1 (marker) | JSON → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 21:02:29–21:06:36Z | 4/20 (21:03:00Z, lần cuối thành công) → 21:06:31Z | 4/20, exit 3 (wedged) | 48,0 ms (n=116; p90 81,5; max 175; min 29; hậu flip n=0) | ĐẠT 5/5 |
| att2 | W1b 21:06:38–21:10:20Z | 20/20 (21:08:16Z) → 21:10:13Z | 20/20, exit 0 | 48,0 ms (n=591; p90 70,0; max 107; min 28; hậu flip 49,0) | ĐẠT 5/5 |

- **att1 (W1a, gate poll #24 21:02:29Z: load1 0,83, load5 1,97, RAM 2.009 MB, gate0=T4-check-only pb_age=3, apt=0, dpkg 1519).**
  LOP B ĐẠT 5/5: sampler n=119, load1 max 1,87, RAM min 1.009 MB (0/119 mẫu <500; 2 mẫu <1024); B1 ĐẠT (load5 lúc kết thúc 1,35); B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 625.518 B (partial 4/20). Load1 trung bình theo pass: 1,02 → 1,87, TĂNG theo pass (r=+0,91 trên 4 pass — chỉ mô tả, n=4); median theo pass 38,0–56,0.
  **KHÔNG HỢP LỆ: wedged 4/20, exit 3** (dù median 48,0 ≤ 60 và LOP B đạt — fail-closed theo F-214-T4-3(i), xem F-228-T4-1).
  (c2)=0 — không seq (không flip). Wallbands: 0–20k median 43,5 (n=80) / 20–32k median 55,5 (n=36); không có tick sau 32k (trang kẹt). Labellag/lag5: KHÔNG PHÂN TÍCH ĐƯỢC (không flip).
- **att2 (W1b, gate poll #25 21:06:38Z: load1 0,60, load5 1,35, RAM 1.634 MB, gate0=T4-check-only pb_age=0).**
  LOP B ĐẠT 5/5: sampler n=99, load1 max 0,99, RAM min 827 MB (0/99 mẫu <500; 28 mẫu <1024), load5 lúc kết thúc 0,93; B1/B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 3.292.786 B. Load1 trung bình theo pass: 0,38–0,69, PHẲNG suốt 20 pass (cao nhất 0,69 ở p20); median theo pass 38,0–57,0; r=+0,22.
  **HỢP LỆ: 20/20 + LOP B ĐẠT 5/5 + median 48,0 ≤ 60 — YÊN #95 1/1.**
  (c2) 3 seq [326, 400, 424] DAT (xem §3). Wallbands median theo pass: 42,0 (0–20k) / 48,0 (20–32k) / 49,0 (32–45k) / 47,5 (45–62k) / 49,0 (62–70k) / 48,0 (70–80k) — phẳng. F6' ĐÓNG (100% pixel-verified, 348/348 blendTick hậu-flip trong ±500 ms của log). Labellag (b) max 3f (n=124), 0 occ ≥5f. Lag5 0 event.
- **F-228-T4-6 — probe lặng 117 s att2** (JSON 20/20 21:08:16Z → inner-end 21:10:13Z = 117 s). Lần thứ 15 mẫu này lặp theo đợt (F-213/214/215/216/217/218/219/220/221/222/224/225/226 + 227 att1 117 s; att2 đợt 227 là 118 s — lần duy nhất lệch khỏi 117 s; đợt này về lại 117 s). Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch.
  att1 không có probe lặng chuẩn (trang wedged: partial cuối thành công 21:03:00Z → pass-timeout 21:05:00Z → 3 fetch timeout 21:05:05–21:06:30Z → partial ghi lại 21:06:30Z → inner-end 21:06:31Z).

## §3. (c2) + P3' — 61 → 62 lượt (att2 HỢP LỆ)

- **(c2): att1 0 seq (không flip); att2 3 seq [326, 400, 424].**
- **att1: (c2)=0** — không có seq để kiểm P3'/P1/P3-A1/P7 (trang kẹt trước flip; stall "không tính được"). Seq của att1 KHÔNG đưa vào sổ (không có gì để đưa).
- **att2 seq 326: DAT** (stall_truoc=3; covered 1/1, delta +28 ms); **seq 400: DAT** (stall_truoc=5; covered 1/1, delta −23 ms); **seq 424: DAT** (stall_truoc=3; covered 1/1, delta −22 ms).
  P1 att2: **DUNG** (3/3 seq gần run-end, baseline 42/348 = 0,1207, p=0,00176 — n=3 ≥ 3, p < 0,01); P3-A1 att2: **SAI** (3/3 đóng băng-tại-tick, baseline 77/347 = 0,2219, p=0,01093 — vượt 0,01 sát nút); P7: **DUNG** (làm yếu desync — tre ≥+1f: 0 entry).
  P3' att2: 3/3 seq stall≥2 — P3' DAT. So với đợt 227 (P1 YẾU 2/2 p=0,0203; P3-A1 YẾU 2/2 p=0,0650): đợt này P1 ĐỦ ĐIỀU KIỆN DUNG nhờ n=3 + p<0,01; P3-A1 vẫn chưa đủ (p=0,0109 > 0,01).
- **P3' 61 → 62 lượt** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 224/238 occ = 158/161 distinct-seq, P7 158/158 — các phân số tích lũy GIỮ NGUYÊN số liệu từ đợt 215, chờ T10/parent quyết cách cập nhật khi thăng cấp sổ; xem F-228-T4-3).
  Sổ cơ sở đợt này là `distinct-seq-ledger.json` (= bản sao `distinct-seq-ledger-227-proposed.json`: 158/161 distinct, occ 224/238, valid_rounds_p3 49).
  Sổ đề xuất mới đã ghi: `distinct-seq-ledger-228-proposed.json` (159 distinct DAT / 162 distinct tổng, occ 227/241 — cộng seq 400 MỚI vào seen_c2 + seen_dat; seq 326 + 424 ĐÃ CÓ trong sổ nên không cộng thêm distinct, chỉ cộng occurrence).
  Sổ đề xuất CHƯA THĂNG CẤP — T10/parent phán việc thăng cấp.
  LƯU Ý (F-228-T4-3, cùng cảnh báo F-227-T4-6/F-226-T4-7): sổ đề xuất ghi `valid_rounds_p3` 50 — đây là số lượt-chạy-đóng-góp của script distinct-seq, KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng là **62** (61 + att2 đợt này). Không trích 50 (hay 49 của sổ cơ sở) làm số lượt hợp lệ.

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=56 → 57 lượt, mean 47,9732 → 47,9737 (verified_core), min 39,0, max 60,0, 0 lượt vượt 60.**
  Ghi chú hai mean: strict-valid 46 lượt có mean 47,9783; verified_core 57 lượt (46 strict-valid + 11 lượt kỷ P 128–138) có mean 47,9737 — hai con số khác nhau là đúng, không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round228-t4/median-chain-228.json`
  (187 attempt quét (+2 so với 185 đợt 227); strict-valid 46; verified_core 57, mean 47,9737; entries đợt 228: att1 48,0 exit 3 lopb True invalid (exit=3); att2 48,0 exit 0 lopb True valid (hop-le)).
  Gap với 62 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-228.py` (range tới đợt 228, 128–228; `claimed_P3_luot` 61 → 62 + công thức gap sửa theo — cùng mẫu F-227-T4-7).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f ở att2 trong khối `skippedLatest=1`
  (att2 max 3f n=124; att1 không flip nên không có số liệu labellag — không tính vào chuỗi).
  Khối đối chứng `skippedLatest=0`: att2 0 occ ≥5f (max 4f, n=572).
  T2-228 LIMITS đã có lúc T4 đóng (21:25Z) nhưng T4 chỉ ghi đề xuất (cùng mẫu đợt 216/217/218/219/220/221/222/224/225/226/227 — T2 không phán chuỗi labellag).
- **Lag5: att1 KHÔNG PHÂN TÍCH ĐƯỢC (không flip); att2 0 event.**
  **Chuỗi 0 event MỚI = 1** (đợt 226: 0 event; đợt 227: 1 event ở att2, max +7f — chuỗi của 226 KHÔNG kéo dài; đợt 228: 0 event → chuỗi mới bắt đầu ở 1). Khối chính `skippedLatest=1` của att2 đều 0 occ ≥5f — chuỗi labellag (b) 0 occ KHÔNG đứt. T4 ghi để T10/parent theo dõi (lag5 không nằm trong luật verdict yên — chỉ theo dõi).

## §5. B2 + live-check + spike-report ngưỡng 3,0 — T9-228 CHƯA ĐÓNG (F-228-T4-14)

- **T9-228 CHƯA ĐÓNG lúc T4 đóng (21:25Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-228.**
  Daemon T9-228 vẫn chạy lúc T4 đóng (`b2-spikes.log` + `ram-sampler.log` đang cập nhật; T9 đã chạy `sampler-autotrigger.py --dry-run` suốt đợt — xuất hiện trong ps-before/after cả 2 attempt của T4).
- **Spike-report ngưỡng đúng 3,0 (script `spike-report-228.py`, kết quả đầy đủ trong `spike-report-228-out.txt`):**
  Cửa đo = probe-start .. JSON 20/20 (20 pass đo tickCost); cửa lặng = JSON 20/20 .. inner-end; cửa W1 = CUA YEN MO .. W1-ACTIVE xoa.
  | Attempt | Sampler n | Spike ≥3,0 | Trong cửa đo | Vượt 4 (phạm B2) | load1 max |
  |---|---|---|---|---|---|
  | att1 | 119 | **0** | 0 | 0 | 1,87 |
  | att2 | 99 | **0** | 0 | 0 | 0,99 |
  **Phán về verdict LOP B: KHÔNG cần đính chính verdict nào.**
  - att1: 0 spike — LOP B ĐẠT 5/5 đã ghi trong classb là ĐÚNG. Wedge của att1 KHÔNG do tải (load1 max 1,87, 0 spike) — xem F-228-T4-1.
  - att2: 0 spike — lượt sạch nhất từng ghi về tải (load1 max 0,99; đợt 227 att2 là 2,62), phù hợp verdict LOP B ĐẠT 5/5.
- **Số liệu đối chiếu từ phía T4 (chỉ dùng làm đối chiếu):**
  `ram-sampler.log`: mẫu trong mỗi cửa (log daemon, miễn theo (p2)).
- Top process trong các cửa (theo ps-before/after của T4 — snapshot tức thời):
  W1a — vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run); không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1b — vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run) + vòng chờ gate của một luồng khác (bash loop kiểm W1/DECODE mỗi 30 s, nhẹ); không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  (F-228-T4-12: F-227-T4-2 KHÔNG tái diễn — đợt này không có B2 vi phạm nào để điều tra nguồn tải; xem dưới.)
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-228.
- P3/P4/T8/T56-228 cũng CHƯA ĐÓNG lúc T4 đóng (xem §8 (d)); P1/P2/T01/T2/T5/T7-228 đã đóng.

## §6. GST / apt / postboot — boot #175 (đề xuất)

- **Boot #175 (đề xuất T01-228)** (btime 1796330077 = 20:34:37Z 03/12/2026; boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`):
  **Survey T01-228 11/12 nguồn khớp + 1 chưa tồn tại** (POSTBOOT #175 CHƯA TỒN TẠI lúc T01 đóng 20:51Z — xem F-228-T4-13); T4 đối chiếu độc lập 3 điểm neo lúc mở lượt (20:39Z): uptime -s = 2026-12-03 20:34:37, /proc/stat btime 1796330077, boot_id 19114ccf — KHỚP; kiểm lại trước khi đóng 21:17Z — KHÔNG ĐỔI, không reboot trong đợt.
  POSTBOOT #175 PASS 21:11Z (T56-228, `round228-t56/POSTBOOT_PASS` 315 B — SAU khi poller T4 thoát 21:10:50Z; xem F-228-T4-13).
  **#174** (đề xuất T01-228: btime 1796319143 = 17:32:23Z 03/12, boot_id `e89d21fc`, sống 10.934 s): **CHỈ ĐÁNH SỐ, không xác nhận chính thức** (không có T01 survey trong đời #174, không có POSTBOOT — tiền lệ #169); FINAL #174 thuộc T2-229 (kỳ vọng UNDETERMINED).
  **#173**: sống 201.998 s (09:25:45Z 01/12 → 17:32:23Z 03/12 ≈ 56,1 giờ — đính chính brief "7.209 s" là tuổi thọ của #172); FINAL #173 = 1 (T2-228, xem §8).
  **#172**: XÁC NHẬN đứng (marker 112 → 113); FINAL #172 = 1 (T2-228).
- dpkg.log: 1519 → 1519 dòng trong lúc polling và trong cửa attempt (delta 0).
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0; B4 ĐẠT cả 2 attempt).
  Lưu ý: dpkg.log #175 RESET theo reboot (dòng đầu 20:35:42 "startup packages configure", md5 `80538a0a` — trùng 1.519 dòng với #172 nhưng md5 khác; xem F-228-T01-2).
- vite chạy được (probe 20/20 att2; att1 wedged do trang, không do vite — xem F-228-T4-1).
- RAM (quan sát): poll min 1.634 MB (poll #25 21:06:38Z, lúc mở gate att2); poll max 3.656 MB.
  RAM min theo attempt: att1 1.009 MB → att2 827 MB (att1: 0 mẫu <500; 2/119 mẫu <1024; att2: 0 mẫu <500; 28/99 mẫu <1024 — RAM eo hẹp dần trong att2, mean theo pass 1.184 → 873 MB; chuỗi E-247 xem T9-228; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-228.py — `hidden_files/round228-t4/poll-t4.log`)

- Tổng **26 poll thật** (1 test + 25 instance thật), 20:44:58–21:06:38Z, boot 19114ccf duy nhất (không reboot giữa lúc polling).
  RAM 1.634–3.656 MB (≥1024: 26/26; <500: 0/26); load1<2 10/25, load5<2 2/25 (instance thật); blockers (comm-based) >0 2 poll; apt>0 0 poll;
  gate0 T4-check-only=13, khong-dat=12, T5=0; lock không=25; dpkg 1519→1519.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 2/26** —
  #24 21:02:29Z (mở W1a), #25 21:06:38Z (mở W1b).
  Chỉ 2 poll trong 25 poll thật mở được cửa — các poll còn lại bị chặn bởi tải (load5 >2 kéo dài) / DECODE (xem dưới).
- Chờ gate mở lần đầu: **~17m21s** (poll #1 20:45:08Z → #24 21:02:29Z). Nguyên nhân chính: load5 >2 tới ~21:02Z + cờ DECODE chặn 11 poll (#5–#15) + gate0 rơi về khong-dat 12 poll do check-only quá hạn trong lúc DECODE (xem F-228-T4-11/F-228-T4-13).
- Chờ gate giữa att1 và att2: **~2 s** (W1a đóng 21:06:36Z → gate #25 21:06:38Z; analyzer att1 + eval xong trong 2 s — tải đã rất thấp lúc đó).
- Blockers>0 ở 2 poll (comm-based): #2 20:45:53Z (vite preview :5193 của luồng khác); #4 20:47:24Z (vite preview :5193). Cả hai đều là vite của luồng khác, thoáng qua, không chặn cửa nào khi gate mở (mọi poll mở cửa đều blockers=0).
- **Poll test ghi đúng hạn cắt 22:30Z — không lặp F-220-T4-9/F-221-T4-10:**
  dòng TEST-start 20:44:58Z ghi đúng "deadline=2026-12-03T22:30:00Z"; `DEADLINE_S` trong script ĐÚNG là 22:30Z. Chuỗi header đã sạch từ đợt 222.
- Kiểm tra file bắt buộc (quyết đợt 158): `check-files-228.sh` chạy ĐẠT lúc setup (20:44Z — đủ file, md5 đúng: probe `4291e539`, b.json `078938cf`, vite config `e3e874e1`, preview.tsx `4ee77197`, CẢ 10 script analyzer đã kiểm) VÀ trước mỗi attempt (poller gọi trước run-attempt — cả 2 lần đều ĐẠT, không lần nào chặn attempt).
- Ghi chú setup: trước khi polling bắt đầu (20:39–20:44Z), T4 chạy vài lệnh find/grep rộng để tìm file aggregate-227 bản parent (lúc đó chưa biết đường dẫn chính xác trong `docs/`); các lệnh này còn chạy nền sau khi trả kết quả — T4 đã kill bằng PID chính xác (không dùng `pkill -f` sau khi một lệnh pkill tự giết shell của chính nó vì pattern trùng dòng lệnh) TRƯỚC poll #1 20:45:08Z. Chúng không chồng lấn poll/attempt nào; tải lúc poll #1 (load1 4,90) là tải của 12 luồng đợt 228 đang khởi động, không phải của T4.

### DECODE-MEASURING trong đợt — 1 cửa sổ (luật hợp nhất §7.2)

- **Cửa DECODE-228 (P3-228, TRONG lúc polling): 20:48:09Z → 20:56:27Z theo poll (~498 s).**
  Poller ghi rõ: `DECODE-WINDOW-MO 20:48:09Z (mở giữa 20:47:24Z poll #4 flag=0 và 20:48:09Z poll #5 flag=1)` +
  `DECODE-WINDOW-DONG 20:48:09Z..20:56:27Z (đóng giữa 20:55:42Z poll #15 flag=1 và 20:56:27Z poll #16 flag=0; dài ~498 s theo poll)`.
  Cờ DECODE CÓ trong 11 poll: #5–#15 (20:48:09–20:55:42Z). Poller giữ gate đóng đúng cả 11 poll (decode-flag=1 chặn mở cửa — poll #24 đủ tải mới mở được sau khi cờ gỡ + gate0 hồi lại).
  Mốc hẹp hơn: mtime cờ 20:51:10Z (T2-228 §8 — T2 định ghi lúc 20:53:39Z đã HỦY vì marker hiện; marker vắng lúc T2 kiểm 20:57:18Z) — nằm trong khung poll, KHỚP. P3-228 chưa đóng lúc T4 đóng nên chưa có tái dựng biên hẹp từ log P3 — T10 đối chiếu khi P3 đóng.
  **Không có cửa DECODE nào trong lúc 2 attempt chạy** (decode-flag=0 ở cả 2 poll mở cửa #24/#25; W1a/W1b đều sạch DECODE).
  Tóm tắt đầy đủ cho T2-228/P3-228 đối chiếu biên cửa trong `decode-windows-228.txt` (trích từ poll-t4.log lúc poller thoát).
- **F-228-T4-11 — POLLER ĐÃ SỬA THEO LUẬT HỢP NHẤT (nợ (b)-227 ĐÃ TRẢ từ đợt 227): 0 lần ghi file trong cửa DECODE.**
  Trong 11 poll có DECODE (#5–#15), poller ghi đúng 11 dòng "check-only BO QUA (DECODE-MEASURING dang bat — no F-227-T4-2)" vào BỘ NHỚ ĐỆM (không ghi file lúc đó) và KHÔNG chạy postboot-check, KHÔNG ghi file `postboot-t4-228-gate0wait-*.log` nào trong cửa. Bằng chứng: gate0wait log chỉ có 4 file (1, 17, 21, 25 — đều ngoài cửa); danh sách gate0wait (1, 17, 21, 25) ∩ 11 poll DECODE = ∅; toàn bộ 11 poll + 11 dòng BO QUA + 2 dòng DECODE-WINDOW xả ra poll-t4.log/chain-t4.log lúc poll #16 (20:56:27Z, sau khi cờ gỡ).
  Hệ quả của việc bỏ check-only trong DECODE: PB_AGE tăng 4 → 14 trong cửa, nên gate0 rơi về `khong-dat` ở 12 poll (#5–#16 — 11 poll DECODE + poll #16 vẫn quá hạn); check-only chạy lại ở poll #17 (i%4==1) đưa gate0 về T4-check-only. Đây là hành vi ĐÚNG theo luật (không ghi trong cửa bằng mọi giá) — giá phải trả là 12 poll gate0 không đạt.
  Test poller chạy 20:44:58Z khi DECODE chưa bật (decode-flag=0) → exit 7, ĐẠT (gate0 T4-check-only, postboot_exit=0, tree YES).

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-228.py` (356.190 file mtime + 356.190 file birth-time: repo-1 + hidden_files; mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`).
Cửa dùng theo marker (mở → đóng ngoài): W1a 21:02:29–21:06:36Z, W1b 21:06:38–21:10:20Z.
Khe inner-end → đóng ngoài (21:06:31–21:06:36Z; 21:10:13–21:10:20Z) nằm trong cửa W1 nên đã quét chung: 0 file mtime cả 2 khe (xem bảng dưới).
Quét lần 2 (`scan-windows-228-outer.py`, cùng cửa) cho kết quả IDENTICAL về nội dung cửa (chỉ tổng file quét lệch 1: 356.190 → 356.191 — 1 file mới xuất hiện giữa 2 lần quét, ngoài cửa).

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round228-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 21:02:29–21:06:36Z | **0 file** | **0 file** | 11 file (10 T4 tự + **P2 LIMITS** — xem F-228-T4-7) |
| W1b 21:06:38–21:10:20Z | **1 file (T7 LIMITS)** | **0 file** | 13 file (12 T4 tự + **T7 LIMITS** — xem F-228-T4-8) |

- T9-method cross-check: T9-228 CHƯA ĐÓNG lúc T4 đóng nên chưa có cross-check độc lập — T9 đối chiếu khi đóng (F-228-T4-14).
- Birth-time scan: W1a đúng 10 file của chính T4 được TẠO trong cửa (ps-before/dpkg/apt/marker/vite-log/load-mid/run-webkit/JSON/stop-sampler/ps-after att1) + 1 file của P2; W1b 12 file của chính T4 (2 file analyzer att1 + postboot gate0wait-25 + 10 file att2 — xem F-228-T4-9) + 1 file của T7.
- **Điểm mù quét mtime (F-214-T4-4):** `vite-lock-v2.log` append trong CẢ 2 cửa
  (RELEASED 21:06:36Z W1a, hold 247 s + RELEASED 21:10:20Z W1b, hold 209 s) nhưng quét mtime chỉ thấy lần append cuối — đối chiếu nội dung log (F-228-T4-10).
  TICKET+ACQUIRED W1a NGAY KHI cửa mở (21:02:29Z — ngoài cửa đo); W1b TICKET 21:06:51Z sau cooldown 13 s (21:06:38Z → 21:06:51Z).
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 228: 2 ỨNG VIÊN vi phạm từ phía luồng khác** (F-228-T4-7 P2 trong W1a + F-228-T4-8 T7 trong W1b — cả hai đều là file LIMITS của luồng khác được TẠO trong cửa yên của T4, không phải log daemon miễn trừ); **0 vi phạm từ phía chính T4** (xem F-228-T4-9/F-228-T4-10 — cả hai đều là ghi của chính T4 / bookkeeping khóa đo, có bằng chứng thứ tự + nano-giây).
  Log daemon (b2-spikes/ram-sampler) miễn theo (p2).
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã có LIMITS — xem LIMITS T2-228 §7–§8: 0 vi phạm trong phạm vi T2-228, đóng cờ ~21:00Z — TRƯỚC 2 sự kiện của T4).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-227 BẢN PARENT 105.561 B / md5 `c2ec0f08` (kiểm trên đĩa lúc mở lượt 20:39Z + kiểm lại 21:17Z — KHỚP brief cả hai mốc, KHÔNG ĐỔI).
  GAP sau §156 (T01-228 append hợp pháp 20:49:51Z): 1.555.669 B / md5 `6eb7fcdfe0a406d29b0e663a639e9be4`, 2.926 dòng, §156 tại dòng 2920, §155 nguyên vẹn tại dòng 2913 — KHỚP từng số với LIMITS T01-228 §2/§7 (xem F-228-T4-15).
  Các quyết liên quan T4: (b)/(c)-227 poller DECODE + analyzer check-files (nợ đã trả từ đợt 227 — F-228-T4-11); (g)-225 luật W1 siết + chuỗi 0 vi phạm W1 **0 → 1** (sau vi phạm F-226-T4-1/F-226-P4-5, theo T2-228 §7.4/§8); (m)-227 n 85/99, ENOSPC chuỗi 75 (T2-228 FINAL #172/#173); (q)-227 parent-227 = 267; luật hợp nhất W1/DECODE T2-226 §7 (hiệu lực từ đợt 227).
- **F-228-T4-1 — att1 WEDGED 4/20, exit 3 (pass 5 timeout 120 s, kẹt rAF/renderer — KHÔNG do tải).**
  Pass 5 không tiến trong 120.000 ms wall-clock (21:03:00Z → 21:05:00Z); cả 3 fetch writePartial (tickCost n=116, blendTick n=96, c2DrawLog n=227) TIMEOUT 30 s rồi ghi partial JSON 4/20, thoát 3 (21:06:30–21:06:31Z). Cùng chữ ký F-213-T4-2/F-214-T4-6 (wedged 17/20 đợt 214) — lần wedged thứ 4 trong 6 đợt gần nhất có wedge (213: 2, 214: 1, 228: 1).
  Wedge KHÔNG do tải: load1 max 1,87, 0 spike ≥3,0, ps-before/after không có process nặng của luồng khác; vite sẵn sàng trong 243 ms. Đây là lỗi trang/renderer (cùng lớp với kẹt #36 của T8-227 — WebKit đóng băng — nhưng khác trigger: T8 kẹt ở sampleFor, T4 kẹt ở rAF pass 5; T8-228 theo dõi).
  Theo F-214-T4-3(i) parent đã chọn (fail-closed ĐỨNG): att1 KHÔNG tính lượt — không cập nhật chuỗi median/P3' cho att1; cơ số đợt 228 là chuỗi median n=56 + P3' 61 (theo (m)-227/T2-228).
- **F-228-T4-2 — att2 HỢP LỆ — yên #95 1/1; lượt sạch nhất từng ghi về tải.**
  att2: 20/20 exit 0, LOP B ĐẠT 5/5, median 48,0 ≤ 60 — đủ cả ba điều kiện. Load1 max 0,99 (thấp nhất từng ghi cho một attempt hợp lệ; đợt 227 att2 là 2,62), 0 spike ≥3,0, load1 theo pass phẳng 0,38–0,69.
  P1 DUNG (3/3, p=0,00176) — khác đợt 227 (YẾU 2/2, p=0,0203); P3-A1 SAI sát nút (p=0,0109 > 0,01); P7 DUNG. Median 48,0 là median thấp nhất của một lượt hợp lệ kể từ #83 (53,0 đợt 215; #94 53,0 đợt 227) — bằng chứng mới cho câu hỏi ngưỡng (F-224-T4-7/F-226-T4-4): khi tải nền hạ đủ (load1 max 0,99), median về 48,0 — ngưỡng 60 ms vẫn phân biệt được lượt sạch-tải và lượt nhiễm tải. T4 KHÔNG đề xuất đổi ngưỡng (chỉ parent đổi).
- **F-228-T4-3 — P3' 61 → 62; sổ đề xuất 159/162 distinct, occ 227/241; `valid_rounds_p3`=50 KHÔNG phải số lượt hợp lệ.**
  Sổ đề xuất `distinct-seq-ledger-228-proposed.json` xây từ att2 (lượt HỢP LỆ): seq 400 MỚI + seq 326/424 ĐÃ CÓ → distinct 158/161 → 159/162, occ 224/238 → 227/241. Sổ CHƯA THĂNG CẤP — T10/parent phán.
  Seq của att1: (c2)=0 nên không có gì để ghi (khác đợt 226 — đợt 226 đưa seq 97 của att1 không hợp lệ vào sổ đề xuất vì đó là attempt duy nhất có seq; đợt này att1 không có seq nào).
  Các phân số tích lũy P1 259/264, P2 254/255, P3-A1 224/264, P7 158/158 GIỮ NGUYÊN số liệu từ đợt 215: chúng là text tĩnh carry-forward trong `stats-*.py` từ đợt 215 (không có script nào tính lại theo từng đợt), T4 không tự suy ra cách cập nhật — chờ T10/parent quyết khi thăng cấp sổ. Verdict riêng của att2: P1 DUNG (3/3, p=0,00176), P3-A1 SAI (3/3, p=0,01093), P7 DUNG.
  LƯU Ý: sổ đề xuất ghi `valid_rounds_p3` 50 — đây là số lượt-chạy-đóng-góp của script distinct-seq (cộng 1 mỗi lần chạy, bất kể hợp lệ hay không), KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng là **62**. Không trích 50 làm số lượt hợp lệ (cùng cảnh báo F-227-T4-6/F-226-T4-7).
- **F-228-T4-4 — chuỗi median n=56 → 57, mean 47,9732 → 47,9737; gap 5 lượt lịch sử KHÔNG ĐỔI.**
  verified_core 57 lượt (46 strict-valid + 11 lượt kỷ P 128–138), mean 47,9737, min 39,0, max 60,0, 0 lượt vượt 60. Strict-valid 46 lượt, mean 47,9783.
  Gap với 62 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2). Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — đã biết từ đợt 212).
  Sửa trong script đợt này: `build-median-chain-228.py` range quét đã sửa 128–227 → 128–228 (bản sao chép từ 227 còn range cũ nên lần chạy đầu quét thiếu đợt 228 — đã phát hiện và chạy lại, số liệu trong `median-chain-228.json` là bản đã sửa); `claimed_P3_luot` 61 → 62 + công thức gap sửa theo (cùng mẫu F-227-T4-7).
- **F-228-T4-5 — lag5 0 event ở att2 (att1 không flip) — chuỗi 0 event MỚI = 1; labellag (b) 0 occ GIỮ 0.**
  att2 lag5: 0 event. att1: KHÔNG PHÂN TÍCH ĐƯỢC (không flip — labellag/lag5 đều ghi "KHONG CO FLIP"). Khối chính `skippedLatest=1` của att2 0 occ ≥5f (max 3f) — chuỗi labellag (b) 0 occ KHÔNG đứt (đề xuất).
  Lịch sử lag5: đợt 221: 1 event ở att1; đợt 222: 1 event ở att2; đợt 224: 1 event ở att1, max +5f; đợt 225: 1 event ở att2, max +17f — lớn nhất từng ghi; đợt 226: 0 event; đợt 227: 1 event ở att2, max +7f; đợt 228: 0 event (chuỗi mới = 1). T4 ghi để T10/parent theo dõi.
- **F-228-T4-6 — probe lặng 117 s att2** (xem §2; lần thứ 15 mẫu này lặp theo đợt; đợt 227 att2 118 s là lần duy nhất lệch khỏi 117 s — đợt này về lại 117 s).
- **F-228-T4-7 — P2 LIMITS được TẠO TRONG W1a (ứng viên vi phạm W1 — parent/T10 phán).**
  `docs/PHASE9_ROUND228_P2_LIMITS.md` (48.961 B): birth 21:04:49.975Z — NẰM TRONG W1a (21:02:29–21:06:36Z), 2m20s sau khi cửa mở; mtime 21:12:11.968Z (P2 sửa tiếp sau khi cửa đóng). File LIMITS của P2 (flag đợt 228 — warm-up chuẩn, tone 0/56 SẠCH) được tạo mới giữa cửa yên của T4.
  Đây KHÔNG phải log daemon miễn trừ (p2) và KHÔNG phải ghi của chính T4 — là file deliverable của luồng khác trong cửa W1. T4 ghi sự kiện + bằng chứng (birth/mtime nano-giây, cửa W1a theo marker, nội dung file là LIMITS P2-228), parent/T10 phán có phải vi phạm W1 hay không. Nếu phán VI PHẠM: chuỗi 0 vi phạm W1 1 → 0.
  Lưu ý đối chiếu: T2-228 §8 ghi "CHƯA CÓ cờ vi phạm W1/DECODE nào được báo trên đĩa" — nhưng T2 đóng cờ ~21:00Z, TRƯỚC sự kiện này (21:04:49Z) nên không mâu thuẫn.
- **F-228-T4-8 — T7 LIMITS được TẠO + SỬA TRONG W1b (ứng viên vi phạm W1 — parent/T10 phán).**
  `docs/PHASE9_ROUND228_T7_LIMITS.md` (49.458 B): birth 21:08:24.517Z + mtime 21:08:46.756Z — CẢ HAI NẰM TRONG W1b (21:06:38–21:10:20Z), 1m46s và 2m08s sau khi cửa mở. File LIMITS của T7 (flag đợt 228 — CA #58, OUTAGE, 18 run phantom) được tạo mới VÀ sửa lần cuối giữa cửa yên của T4. `.done` của T7 chưa tồn tại lúc T4 kiểm (21:1xZ).
  Cùng bản chất F-228-T4-7: file deliverable của luồng khác trong cửa W1, không phải log daemon, không phải ghi của chính T4. T4 ghi sự kiện + bằng chứng, parent/T10 phán. Nếu phán VI PHẠM: chuỗi 0 vi phạm W1 1 → 0 (cùng hệ quả F-228-T4-7 — một đợt có 2 ứng viên).
- **F-228-T4-9 — 2 file analyzer att1 sinh trong cùng GIÂY với lúc W1b mở (21:06:38Z) — dương tính GIẢ ở độ phân giải 1 s, KHÔNG phải ghi trong cửa.**
  Quét birth-time (độ phân giải 1 s) liệt 2 file analyzer att1 (`analyze-t4-attempt1-19114ccf-p1p3p7.txt`, `coverage-check-attempt1-19114ccf.txt`) + `postboot-t4-228-gate0wait-25.log` vào W1b [21:06:38–21:10:20Z). Bằng chứng chúng KHÔNG nằm trong cửa:
  (1) birth-time/mtime nano-giây: p1p3p7 21:06:38.031Z, coverage-check 21:06:38.044Z, gate0wait-25 21:06:38.317Z — đều trong giây :38;
  (2) marker-t4-attempt2 được touch 21:06:38.434Z — TRƯỚC khi W1-ACTIVE được tạo trong run-attempt (thứ tự code: touch marker → tạo W1-ACTIVE) — nên W1-ACTIVE chỉ được tạo SAU 21:06:38.434Z, tức SAU cả 3 file trên ~390 ms;
  (3) thứ tự chương trình trong `chain-t4.log`: dòng 167 "analyzers att1 done 21:06:38Z" → dòng 168 eval → dòng 171 "CUA YEN MO poll #25" → dòng 197 "W1-ACTIVE tao" — poller chạy run-analyzers tới xong MỚI poll gate rồi mới mở W1b; mọi lần ghi analyzer đều xảy ra TRƯỚC khi marker W1b được tạo.
  T4 đề xuất: KHÔNG phải vi phạm (ghi của chính T4, trước khi cửa mở, cùng mẫu quy tắc độ trễ §7.1(2) — lệnh ghi phát ra trước khi marker mở; cùng mẫu F-227-T4-8). T10/parent đối chiếu thứ tự dòng 167 → 197 trong chain-t4.log + nano-giây trên.
- **F-228-T4-10 — khóa vite của CHÍNH T4 RELEASED trong CẢ 2 cửa** (bằng chứng nội dung, quét mtime chỉ bắt được lần append cuối):
  W1a RELEASED 21:06:36Z (giữ 247 s), W1b RELEASED 21:10:20Z (giữ 209 s);
  TICKET+ACQUIRED W1a NGAY KHI cửa mở (21:02:29Z — ngoài cửa đo); W1b TICKET 21:06:51Z sau cooldown 13 s.
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6/F-227-T4-12. T4 đề xuất KHÔNG tính.
- **F-228-T4-11 — 1 cửa DECODE trong đợt (xem §7): DECODE-228 20:48:09Z → 20:56:27Z theo poll (~498 s; 11 poll #5–#15 flag=1; mtime cờ 20:51:10Z theo T2-228 §8).**
  Poller T4-228 có log đầy đủ cho DECODE-228 (11 poll + 11 dòng BO QUA + 2 dòng DECODE-WINDOW-MO/DONG + `decode-windows-228.txt`) — 0 file ghi trong cửa (gate0wait chỉ 1/17/21/25, đều ngoài cửa). P3-228 chưa đóng lúc T4 đóng — T10 đối chiếu biên hẹp khi P3 đóng.
  Hệ quả: gate0 rơi về khong-dat 12 poll (#5–#16) vì check-only quá hạn trong lúc DECODE — hành vi đúng luật, giá phải trả là chờ gate lâu hơn (xem §7).
- **F-228-T4-12 — F-227-T4-2 KHÔNG tái diễn (điều tra nguồn tải đợt 228).**
  Đợt 227 att1 B2 vi phạm sát ngưỡng (load1 max 4,02, 2 mẫu vượt 4 trong cửa đo, nguồn tải không xác định được). Đợt 228: KHÔNG có B2 vi phạm nào ở cả 2 attempt (load1 max 1,87 / 0,99); spike-report ngưỡng 3,0: 0 spike cả hai attempt; ps-before/after cả 2 attempt: không có ffmpeg/chrome/node-test của luồng khác (chỉ vite của chính T4 + sampler-autotrigger --dry-run của T9 + 1 vòng chờ gate nhẹ ở W1b).
  Kết luận: nguồn tải gây B2 vi phạm đợt 227 vẫn CHƯA xác định được từ dữ liệu T4 (không có dữ liệu mới vì đợt này không tái diễn); đợt 228 là trường hợp đối chứng — khi VM đủ yên (load5 <2), không có spike nào xảy ra. T10/parent có thể đối chiếu log các luồng khác đợt 227 để xác định nguồn tải đợt đó; T4 chỉ ghi quan sát.
  Lưu ý tải trong lúc DECODE: load1 vọt tới 7,04 ở poll #11 (20:52:41Z) — tải đo decode của P3 trong cửa DECODE, NGOÀI cửa yên của T4; không ảnh hưởng verdict yên.
- **F-228-T4-13 — gate0 chạy HOÀN TOÀN bằng check-only dự phòng của chính T4 (POSTBOOT #175 chỉ PASS sau khi poller thoát).**
  Cờ T5 chính (`round228-t56/POSTBOOT_PASS`) KHÔNG tồn tại trong suốt phiên poll (T01-228 xác nhận chưa tồn tại lúc 20:51Z; file xuất hiện 21:11Z — 10 s SAU khi poller thoát 21:10:50Z). Mọi poll đều ghi `t5flag=cu(mtime-cu)` (cờ round227-t56 cũ, không khớp boot #175) và gate0=T4-check-only (13/25 poll) hoặc khong-dat (12/25 poll — 11 DECODE + #16 quá hạn).
  Đây là hành vi ĐÚNG theo quyết (j) đợt 143 (check-only dự phòng khi không có cờ T5 khớp boot) — nhưng là lần đầu tiên trong các đợt gần đây gate0 hoàn toàn không có cờ T5. Chờ gate mở lần đầu ~17m21s (một phần do gate0 mất 12 poll trong lúc DECODE). POSTBOOT #175 PASS 21:11Z — xem LIMITS T56-228 khi đóng.
- **F-228-T4-14 — T9-228 CHƯA ĐÓNG lúc T4 đóng (21:25Z); B2 #39 + live-check #47 + chuỗi birefnet xem LIMITS T9-228.**
  P3/P4/T8/T56-228 cũng CHƯA ĐÓNG lúc T4 đóng. T9-method cross-check cho quét mtime (§7) chưa có — T9 đối chiếu khi đóng.
- **F-228-T4-15 — GAP §156 append HỢP PHÁP (T01-228) + boot #175 đề xuất — nguồn ổn định.**
  GAP 48ef7da2 (1.549.162 B, 2.919 dòng — §155 tại dòng 2913) → 6eb7fcd... (1.555.669 B, 2.926 dòng, §156 tại dòng 2920) lúc 20:49:51Z: T01-228 append §156 (survey 2 boot mới + mở đợt 228) — T4 xác minh 21:17Z: §155 nguyên vẹn tại dòng 2913, §156 tại dòng 2920, size/md5/dòng KHỚP từng số với LIMITS T01-228 §2/§7 (nháp 6.507 B / `1a118c26`, POST = PRE + 6.507). Đây KHÔNG phải lật nguồn; T4 tiếp tục đo, không dừng.
  Boot #175 (đề xuất): btime 1796330077, boot_id 19114ccf — survey T01-228 11/12 nguồn khớp + POSTBOOT #175 PASS 21:11Z; marker đề xuất #175 → 115 → 116 sau POSTBOOT PASS (parent quyết). #174 (e89d21fc, 17:32:23Z, sống 10.934 s) chỉ đánh số, không xác nhận chính thức (tiền lệ #169).
  Aggregate-227 bản parent kiểm lại trước khi đóng 21:17Z — KHỚP brief, KHÔNG ĐỔI (105.561 B / `c2ec0f08`).

- **F-227-T4-2 (đợt trước — nhắc lại để T10 đối chiếu):** att1 đợt 227 B2 vi phạm sát ngưỡng (load1 max 4,02), nguồn tải KHÔNG xác định được. Đợt 228 KHÔNG tái diễn (F-228-T4-12).
- **(g)-225/(g)-227 (chuỗi W1):** (g)-225 phán luật W1 siết từ đợt 226 + chuỗi 0 vi phạm W1 1 → 2; parent (i)-226 phán F-226-T4-1/F-226-P4-5 VI PHẠM → chuỗi **2 → 0**; (g)-227 phán F-227-T4-8/F-227-T4-12/F-227-P4-6/F-227-T56-1 đều KHÔNG vi phạm → chuỗi **0 → 1**. Đợt 228: T4 ghi 2 ứng viên vi phạm mới (F-228-T4-7 P2 + F-228-T4-8 T7) — chuỗi 0 vi phạm W1 **1 → 0 nếu parent phán VI PHẠM bất kỳ ứng viên nào; GIỮ 1 → 2 nếu parent phán cả hai KHÔNG vi phạm**. T4 đề xuất KHÔNG vi phạm cho các sự kiện của chính T4 (F-228-T4-9/F-228-T4-10).

### Hệ quả cho T10 / parent

- (a) **Yên #95 1/1 HỢP LỆ (attempt2, median 48,0 ms).** 2 đợt hợp lệ liên tiếp (#94 + #95). Ngân sách dùng 2/3 (att1 wedged, att2 hợp lệ → poller thoát sớm).
- (b) **P3' 61 → 62 lượt; sổ distinct-seq ĐỀ XUẤT 159/162 distinct, occ 227/241** (chưa thăng cấp — chờ T10/parent phán); **chuỗi median n=56 → 57 (mean 47,9732 → 47,9737).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 **0 event ở att2** — chuỗi 0 event MỚI = 1 (F-228-T4-5).
- (d) T9-228 cần xác nhận B2 #39 + live-check #47 + chuỗi birefnet; P3/P4/T8/T56-228 chưa đóng lúc T4 đóng. Boot #175 (đề xuất, 20:34:37Z — xem F-228-T4-15): (m) FINAL #172 = 1 (n 85/99 → 86/100) + FINAL #173 = 1 (n 86/100 → 87/101) thuộc T2-228 (đã đóng); POSTBOOT #175 PASS 21:11Z (T56-228); marker đề xuất #175 → 115 → 116 (parent quyết).
- (e) Hệ quả F-214-T4-3(i) ÁP DỤNG đợt này: att1 wedged 4/20 exit 3 KHÔNG tính lượt (fail-closed) — không cập nhật chuỗi median/P3' cho att1 (xem F-228-T4-1).
- (f) **W1: 2 ỨNG VIÊN vi phạm từ luồng khác — F-228-T4-7 (P2 LIMITS tạo trong W1a, birth 21:04:49.975Z) + F-228-T4-8 (T7 LIMITS tạo + sửa trong W1b, birth 21:08:24.517Z / mtime 21:08:46.756Z); T4 ghi sự kiện + bằng chứng nano-giây, parent/T10 phán.** T4 đề xuất 0 vi phạm từ phía chính T4 (F-228-T4-9 analyzer att1 cùng giây W1b mở — bằng chứng thứ tự + nano-giây; F-228-T4-10 vite-lock của chính T4 — miễn);
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã có LIMITS — 0 vi phạm trong phạm vi T2-228, đóng cờ ~21:00Z, trước 2 sự kiện trên).
- (g) §14.2-227 trên đĩa là bản parent (105.561 B / `c2ec0f08`) — T10-228 dùng bản này làm nguồn quyết (brief + kiểm đĩa 20:39Z/21:17Z đều khớp; GAP §156 append hợp pháp 20:49:51Z — xem F-228-T4-15).
- (h) Chuỗi 0 lượt hợp lệ GIỮ 0 — chân yên của FULL PASS đợt 228 ĐẠT.
- (i) **(q) đợt 228 (tính từ aggregate-227 BẢN PARENT 105.561 B / `c2ec0f08`, theo §14.2 (q)-227 bản parent + GAP §156 — KHÔNG dùng số của T10-227): parent-227 = 267; T10-228 trước 267 → sau 268; điều phối-228 = 269; parent-228 trước 269 → sau 270.** (Chuỗi ENOSPC dùng 75 → 76 → 77 theo (m)-228 của T2-228; FINAL #172/#173 thuộc T2-228.)
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round228-t4/`):
  `poll-wait-t4-228.sh` md5 `c211e1f62986dd5493335018f4087b03`,
  `run-attempt-228.sh` md5 `bd2c9a2f6b421592ba7ffa69f7df9eaa`,
  `run-analyzers-228.sh` md5 `f7da23ffdba20f20e1b8fd159b76421e`,
  `distinct-seq-228.py` md5 `692c5703cd3e5d5e722b58db36e3ad94`,
  `spike-report-228.py` md5 `459fe264d47204a68871949d7bece967` (kế thừa bản 227, đổi token),
  `check-files-228.sh` md5 `38047d48f6a8a05dce48f5fafd398468` (kế thừa bản 227, đổi token).
  KHÔNG stage: `stats-228.py`, `build-median-chain-228.py`, `median-chain-228.json`, `check-classb-t4.sh`, `t4-attempt-inner.sh`, `scan-windows-228.py`, `scan-windows-228-outer.py` — file làm việc trong `hidden_files/round228-t4/` (`median-chain-228.json` là danh sách đầy đủ 57 median đã xác minh;
  sổ đề xuất att2 vẫn là đề xuất, chưa thăng cấp). Không stage lại probe/b.json (byte-identical với đợt 221/222/224/225/226/227,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb chỉ đổi token 227→228.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round228-t4.txt`.

## Phụ lục A — số liệu poll (stats-228.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 20:44:58Z, boot 19114ccf; RAM 2.453 MB; load1<2 0/1, load5<2 0/1;
  gate0 T4-check-only=1 (cờ T5-228 chưa có — POSTBOOT #175 PASS 21:11Z, sau poller; postboot_exit=0); lock không=1; dpkg 1519→1519. Blockers=1 (vite preview :5193 của luồng khác).
- **Instance 2 (poller thật):** 25 poll, 20:45:08–21:06:38Z, boot 19114ccf;
  RAM min 1.634 max 3.656, ≥1024 25/25, 500–1023 0/25, <500 0/25; load1<2 10/25, load5<2 2/25, blockers>0 2, apt>0 0;
  gate0 T4-check-only=13, khong-dat=12, T5=0; lock không=25; dpkg 1519→1519.
- **Tổng poll thật: 26;** RAM min 1.634 max 3.656; ≥1024 26/26; <500 0/26.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 2/26 (#24 21:02:29Z — mở W1a; #25 21:06:38Z — mở W1b).
  (Poll test không đủ load1<2 nên không tính vào 2 poll đủ điều kiện tải.)
  11 poll có DECODE (#5–#15, 20:48:09–20:55:42Z) — mọi dòng log của 11 poll này chỉ đệm bộ nhớ, xả ra file lúc poll #16 (xem §7).

## Verdict (đóng cờ)

- **Yên #95: 1/1 HỢP LỆ (attempt2).**
  Att1 (#175 đề xuất): 4/20 exit 3 (wedged), median 48,0 ms, LOP B ĐẠT 5/5 (load1 max 1,87, RAM min 1.009 MB, 0 spike ≥3,0) — KHÔNG HỢP LỆ (fail-closed F-214-T4-3(i)).
  Att2 (#175 đề xuất): 20/20 exit 0, median 48,0 ms, LOP B ĐẠT 5/5 (load1 max 0,99, RAM min 827 MB, 0 spike ≥3,0).
- 2 đợt hợp lệ liên tiếp (#94 + #95). P3' 61 → 62 lượt. Chuỗi median n=56 → 57, mean 47,9732 → 47,9737 (gap 5 lượt lịch sử KHÔNG ĐỔI).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event ở att2 — chuỗi 0 event MỚI = 1 (F-228-T4-5).
  Spike ngưỡng 3,0: att1 0; att2 0. F-227-T4-2 KHÔNG tái diễn (F-228-T4-12).
- W1: **2 ỨNG VIÊN vi phạm từ luồng khác** (F-228-T4-7 P2 LIMITS trong W1a + F-228-T4-8 T7 LIMITS trong W1b — parent/T10 phán; chuỗi 0 vi phạm 1 → 0 nếu phán vi phạm); 0 vi phạm từ phía chính T4 (F-228-T4-9 analyzer att1 cùng giây W1b mở — bằng chứng thứ tự + nano-giây; F-228-T4-10 vite-lock của chính T4 — miễn);
  P3/P4/T8/T9/T56 W1 chờ tự báo (T2 đã có LIMITS — 0 vi phạm trong phạm vi T2-228).
- DECODE: 1 cửa 20:48:09–20:56:27Z (~498 s, 11 poll); 0 file ghi trong cửa; chuỗi DECODE riêng GIỮ 6 (chờ parent phán mọi F-228 nếu có).
- Nợ (a)/(b)/(c)-227 ĐÃ TRẢ từ đợt 227, giữ nguyên đợt này: analyzer vào check-files (10 script, md5) + poller port-bound waiter (0 ghi file trong cửa DECODE — 11 poll DECODE-228 đệm bộ nhớ, xả sau khi cờ gỡ) + log poller đầy đủ cho T10 đối chiếu biên cửa DECODE (DECODE-228 kèm khung poll + mtime cờ + `decode-windows-228.txt`).
- F-228-T4-1 (att1 wedged 4/20 exit 3 — fail-closed, không tính lượt) + F-228-T4-2 (att2 hợp lệ — lượt sạch nhất về tải; P1 DUNG) + F-228-T4-3 (P3' 61 → 62; sổ đề xuất 159/162 — chưa thăng cấp; valid_rounds 50 không phải số lượt hợp lệ) + F-228-T4-4 (chuỗi median 57, mean 47,9737; sửa range quét + claimed_P3) + F-228-T4-5 (lag5 0 event — chuỗi mới = 1; labellag (b) 0 occ GIỮ 0) + F-228-T4-6 (probe lặng 117 s att2) + F-228-T4-7 (P2 LIMITS trong W1a — ứng viên vi phạm) + F-228-T4-8 (T7 LIMITS trong W1b — ứng viên vi phạm) + F-228-T4-9 (2 file analyzer cùng giây W1b mở — dương tính giả 1 s) + F-228-T4-10 (vite-lock của chính T4 — miễn) + F-228-T4-11 (1 cửa DECODE — 0 ghi trong cửa) + F-228-T4-12 (F-227-T4-2 không tái diễn — 0 spike cả hai attempt) + F-228-T4-13 (gate0 hoàn toàn bằng check-only dự phòng — POSTBOOT #175 PASS sau poller) + F-228-T4-14 (T9-228 chưa đóng) + F-228-T4-15 (GAP §156 append hợp pháp + boot #175 đề xuất + aggregate ổn định).
