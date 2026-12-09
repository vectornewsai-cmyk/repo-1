# PHASE9_ROUND231_T4_LIMITS.md — T4 đợt 231 (yên #98 trên boot #179)

T4 đợt 231 — luồng YÊN: đo yên #98 + sổ đề xuất + kiểm file bắt buộc.
Editing Core — Audio Mixer, đợt thứ 41 theo hướng mới.
Đợt 231 mở lượt cron 12:35 +07 04/12/2026 (run 263, boot #179 suốt đợt;
btime 1796361145 = 05:12:25Z, boot_id `2da672dd-e1ee-4706-8509-ea6879672d10` —
parent xác minh trực tiếp ở (b)/(h)-230). Hạn cờ ~08:00Z, hạn cứng 08:35:51Z 04/12/2026.
T4 chạy 1 attempt 06:19–06:23Z (dùng 1/3 ngân sách — lượt hợp lệ ngay attempt đầu).

## §1. Verdict — ĐẠT: yên #98 1/1 lượt hợp lệ (attempt1, dùng 1/3 ngân sách)

- **Yên #98: 1/1 lượt hợp lệ.** Poller thoát 06:23:25Z sau khi tuyên LUOT HOP LE
  ("attempt1-2da672dd 20/20 + LOP B DAT 5/5 + tickCost median=50.0ms <=60 -
  LUOT HOP LE, thoat poller").
- **Chuỗi 0 lượt hợp lệ 2 → 0** (đợt 229: 0 → 1; đợt 230: 1 → 2; đợt 231 có lượt hợp lệ
  trở lại — chuỗi đứt). **Chân yên của FULL PASS đợt 231: ĐẠT.**
- att1 median **50,0** (≤ 60 ✓) + **LOP B ĐẠT 5/5** (load1 max 2,41; **0 spike ≥3,0**;
  RAM min 1.358 MB) → hợp lệ. Lần đầu kể từ đợt 228 có lượt hợp lệ ngay attempt đầu
  (228-att2, 229/230 đều 0/1).
- P3' **62 → 63** (§3 — 1 lượt hợp lệ mới). Chuỗi median **n=57 → 58,
  mean 47,9737 → 48,0086** (§4).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5: **0 event — chuỗi 0 event 0 → 1** (§4).
- P1 att1 **ĐÚNG** (8/8, p=1,06e-07); P3-A1 att1 **ĐÚNG** (6/8, p=0,00125);
  P7 **ĐÚNG** (tre ≥+1f: 0 entry).
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212;
  mọi poll đều `tree=YES`.
- P1/P2/P4/T01/T56/T5/T7-231 đã đóng (.done); P3-231 vừa đóng lúc ~06:49Z (trong lúc T4
  viết LIMITS); T2-231 LIMITS đã có nhưng CHƯA .done; T8-231 CHƯA CÓ LIMITS; T9-231
  CHƯA ĐÓNG lúc T4 đóng cờ (~06:50Z) — B2 #42 / live-check #50 / birefnet lần 80 xem
  LIMITS T9-231 (§5).

## §2. Attempt duy nhất (trên boot #179 — btime 1796361145 = 05:12:25Z 04/12/2026, boot_id `2da672dd-e1ee-4706-8509-ea6879672d10`)

| Attempt | Cửa W1 (marker) | JSON → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 06:19:27–06:22:59Z | 20/20 (06:20:54Z) → 06:22:51Z | 20/20, exit 0 | 50,0 ms (n=585; p90 72,0; max 107; min 28; hậu flip 50,0) | **ĐẠT 5/5** |

- **att1 (W1a, gate poll #42 06:19:27Z: load1 1,00, load5 1,81, RAM 2.337 MB, gate0=T5).**
  LOP B **ĐẠT 5/5** — sampler n=100, **load1 max 2,41**, RAM min 1.358 MB
  (0/100 mẫu <500; 0/100 mẫu <1024); B1 ĐẠT (load5 lúc kết thúc 1,41 ≤ 2,5);
  B3/B4/B5 ĐẠT (không reboot; dpkg delta 0; RAM min 1.358 MB).
  JSON 3.165.289 B (20/20). Load1 trung bình theo pass: 1,19 → 2,35 (giữa lượt) → 2,01;
  median theo pass 39,0–58,0 (xem perpass §2 dưới). Tương quan median~load1_mean r=-0,04
  (không kết luận nhân quả từ 1 lượt).
  **HỢP LỆ: 20/20 + exit 0 + LOP B 5/5 + median 50,0 ≤ 60.**
  (c2) 7 distinct seq [143, 262, 283, 353, 377, 417, 441], 8 occ (262 ×2) — coverage 8/8
  (xem §3). Wallbands: 0–20k median 43,0 (n=81) / 20–32k median 54,0 (n=99) /
  32–45k median 52,0 (n=117) / 45–62k median 52,0 (n=145) / 62–70k median 41,5 (n=62) /
  70–80k median 49,0 (n=81). Labellag/lag5: (b) 0 occ ≥5f cả hai khối; lag5 0 event.
- **F-231-T4-7 — probe lặng: att1 117 s** (JSON 20/20 06:20:54Z → inner-end 06:22:51Z) —
  đúng mẫu 117 s (khác các đợt 227/229/230 có 1 attempt lệch 116/118 s).
  Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch.

## §3. (c2) + P3' — 62 → 63; sổ đề xuất GỘP 169/172 distinct, occ 246/260

- **(c2): att1 7 distinct seq [143, 262, 283, 353, 377, 417, 441], 8 occ (262 ×2).**
- **att1 seq 143: DAT** (stall_truoc=5; covered 1/1, delta −22 ms); **seq 262: DAT**
  (stall_truoc=2; covered 2/2, delta −21 ms); **seq 283: DAT** (stall_truoc=2;
  covered 1/1, delta −23 ms); **seq 353: DAT** (stall_truoc=3; covered 1/1,
  delta −26 ms); **seq 377: DAT** (stall_truoc=3; covered 1/1, delta +30 ms);
  **seq 417: DAT** (stall_truoc=2; covered 1/1, delta −21 ms); **seq 441: DAT**
  (stall_truoc=3; covered 1/1, delta +31 ms).
  P1 att1: **ĐÚNG** (8/8 seq gần run-end, baseline 45/335 = 0,1343, p=1,06e-07 —
  n=8 ≥ 3 và p < 0,01); P3-A1 att1: **ĐÚNG** (6/8 đóng băng-tại-tick, baseline
  67/334 = 0,2006, p=0,00125); P7: **ĐÚNG** (tre ≥+1f: 0 entry).
  P3' att1 (mức attempt): 8/8 occ stall≥2 — P3' DAT ở mức attempt.
- **P3' 62 → 63** — 1 lượt hợp lệ mới (att1).
  Các phân số tích lũy GIỮ NGUYÊN số gốc as_of 227 từ đợt 215 (P1 259/264, P2 254/255,
  P3-A1 224/264, P3' 224/238 occ = 158/161 distinct-seq, P7 158/158 — xem F-228-T4-3
  và F-231-T4-5).
- **Sổ đề xuất mới đã ghi: `distinct-seq-ledger-231-proposed.json`** (md5 `a511469f`,
  trong `hidden_files/round231-t4/`): gộp att1 đợt 231 (7 distinct seq, 8 occ) lên trên
  **sổ 230-proposed** (168/171 distinct, occ 238/252, valid_rounds_p3 52):
  seq 143 MỚI; 262 + 283 + 353 + 377 + 417 + 441 ĐÃ CÓ → distinct 168/171 →
  **169/172**, occ 238/252 → **246/260**, valid_rounds_p3 52 → 53
  (file `distinct-seq-ledger-231-proposed.json`).
  **Sổ đề xuất CHƯA THĂNG CẤP — parent quyết riêng theo (s)-230** (quyết thăng cấp
  168/171 vẫn là nợ đứng; sổ 231-proposed gộp trên 230-proposed — nếu parent chỉ thăng
  cấp một phần 230 thì T4-232 tính lại từ sổ đã thăng cấp).
  `valid_rounds_p3` trong sổ đề xuất ghi 53 — đây là số lượt-chạy-đóng-góp của script
  distinct-seq (52 + 1 (231)), KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng là **63**.
  Không trích 53 làm số lượt hợp lệ (cùng cảnh báo F-227-T4-6/F-226-T4-7/F-228-T4-3/
  F-229-T4-4/F-230-T4-4).
  Biến thể nếu parent KHÔNG chấp nhận 230-proposed: cơ sở sổ gộp 228+229 (161/164
  distinct, occ 230/244) + att1 (143 mới; 262/283/353/377/417/441 đã có trong gộp —
  các seq này có từ trước đợt 230, không phải seq mới của 230) = **162/165 distinct,
  occ 238/252** (occ trùng số 230-proposed một cách tình cờ: 230/244 + 8 = 238/252).

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=57 → 58 lượt, mean 47,9737 → 48,0086 (verified_core),
  min 39,0, max 60,0, 0 lượt vượt 60.** (1 lượt hợp lệ mới — att1 median 50,0.)
  Ghi chú hai mean: strict-valid 46 → 47 lượt có mean 48,0213; verified_core 58 lượt
  (47 strict-valid + 11 lượt kỷ P 128–138) có mean 48,0086 — hai con số khác nhau là đúng,
  không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round231-t4/median-chain-231.json`
  (194 attempt quét (+1 so với 193 đợt 230); strict-valid 47; verified_core 58, mean
  48,0086; entry đợt 231: att1 50,0 exit 0 lopb True valid).
  Gap với 63 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết
  từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-231.py` (range tới đợt 231, 128–231; `claimed_P3_luot` tính
  động 62 + số lượt hợp lệ đợt 231 (= 1) → 63; công thức gap giữ nguyên — cùng mẫu
  F-227-T4-7/F-228-T4-4/F-229-T4-5/F-230-T4-4). Lưu ý: script in "ky vong: n=58" là hằng
  cũ từ thời đợt 210 — đợt này verified_core THẬT SỰ n=58 nên dòng in trùng số thật
  một cách tình cờ; không ảnh hưởng số liệu.
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f ở att1 trong
  khối chính `skippedLatest=1` (max 3f, n=106) và khối đối chứng `skippedLatest=0`
  (max 4f, n=564).
  T2-231 LIMITS đã có lúc T4 đóng nhưng T4 chỉ ghi đề xuất (cùng mẫu đợt
  216/217/218/219/220/221/222/224/225/226/227/228/229/230 — T2 không phán chuỗi labellag).
- **Lag5: att1 0 event. Chuỗi 0 event 0 → 1** (đợt 230 có 2 event nên chuỗi đã 0;
  đợt này 0 event → chuỗi tăng lên 1).
  Lịch sử lag5: đợt 229: 1 event ở att2, max +9f; đợt 230: **2 event ở att2, max +14f**;
  đợt 231: **0 event**. T4 ghi để T10/parent theo dõi (lag5 không nằm trong luật
  verdict yên — chỉ theo dõi).

## §5. B2 + live-check + spike-report ngưỡng 3,0 — T9-231 CHƯA ĐÓNG (F-231-T4-10)

- **T9-231 CHƯA ĐÓNG lúc T4 đóng cờ (~06:50Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-231.**
  Daemon T9-231 vẫn chạy lúc T4 đóng (`b2-spikes.log` 163 entry SPIKE, đang cập nhật;
  `ram-sampler.log` đang cập nhật; T9 chạy `sampler-autotrigger.py --dry-run` suốt đợt
  — xuất hiện trong ps-before/after của att1).
- **Spike-report ngưỡng đúng 3,0 (script `spike-report-231.py`, kết quả đầy đủ trong
  `spike-report-231-out.txt`):**
  Cửa đo = probe-start .. JSON 20/20 (20 pass đo tickCost); cửa lặng = JSON 20/20 .. inner-end;
  cửa W1 = CUA YEN MO .. W1-ACTIVE xoa.
  | Attempt | Sampler n | Spike ≥3,0 | Trong cửa đo | Vượt 4 (phạm B2) | load1 max |
  |---|---|---|---|---|---|
  | att1 | 100 | **0** | 0 | **0** | **2,41** |
  **Phán về verdict LOP B: att1 LOP B ĐẠT 5/5 đã ghi trong classb là ĐÚNG — KHÔNG cần
  đính chính verdict nào.**
  - att1: **0 spike ≥3,0 cả lượt** — không có ramp tải trong cửa đo (per-pass load1 mean
    1,19 → 2,35 giữa lượt → 2,01; RAM mean giảm dần 1.831 → 1.380 MB). Nguồn tải:
    chỉ vite của chính T4 + `sampler-autotrigger.py --dry-run` của T9 trong ps-before/after;
    KHÔNG có ffmpeg/chrome/node-test của luồng khác. Đây là lượt yên SẠCH NHẤT về tải
    kể từ đợt 228 (đợt 229/230 đều B2 vi phạm do renderer tự đốt CPU; đợt này load1 max
    chỉ 2,41).
- **Số liệu đối chiếu từ phía T9 (chỉ dùng làm đối chiếu):**
  `b2-spikes.log` (T9): spike cuối TRƯỚC cửa — 06:18:03Z (3,38) + 06:18:08Z (3,11) —
  TRƯỚC khi W1a mở 06:19:27Z (trong cửa DECODE #2, không phải cửa đo); **0 spike trong
  W1a 06:19:27–06:22:59Z**.
  `ram-sampler.log` (T9): load1 1,09 @06:19:25Z / 1,66 @06:20:25Z / 1,35 @06:21:25Z /
  0,69 @06:22:25Z — khớp sampler T4 (max 2,41).
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-231.
- P3-231 vừa đóng lúc ~06:49Z (trong lúc T4 viết LIMITS — xem §8 (d)); P1/P2/P4/T01/T56/
  T5/T7-231 đã đóng; T2-231 LIMITS đã có nhưng CHƯA .done; T8-231 CHƯA CÓ LIMITS lúc
  T4 đóng cờ.

## §6. 5 script T4-227 + GST / apt / postboot — boot #179

- **5 script T4-227 CÒN NGUYÊN trên đĩa (kiểm lại lúc setup ~05:47Z, md5 khớp
  byte-chính-xác với đợt 230 — xem F-231-T4-3).** KHÔNG copy lại, KHÔNG đưa vào
  paths đợt 231 (đã tính trong đợt 227; nợ F-229-T4-18 ĐÃ TRẢ từ 230).
  | Script | md5 trên đường repo-1 (kiểm lại 05:47Z) |
  |---|---|
  | run-attempt-227.sh | `f9b49ec09471e301db32cc2a12e2fa6d` |
  | run-analyzers-227.sh | `ca232bccef25f3b31274626e1db91b88` |
  | distinct-seq-227.py | `65d26aa266c4d29d8a5318026ae10f40` |
  | spike-report-227.py | `adadb0d53063d4ff9d8c2f3d4371331b` |
  | check-files-227.sh | `9825de195fa439341289ab99d422717c` |
- **Boot #179** (btime 1796361145 = 05:12:25Z 04/12/2026; boot_id
  `2da672dd-e1ee-4706-8509-ea6879672d10`): KHÔNG reboot trong lúc đo (kiểm lại trước khi
  đóng ~06:49Z — btime/boot_id/uptime -s KHÔNG ĐỔI). Reboot #178 → #179 xảy ra 05:12:25Z,
  TRƯỚC khi đợt 231 mở (12:35 +07 = 05:35Z) — xem (b)/(h)-230.
  **POSTBOOT #179 ĐÃ CÓ từ 06:07:01Z** (xem F-231-T4-9): `round231-t56/POSTBOOT_PASS`
  325 B, boot 2da672dd (btime 05:12:25Z), postboot PASS poll1 độc lập exit 0 lúc
  06:06:53Z (watcher-231, T56-231, repair-som-quyet-h). Poller T4 dùng gate0=T4-check-only
  từ poll #25 (06:06:38Z, postboot_exit=0) rồi gate0=T5 từ poll #26 (06:07:24Z).
  Lúc T4 mở poller (05:48Z) POSTBOOT #179 CHƯA CÓ — T56-231 đang repair
  (`apt-get update` pid 261339 chạy từ 05:46Z; postboot check-only của T56 lúc 05:12:25Z
  FAIL: thiếu libEGL.so.1, chưa cài gstreamer1.0-plugins-bad/-gl; replay cài dần
  dpkg 1519 → 1679 → 1727 dòng).
  Survey #179 thuộc T01-231 theo lệ (T01-230 đã survey #178 — parent chấp nhận làm survey
  của record theo đính chính §158 (11)).
- dpkg.log: **1519 dòng lúc mở đợt (kế thừa #178) → 1679 (replay cài) → 1727
  (ổn định từ ~06:06Z)**. Không có apt-get/dpkg chạy trong cửa attempt (pgrep -x = 0;
  ps exact-comm = 0; B4 ĐẠT cả attempt; dpkg delta trong cửa = 0). **apt>0 ở 21 poll**
  (replay đang chạy — apt=0 từ poll #25 trở đi).
- vite chạy được (probe 20/20 att1; median 50,0 ≤ 60).
- RAM (quan sát): poll min 1.051 MB (poll #20, 06:02:50Z — lúc load1 4,43, load5 3,21),
  poll max 3.305 MB.
  RAM min theo attempt: att1 1.358 MB (att1: 0 mẫu <500; 0 mẫu <1024 — RAM dư dả;
  chuỗi E-247 xem T9-231; parent ĐÃ ĐÓNG E-247 ở (g)-230 (xác nhận lần 3);
  T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-231.py — `hidden_files/round231-t4/poll-t4.log`)

- Tổng **43 poll thật** (1 test + 42 poller), 05:48:18Z–06:19:27Z, 1 boot
  (2da672dd — KHÔNG reboot trong lúc polling).
  RAM 1.051–3.305 MB (≥1024: 43/43; <500: 0/43); load1<2 21/42, load5<2 6/42
  (instance 2); blockers (comm-based) >0 8 poll; apt>0 21 poll; gate0 T5=17/42,
  T4-check-only=1/42, khong-dat=24/42; lock không=42; dpkg 1679→1727.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 6/43** —
  #4 05:50:43Z (RAM 2.099, L1 1,24, L5 1,91, blk 1, apt 1, gate0 khong-dat),
  #5 05:51:28Z (RAM 1.463, L1 0,62, L5 1,66, blk 1, apt 1, gate0 khong-dat),
  #36 06:14:55Z (RAM 2.938, L1 0,68, L5 1,72, blk 0, apt 0, gate0 T5 — NHƯNG
  DECODE vừa mở), #37 06:15:40Z (DECODE), #38 06:16:26Z (DECODE),
  #42 06:19:27Z (RAM 2.337, L1 1,00, L5 1,81, blk 0, gate0 T5 — MỞ W1a).
  Chỉ #42 mở được cửa — các poll còn lại bị chặn bởi apt replay (#4/#5) / DECODE
  (#36/#37/#38) / blockers (#4/#5) / gate0 chưa đạt (#4/#5).
- Chờ gate mở lần đầu: **~31m01s** (poller mở 05:48:26Z → #42 06:19:27Z, gồm DECODE #1
  ~500 s + DECODE #2 ~272 s + apt replay + load5 cao kéo dài).
- Blockers>0 ở 8 poll (comm-based): vite preview :5193 của luồng khác (P2 pan-a) và/hoặc
  `vite build` của luồng khác — tất cả thoáng qua, không chặn cửa nào khi gate mở (poll
  mở cửa blockers=0). 8 file snapshot blockers-list (1 poll trong cửa DECODE nên
  snapshot chỉ chạy qua pipe, không lưu file — đúng luật F-227-T4-2).
- **Poll test ghi đúng hạn cắt 07:30Z — không lặp F-220-T4-9/F-221-T4-10:**
  dòng TEST-start 05:48:18Z ghi đúng "deadline=2026-12-04T07:30:00Z"; `DEADLINE_S` trong
  script ĐÚNG là 07:30Z 04/12. Chuỗi header đã sạch từ đợt 222.
- Kiểm tra file bắt buộc (quyết đợt 158): `check-files-231.sh` chạy ĐẠT lúc setup (05:47Z
  — đủ file, md5 đúng: probe `4291e539`, b.json `078938cf`, vite config `e3e874e1`,
  preview.tsx `4ee77197`, CẢ 10 script analyzer đã kiểm) VÀ trước attempt1 (poller gọi
  trước run-attempt — ĐẠT, không lần nào chặn attempt).
- Ghi chú setup: poller chạy 1 instance duy nhất (không reboot, không resume); POSTBOOT #179
  có từ 06:07:01Z nên gate0=T5 từ poll #26, trước đó gate0=T4-check-only từ poll #25
  (postboot_exit=0 lúc 06:06:38Z — xem F-231-T4-9).

### DECODE-MEASURING trong đợt — 3 cửa sổ (luật hợp nhất §7.2)

- **Cửa DECODE-231#1 (P3-231, poller-logged): 05:51:28Z → 05:59:48Z theo poll (~500 s).**
  Poller ghi rõ: `DECODE-WINDOW-MO 05:51:28Z (mo giua 05:50:43Z poll #4 flag=0 va
  05:51:28Z poll #5 flag=1)` + `DECODE-WINDOW-DONG 05:51:28Z..05:59:48Z (dong giua
  05:59:03Z poll #15 flag=1 va 05:59:48Z poll #16 flag=0; dai ~500s theo poll)`.
  Cờ DECODE CÓ trong 11 poll: #5–#15 (05:51:28–05:59:03Z). Poller giữ gate đóng đúng cả
  11 poll (decode-flag=1 chặn mở cửa) và bỏ check-only đúng cả 11 poll (xem F-231-T4-6).
  Biên chính xác theo marker của P3 (P3-231 §8): #1 smoke+long **05:50:57–05:59:20Z**
  (khớp cửa poller trong sai số poll 45 s).
  **Không có cửa DECODE nào trong lúc attempt1 chạy** (decode-flag=0 ở poll mở cửa #42;
  W1a sạch DECODE).
- **Cửa DECODE-231#2 (P3-231, poller-logged): 06:14:55Z → 06:19:27Z theo poll (~272 s).**
  `DECODE-WINDOW-MO 06:14:55Z (mo giua 06:14:10Z poll #35 flag=0 va 06:14:55Z poll #36
  flag=1)` + `DECODE-WINDOW-DONG 06:14:55Z..06:19:27Z (dong giua 06:18:41Z poll #41 flag=1
  va 06:19:27Z poll #42 flag=0; dai ~272s theo poll)`.
  Cờ DECODE CÓ trong 6 poll: #36–#41 (06:14:55–06:18:41Z). Poller giữ gate đóng + bỏ
  check-only đúng cả 6 poll (xem F-231-T4-6). Biên chính xác theo marker của P3
  (P3-231 §8): #2 pass a **06:14:51–06:18:46Z** (khớp cửa poller trong sai số poll).
  Cửa #2 đóng đúng lúc poll #42 mở W1a (06:19:27Z — cùng giây với mốc poll; decode-flag=0
  ở poll #42).
- **Cửa DECODE-231#3 (quan sát SAU khi poller thoát — KHÔNG poller-logged): mở 06:23:43.919Z
  (mtime marker), T4 kiểm HIỆN 06:26:11Z, HIỆN 06:32:33Z, HIỆN 06:38:41Z, VẮNG 06:44:50Z.**
  Theo marker của P3 (P3-231 §8), đây là CHUỖI cửa con của các pass probe longA-normal:
  #3 pass b **06:23:43–06:27:37Z**; #4 pass c **06:28:39–06:34:04Z**; #5 pass d
  **06:34:37–06:39:01Z** (P3 ghi 6 cửa — cửa #6 sau 06:39:01Z, xem P3-231 §8 đầy đủ).
  Các lần kiểm của T4 khớp chuỗi này: HIỆN 06:26:11Z (trong #3), HIỆN 06:32:33Z (trong #4),
  HIỆN 06:38:41Z (trong #5), VẮNG 06:44:50Z (sau #5 đóng; cửa #6 — nếu có — đã đóng
  trước 06:44:50Z). Biên chính xác từng cửa con thuộc P3 (marker của chính P3) — T4 chỉ
  ghi nhận các lần kiểm của mình + đối chiếu P3-231 §8.
  **T4 không ghi file nào trong cửa DECODE #3** (mọi lần ghi hậu kỳ đều sau khi kiểm marker
  VẮNG 06:44:50Z; lần ghi đầu tiên sau cửa là distinct-seq-ledger-231-proposed.json
  06:45:05Z — kiểm marker TRONG CÙNG exec ngay trước khi ghi, sạch).
  T4 không quan sát thêm cửa DECODE nào sau 06:44:50Z (kiểm 06:45:00Z, 06:45:05Z,
  06:45:14Z, 06:49:42Z đều vắng).
- **F-231-T4-6 — POLLER GIỮ ĐÚNG LUẬT HỢP NHẤT TRONG CẢ 2 CỬA DECODE POLLER-LOGGED
  (nợ (b)-227 ĐÃ TRẢ từ đợt 227): 0 lần ghi file trong cửa DECODE #1 + #2.**
  Trong 17 poll có DECODE (#5–#15, #36–#41), poller ghi đúng 17 dòng "check-only BO QUA
  (DECODE-MEASURING dang bat — no F-227-T4-2)" vào BỘ NHỚ ĐỆM (không ghi file lúc đó)
  và KHÔNG chạy postboot-check, KHÔNG ghi file `postboot-t4-231-gate0wait-*.log` nào
  trong cửa. Bằng chứng: gate0wait log chỉ có 6 file (1, 17, 21, 25, 29, 33 —
  đều ngoài cửa); danh sách gate0wait ∩ 17 poll DECODE = ∅; toàn bộ 17 poll + 17 dòng
  BO QUA xả ra poll-t4.log/chain-t4.log lúc poll #16 / #42 (sau khi cờ gỡ).
  Check-only chạy ở các poll i%4==1 ngoài cửa: #1, #17, #21, #25, #29, #33; trong cửa:
  #5, #9, #13, #37, #41 đều BO QUA đúng luật.
  Hệ quả của việc bỏ check-only trong DECODE: PB_AGE tăng trong cửa; gate0 vẫn T5 suốt
  (nhờ cờ T5 #179 đã có từ 06:07:01Z) nên không rơi về khong-dat.
  Test poller chạy 05:48:18Z khi DECODE chưa bật (decode-flag=0) → exit 7, ĐẠT (gate0
  khong-dat lúc đó vì postboot_exit=1 + apt=1 — đúng thiết kế; xem §6).

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-231.py` (360.128 file mtime + 360.128 file birth-time: repo-1 + hidden_files;
mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`).
Cửa dùng theo marker (CUA YEN MO / W1-ACTIVE tao → W1-ACTIVE xoa): W1a 06:19:27–06:22:59Z.
Khe inner-end → đóng ngoài (06:22:51–06:22:59Z) nằm trong cửa W1 nên đã quét chung: 0 file
mtime trong khe (xem bảng dưới).
Quét lần 2 (`scan-windows-231-outer.py`, cùng cửa) cho kết quả IDENTICAL về nội dung cửa (chỉ
tổng file quét lệch 3: 360.128 → 360.131 — 3 file mới xuất hiện giữa 2 lần quét, ngoài cửa).

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round231-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 06:19:27–06:22:59Z | **0 file** | **0 file** | 10 file (T4 tự att1) |

- T9-method cross-check: T9-231 CHƯA ĐÓNG lúc T4 đóng nên chưa có cross-check độc lập — T9
  đối chiếu khi đóng (F-231-T4-10).
- Birth-time scan: W1a đúng 10 file của chính T4 được TẠO trong cửa (ps-before/dpkg/apt/
  marker/vite-log/load-mid/run-webkit/JSON/stop-sampler/ps-after att1) — đo lường,
  không phải ghi ngoài.
- **Điểm mù quét mtime (F-214-T4-4):** `vite-lock-v2.log` append RELEASED 06:22:59Z trong
  cửa (giữ 212 s) nhưng quét mtime chỉ thấy lần append cuối — đối chiếu nội dung log
  (F-231-T4-4).
  TICKET+ACQUIRED W1a NGAY KHI cửa mở (06:19:27Z — ngoài cửa đo).
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 231: 0 ỨNG VIÊN vi phạm W1**
  (không có file của luồng khác / parent / điều phối trong W1a; quét 360.128 file cho 0
  mtime) **+ 0 VI PHẠM DECODE từ phía chính T4** (xem §7 DECODE #3); **0 vi phạm W1 từ
  phía chính T4** (xem F-231-T4-4 — ghi của chính T4 / bookkeeping khóa đo, có bằng chứng
  thứ tự + nano-giây).
  Log daemon (b2-spikes/ram-sampler) miễn theo (p2).
  P1/P3/P4/T8/T9/T56 W1 chờ tự báo (P1 tự báo 0 vi phạm W1/DECODE ở P1-231 §7 — chuỗi 0 vi
  phạm W1 của P1 2 → 3; P3 tự báo 0 vi phạm W1/DECODE ở P3-231 §8 (F-231-P3-12); P4 tự
  báo W1 0 vi phạm, DECODE tự báo F-231-P4-8 (xem §8 (d)); T2 tự báo 0 vi phạm W1/DECODE
  ở T2-231 §8; T8/T9 chưa đóng; T56/T01/T5/T7-231 không có file nào trong cửa W1 theo
  quét T4).
  **LƯU Ý cho T10/parent: P4 TỰ BÁO F-231-P4-8 — 7 lần ghi setup trong DECODE #1
  (05:51:29–05:55:40Z) — ứng viên vi phạm DECODE duy nhất đợt 231 (xem §8 (d)).**

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-230 BẢN PARENT 75.937 B / md5 `0cfd825b` (§14.2-230, parent viết
  — mtime 05:59:54Z, TRONG lúc đợt 231 đang chạy). Khi T4 mở lượt (~05:45Z),
  aggregate-230 vẫn là bản T10 51.546 B / `55da3b3e` (§14.2 TRỐNG — khớp brief điều phối
  và lời ghi của P3-231 §5/T7-231 §0); parent viết §14.2-230 lúc ~05:59:54Z — rơi vào
  KHE SẠCH giữa hai cửa DECODE (marker long gỡ 05:59:20Z, marker a đặt 06:14:51Z theo
  P3-231 §5) và TRƯỚC khi cửa W1a mở 06:19:27Z — lần ghi của parent KHÔNG trong cửa
  DECODE nào và KHÔNG trong cửa W1 nào (đối chiếu độc lập: P3-231 §5 ghi cùng kết luận;
  quét mtime của T4 (§7) cho 0 file trong W1a — khớp).
  T4 đo bằng §12/§13 của T10-230 làm bàn giao, rồi đối chiếu quyết parent khi viết LIMITS
  này (xem F-231-T4-10).
  Các quyết liên quan T4 từ §14.2-230 bản parent: (a) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL
  PASS KHÔNG, ĐỢT SẠCH THỨ 22 (tổng điền sẵn GIỮ 32; sạch 21 → 22); (b) OUTAGE: KHÔNG CÓ
  MỚI; ngưỡng 1.900 s (có hiệu lực từ 230); slot-lành GIỮ 0; boot #179 MỚI (parent xác
  minh trực tiếp); (m) #179 thô 44.590/44.684/44.750 ms → T2-231; POSTBOOT #179 CHƯA CÓ
  (nợ T56-231 — ĐÃ TRẢ 06:07:01Z, xem §6/F-231-T4-9); (i) W1: F-230-T4-9/10/11 VI PHẠM
  (parent tự phán vi phạm của chính parent); F-230-T4-8 KHÔNG vi phạm (§7.1(2));
  chuỗi W1 GIỮ 0; **QUY TẮC MỚI TỪ 231: quy trình đóng sổ của parent PHẢI kiểm gate
  W1/DECODE trước MỖI lần ghi**; từ 231 các luồng kiểm lại marker ngay trước khi ghi
  .done/paths dù LIMITS vừa hạ cánh; (j) DECODE: chuỗi 10 → 13 (F-230-T01-1, F-230-T56-1,
  F-230-T4-1 VI PHẠM); F-230-P2-1/P4-8/T8-1 KHÔNG vi phạm; từ 231 gate wrapper phải kiểm
  gate TRƯỚC khi tạo/mở file log; (k) yên #97 0/1 KHÔNG ĐẠT; chuỗi 0-valid 1 → 2;
  P3' GIỮ 62; median GIỮ n=57, mean 47,9737; (n) sổ đề xuất 168/171 CHƯA THĂNG CẤP
  (parent quyết riêng); valid_rounds_p3=52 là bộ đếm chạy script (đứng: 62);
  5 script T4-227 khôi phục xong — nợ ĐÃ TRẢ; (q) parent-230 = 274 (lần thứ 274 liên
  tiếp); T10-230 271→272; điều phối-230 = 273; parent-230 273→274; (r) §14.2-230 TRỐNG
  khi T10 đóng VÀ khi parent đọc — ĐỢT SẠCH THỨ 22; tổng điền sẵn GIỮ 32; không sóng lật
  trong đợt 230; (s) đợt 231 = đợt thứ 41; nợ chuyển T4-231: yên #98 + vòng kiểm marker
  phải abort + quyết thăng cấp sổ đề xuất 168/171 (parent quyết riêng).
  Đối chiếu độc lập cho tính xác thực của §14.2-230 (T4 ghi nhận, KHÔNG tự xác minh tác
  giả): T7-231 §0 đo độc lập TRƯỚC khi parent viết (05:45–05:57Z) và KHỚP Y HỆT các số
  parent viết sau đó — (q) chain 271→272/273/273→274; (m) #179 thô 44.590/44.684/44.750 ms
  (eid 13215–13217); (p) đợt 230 = 13/179/179/178, chờ push 204–230 = 350/1.330/1.270/
  1.244; (b) OUTAGE gap max 1.799,915 s, 0 gap vượt 1.900 s. P3-231 §5 xác nhận aggregate
  lúc mở 51.546 B / `55da3b3e` (§14.2 TRỐNG) → lúc kiểm lại ~06:43Z 75.937 B / `0cfd825b`.
  Luật hợp nhất W1/DECODE T2-226 §7 (hiệu lực từ đợt 227) + quyết (j) đợt 143 (check-only
  dự phòng) + quyết (p) đợt 179 (analyzer ngoài cửa attempt) + quyết đợt 158 (check-files
  bắt buộc) + thủ tục (j)-229 (stat mtime + kiểm-lại-marker sau hạ cánh, từ 230) +
  quy tắc mới (i)-230 (kiểm marker trước .done/paths; quy trình đóng sổ của parent kiểm
  gate trước mỗi lần ghi) + bài học F-230-T4-1 (vòng kiểm marker PHẢI abort — T4 đã áp
  dụng đợt này: mọi lần ghi hậu kỳ đều kiểm marker trong cùng exec ngay trước khi ghi,
  abort nếu hiện) — tất cả vẫn đứng.
- **F-231-T4-1 — att1 LƯỢT HỢP LỆ (20/20 exit 0, median 50,0, LOP B ĐẠT 5/5, 0 spike ≥3,0).**
  Lượt hợp lệ đầu tiên sau 2 đợt 0-valid (229, 230). Chuỗi 0-valid 2 → 0.
  FULL PASS chân yên: ĐẠT.
- **F-231-T4-2 — P3' 62 → 63; sổ đề xuất 169/172 distinct, occ 246/260 — CHƯA THĂNG
  CẤP; `valid_rounds_p3=53` ĐÍNH CHÍNH (bộ đếm chạy script, KHÔNG phải lượt hợp lệ).**
  Sổ 231-proposed xây trên sổ 230-proposed (168/171) + att1 (7 distinct, 1 mới: 143;
  8 occ) = **169/172 distinct, occ 246/260, valid_rounds_p3 53**
  (file `distinct-seq-ledger-231-proposed.json`, md5 `a511469f`).
  **Sổ CHƯA THĂNG CẤP — parent quyết riêng theo (s)-230.** Biến thể nếu parent không chấp
  nhận 230-proposed: cơ sở gộp 228+229 (161/164, occ 230/244) + att1 = **162/165
  distinct, occ 238/252** (xem §3).
- **F-231-T4-3 — Chuỗi median verified_core n=57 → 58, mean 47,9737 → 48,0086; gap với
  P3' (63) GIỮ 5.** Strict-valid 46 → 47, mean 48,0213.
  **5 script T4-227 CÒN NGUYÊN** (kiểm lại 05:47Z, md5 khớp đợt 230 — xem §6).
- **F-231-T4-4 — khóa vite của CHÍNH T4 RELEASED trong W1a** (06:22:59Z, giữ 212 s;
  TICKET+ACQUIRED 06:19:27Z ngay khi cửa mở — ngoài cửa đo).
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6/
  F-227-T4-12/F-228-T4-10/F-229-T4-12/F-230-T4-12. T4 đề xuất KHÔNG tính.
- **F-231-T4-5 — Các phân số tích lũy P1/P2/P3-A1/P3'/P7: T4 tính lại từ file analyzer gốc
  (đề xuất — T10/parent xác nhận phương pháp trước khi thay số đứng).**
  Số đứng hiện tại (GIỮ từ đợt 215, F-228-T4-3): P1 259/264, P2 254/255, P3-A1 224/264,
  P3' 224/238 occ = 158/161 distinct-seq, P7 158/158 (sổ gốc as_of 227).
  Các lượt hợp lệ sau 227: 228-att2 (P1 3/3, P3-A1 3/3 — verdict SAI do p=0,0109,
  (c2) [326, 400, 424], 3 occ / 3 distinct) + 231-att1 (P1 8/8, P3-A1 6/8,
  (c2) 8 occ / 7 distinct). Cộng dồn CHỈ các lượt hợp lệ (229/230 có 0 lượt hợp lệ):
  P1 (259+3+8)/(264+3+8) = **270/275**; P3-A1 (224+3+6)/(264+3+8) = **233/275**;
  P3' occ (chỉ lượt hợp lệ) (224+3+8)/(238+3+8) = **235/249**; P3' distinct (chỉ lượt
  hợp lệ) 158/161 + 400 (mới 228) + 143 (mới 231) = **160/163**.
  P2 KHÔNG tính lại (không có trong output p1p3p7); P7 KHÔNG tính lại (ngữ nghĩa mẫu số
  158 chưa xác minh được từ file gốc). Các số đề xuất này KHÔNG thay số đứng trong LIMITS
  này — T4 ghi để T10/parent quyết.
- **F-231-T4-6 — POLLER GIỮ ĐÚNG LUẬT HỢP NHẤT TRONG CẢ 2 CỬA DECODE POLLER-LOGGED
  (xem §7): 0 lần ghi file trong cửa DECODE #1 + #2.**
  17 poll có DECODE (#5–#15, #36–#41) đều "check-only BO QUA" vào bộ nhớ đệm; gate0wait
  chỉ 1/17/21/25/29/33, đều ngoài cửa; 0 file ghi trong cửa. Gate0 vẫn T5 suốt nhờ
  cờ T5 #179 đã có từ 06:07:01Z.
- **F-231-T4-7 — probe lặng: att1 117 s** (xem §2; đúng mẫu 117 s).
- **F-231-T4-8 — DECODE #3 là CHUỖI cửa con (xem §7): T4 ghi 4 lần kiểm của mình
  (HIỆN 06:26:11Z / 06:32:33Z / 06:38:41Z, VẮNG 06:44:50Z) + đối chiếu biên chính xác
  của P3-231 §8 (#3 pass b 06:23:43–06:27:37Z; #4 pass c 06:28:39–06:34:04Z;
  #5 pass d 06:34:37–06:39:01Z; 6 cửa tổng cộng). T4 KHÔNG ghi file nào trong chuỗi
  cửa này.**
- **F-231-T4-9 — POSTBOOT #179: nợ (b)-230 ĐÃ ĐƯỢC TRẢ 06:07:01Z (xem §6).**
  `round231-t56/POSTBOOT_PASS` 325 B, boot 2da672dd, postboot PASS poll1 độc lập exit 0
  lúc 06:06:53Z (watcher-231). (b)-230 ghi "POSTBOOT #179 CHƯA CÓ (nợ T56-231)" là
  ĐÚNG ở thời điểm parent viết (~05:59:54Z) — KHÔNG cần đính chính, chỉ ghi nhận thời
  điểm trả nợ trong đợt 231. Poller T4 dùng gate0=T4-check-only từ poll #25 rồi T5 từ
  poll #26.
- **F-231-T4-10 — T8/T9-231 CHƯA ĐÓNG lúc T4 đóng cờ (~06:50Z); B2 #42 + live-check
  #50 + chuỗi birefnet xem LIMITS T9-231. P3-231 vừa đóng ~06:49Z; T2-231 LIMITS đã có
  nhưng CHƯA .done.**
  P1/P2/P4/T01/T56/T5/T7-231 đã đóng. T9-method cross-check cho quét mtime (§7) chưa có
  — T9 đối chiếu khi đóng.
  **Nguồn ổn định:** aggregate-230 bản T10 51.546 B / `55da3b3e` (kiểm lúc mở lượt ~05:45Z
  — §14.2 TRỐNG) → bản parent 75.937 B / `0cfd825b` (parent viết §14.2-230 ~05:59:54Z,
  TRONG khe sạch giữa hai cửa DECODE — xem §8 đầu); GAP §159 thuộc T01-231 (chưa đọc
  lúc T4 đóng cờ — T01-231 LIMITS đã đóng, GAP xem T10-231).
  **Boot #179:** số hiệu do parent xác nhận ở (b)/(h)-230 (parent xác minh trực tiếp btime +
  boot_id + uptime -s lúc đóng 230); T4 dùng #179 trong LIMITS này (không còn "đề xuất").
- **F-231-T4-11 — Quyết parent §14.2-230 (bản parent 75.937 B / `0cfd825b`) áp dụng cho
  đợt 231 — T4 dùng làm chuẩn (thay cho §12/§13 T10-230 đã dùng lúc mở lượt):**
  (a) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG, ĐỢT SẠCH THỨ 22; (b) ngưỡng OUTAGE
  1.900 s có hiệu lực từ 230; slot-lành GIỮ 0; (i) W1: F-230-T4-9/10/11 VI PHẠM, chuỗi
  GIỮ 0, quy tắc mới từ 231 (đóng sổ kiểm gate trước mỗi lần ghi; luồng kiểm lại marker
  trước .done/paths); (j) DECODE: chuỗi 10 → 13; (k) yên #97 0/1, chuỗi 0-valid 1 → 2,
  P3' GIỮ 62, median GIỮ n=57; (n) sổ 168/171 CHƯA THĂNG CẤP; (q) parent-230 = 274;
  (s) đợt 231 = đợt thứ 41; nợ chuyển T4-231: yên #98 + vòng kiểm marker phải abort +
  quyết thăng cấp sổ 168/171 (parent quyết riêng).

### Hệ quả cho T10 / parent

- (a) **Yên #98 1/1 — CÓ lượt hợp lệ (att1 median 50,0 + LOP B ĐẠT 5/5 + 0 spike ≥3,0).
  Chuỗi 0 lượt hợp lệ 2 → 0. Ngân sách dùng 1/3.
  FULL PASS đợt 231: chân yên ĐẠT.**
- (b) **P3' 62 → 63; sổ distinct-seq ĐỀ XUẤT 169/172 distinct, occ 246/260**
  (từ sổ 230-proposed 168/171 + 1 seq mới 143; 7 distinct / 8 occ att1; CHƯA thăng cấp
  — chờ parent quyết riêng theo (s)-230);
  **chuỗi median n=57 → 58 (mean 47,9737 → 48,0086), gap với P3' GIỮ 5.**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 **0 event — chuỗi 0 event 0 → 1**.
- (d) T9-231 cần xác nhận B2 #42 + live-check #50 + chuỗi birefnet; T8-231 chưa có LIMITS
  lúc T4 đóng cờ. P3-231 vừa đóng ~06:49Z (J live 30/30 theo §5 P3-231; H3 thử nghiệm
  đợt 4 CUỐI — xem (m)-230); P4-231 đã đóng: **F-231-P4-8 TỰ BÁO 7 lần ghi setup trong
  DECODE #1 (05:51:29–05:55:40Z) — parent/T10 phán có tính vi phạm DECODE hay không;
  W1 0 vi phạm (P4 tự kiểm)**; P1-231: W1 0 vi phạm (chuỗi 0 vi phạm của P1 2 → 3),
  DECODE 0 vi phạm (1 lần hoãn); T2-231: 0 vi phạm W1/DECODE (phần T2; 2 lần thử bị
  chặn đúng luật); T7-231: **CA #62 KHÔNG TÍNH (CHÍNH THỨC — run 262 SUCCEEDED cf 5 s,
  khớp đề xuất (c)-230)**; SUCCEEDED chain 0 → 1 (theo (c)-230). Boot #179 (btime
  1796361145 = 05:12:25Z — parent đã xác nhận số hiệu ở (b)/(h)-230): POSTBOOT #179
  ĐÃ CÓ từ 06:07:01Z (325 B — xem F-231-T4-9); (m) FINAL #178/#179 + ENOSPC
  #178/#179 thuộc T2-231; ngưỡng OUTAGE 1.900 s có hiệu lực từ 230 (theo (b)-230).
- (e) Hệ quả F-146-T4-1 + F-214-T4-3(i) ÁP DỤNG đợt này: att1 exit 0 + median ≤ 60 +
  LOP B ĐẠT 5/5 → TÍNH lượt (fail-closed chiều ngược: chỉ tính khi đủ cả 3 điều kiện —
  xem F-231-T4-1).
- (f) **W1: 0 ỨNG VIÊN vi phạm đợt 231** (quét 360.128 file cho 0 mtime trong W1a;
  0 vi phạm W1 từ phía chính T4 — F-231-T4-4 vite-lock miễn);
  P1/P3/P4/T2 tự báo 0 vi phạm W1 (xem §7); T8/T9/T56 W1 chờ tự báo.
  **DECODE: 1 ỨNG VIÊN vi phạm từ phía luồng khác — F-231-P4-8** (P4 TỰ BÁO 7 lần ghi
  setup trong DECODE #1; parent/T10 phán — nếu tính, chuỗi DECODE 13 → 14; nếu không,
  GIỮ 13); **0 vi phạm DECODE từ phía chính T4** (F-231-T4-6 poller giữ đúng luật cả 2
  cửa poller-logged; 0 ghi trong chuỗi cửa #3 — xem §7/F-231-T4-8).
- (g) §14.2-230 trên đĩa là bản parent (75.937 B / `0cfd825b`, mtime 05:59:54Z) — T10-231
  dùng bản này làm nguồn quyết (T4 mở lượt bằng bản T10 51.546 B / `55da3b3e` + §12/§13
  T10-230, rồi đối chiếu quyết parent khi viết LIMITS — xem F-231-T4-10). GAP §159: thuộc
  T01-231 (LIMITS đã đóng; parent sẽ xem xét/đính chính §159 lúc đóng 231 theo (s)-230).
- (h) Chuỗi 0 lượt hợp lệ 2 → 0 — chân yên của FULL PASS đợt 231 ĐẠT.
- (i) **DECODE: 0 vi phạm từ phía chính T4 — F-231-T4-6/F-231-T4-8. Chuỗi DECODE riêng
  GIỮ 13** (mốc theo (j)-230) trừ khi parent tính F-231-P4-8 → 14.
- (j) **(q) đợt 231 (tính từ aggregate-230 BẢN PARENT 75.937 B / `0cfd825b`, theo §14.2
  (q)-230 bản parent): parent-230 = 274;
  T10-231 trước 272 → sau 273; điều phối-231 = 274; parent-231 trước 274 → sau 275.**
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round231-t4/` — xác minh bằng
  md5sum TRÊN ĐƯỜNG repo-1 sau khi copy, mtime bản repo-1 06:51:32.666–06:51:32.677Z):
  `poll-wait-t4-231.sh` md5 `eeb2e82dfb523f00d0ed13e570d6260f` (27.570 B),
  `run-attempt-231.sh` md5 `e199585bea093780b1f2a5af62a781ea` (5.739 B),
  `run-analyzers-231.sh` md5 `0532bedfe2178c89949934b5c8206e1e` (4.190 B),
  `distinct-seq-231.py` md5 `df1b3d1e67d2e30d56ebf6fb6e4e3c65` (4.442 B),
  `spike-report-231.py` md5 `da091299d8fa5823e6cccae004cca94b` (5.772 B),
  `check-files-231.sh` md5 `b5d8989b393fa24ef092616000f15f28` (2.534 B).
  KHÔNG stage lại 5 script T4-227 (đã tính trong đợt 227 — xem §6/F-231-T4-3).
  KHÔNG stage: `stats-231.py`, `build-median-chain-231.py`, `median-chain-231.json`,
  `check-classb-t4.sh`, `t4-attempt-inner.sh`, `scan-windows-231.py`,
  `scan-windows-231-outer.py` — file làm việc trong `hidden_files/round231-t4/`
  (`median-chain-231.json` là danh sách đầy đủ 58 median đã xác minh;
  sổ đề xuất att1 vẫn là đề xuất, chưa thăng cấp). Không stage lại probe/b.json
  (byte-identical với đợt 221/222/224/225/226/227/228/229/230,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb chỉ đổi token 230→231.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round231-t4.txt`.

## Phụ lục A — số liệu poll (stats-231.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 05:48:18Z, boot 2da672dd; RAM 1.617 MB;
  load1 2,92, load5 2,22; blockers=1 (vite preview :5193 của luồng khác); gate0 khong-dat
  (postboot_exit=1, apt=1); dpkg 1679→1679; decode-flag=0. (rc=7 theo thiết kế.)
- **Instance 2:** 42 poll, 05:48:26Z–06:19:27Z, boot 2da672dd; RAM min 1.051 MB, max 3.305 MB
  (≥1024: 42/42; 500–1023: 0/42; <500: 0/42); load1<2: 21/42; load5<2: 6/42; blockers>0: 8;
  apt>0: 21; gate0 T5=17/42, T4-check-only=1/42, khong-dat=24/42; lock không=42;
  dpkg 1679→1727.
- **Tổng poll thật: 43.** Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 6/43 —
  #4 05:50:43Z (RAM 2.099, L1 1,24, L5 1,91, blk 1, gate0 khong-dat),
  #5 05:51:28Z (RAM 1.463, L1 0,62, L5 1,66, blk 1, gate0 khong-dat),
  #36 06:14:55Z (RAM 2.938, L1 0,68, L5 1,72, blk 0, gate0 T5 — DECODE vừa mở),
  #37 06:15:40Z (RAM 2.265, L1 0,77, L5 1,61, blk 0, gate0 T5 — DECODE),
  #38 06:16:26Z (RAM 1.995, L1 0,75, L5 1,47, blk 0, gate0 T5 — DECODE),
  #42 06:19:27Z (RAM 2.337, L1 1,00, L5 1,81, blk 0, gate0 T5 — MỞ W1a).
  Boot 2da672dd: RAM≥1024 lần cuối 06:19:27Z #42; RAM<1024 lần đầu KHÔNG CÓ.
- LƯU Ý (F-231-T4-5): các phân số tích lũy P1/P2/P3-A1/P3'/P7 trong output stats-231.py
  là số gốc as_of 227 (GIỮ từ đợt 215) — KHÔNG phải số cộng dồn tới 231. Số đứng trong
  LIMITS này: P3' 63 (§3); sổ đề xuất 169/172 distinct, occ 246/260 (§3);
  chuỗi median n=58, mean 48,0086 (§4).
