# PHASE9_ROUND230_T4_LIMITS.md — T4 đợt 230 (yên #97 trên boot #178)

T4 đợt 230 — luồng YÊN: đo yên #97 + khôi phục 5 script T4-227 + sổ đề xuất (gộp đúng).
Editing Core — Audio Mixer, đợt thứ 40 theo hướng mới.
Đợt 230 mở lượt cron 09:35 +07 04/12/2026 (run 94cbe5fa, đang chạy); boot #178 suốt đợt
(btime 1796349273 = 01:54:33Z, boot_id `82de4239-39c8-4f07-a689-31c28de49855` — KHÔNG reboot
trong lúc đo). Hạn cờ ~05:00Z, hạn cứng 05:35:51Z 04/12/2026.
T4 chạy 3 attempt 03:19–03:30Z (dùng hết ngân sách 3/3, KHÔNG có lượt hợp lệ — xem §1).

## §1. Verdict — KHÔNG ĐẠT: yên #97 0/1 lượt hợp lệ (cả 3 attempt đều fail-closed)

- **Yên #97: 0/1 lượt hợp lệ.** Poller thoát 03:31:10Z sau khi dùng hết 3/3 attempt
  ("attempt3-82de4239 loi (exit=2) - DA HET NGAN SACH 3 ATTEMPT/DT - thoat poller").
- **Chuỗi 0 lượt hợp lệ 1 → 2** (đợt 229: 0 → 1; đợt 230: 1 → 2 — đợt không hợp lệ thứ hai
  liên tiếp; chuỗi 2 đợt hợp lệ #94/#95 đã đứt từ đợt 229). **Chân yên của FULL PASS đợt 230:
  KHÔNG ĐẠT.**
- att1 median **51,0** (≤ 60 ✓) nhưng **LOP B VI PHẠM (B2)** → không tính; att2 median **50,0**
  (≤ 60 ✓) nhưng **LOP B VI PHẠM (B2)** → không tính; att3 **exit 2 (page wedged, partial
  16/20)** — median partial 48,0 + LOP B ĐẠT 5/5 nhưng probe không hoàn thành → không tính.
  Lần đầu kể từ đợt 228 cả 3 attempt đều có median ≤ 60 mà vẫn 0/1 — cả 3 đều gãy ở lý do
  khác median (B2 ×2 + wedged ×1).
- P3' **GIỮ 62 lượt** (§3 — 0 lượt hợp lệ mới). Chuỗi median **GIỮ n=57, mean 47,9737** (§4).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5: **2 event ở att2 (max +14f)** — **chuỗi 0 event
  GIỮ 0** (đã 0 sau đợt 229; F-230-T4-6).
- P1 att1/att2 **YẾU** (2/2, p=0,0228 / 0,0205, n=2 < 3); P3-A1 att1/att2 **YẾU** (p=0,0594 /
  0,0943); P7 cả 3 attempt **ĐÚNG**. att3 (partial): P1 **ĐÚNG** (4/4, p=0,00027),
  P3-A1 **ĐÚNG** (4/4, p=0,0056), P7 **ĐÚNG** — nhưng att3 không hợp lệ (exit 2) nên
  không đưa vào chuỗi nào ngoài sổ đề xuất (xem §3 + F-230-T4-5).
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212;
  mọi poll đều `tree=YES`.
- P4-230 đã đóng lúc 03:55:28Z và P3-230 đóng lúc 03:58:56Z (trong lúc T4 viết LIMITS);
  T8/T9-230 CHƯA ĐÓNG lúc T4 đóng cờ (~03:59Z) — B2 #41 / live-check #49 / chuỗi birefnet
  xem LIMITS T9-230 (§5). P1/P2/T01/T2/T5/T7/T56-230 đã đóng (7/12 cờ lúc ~03:54Z).

## §2. Ba attempt (cả 3 trên boot #178 — btime 1796349273 = 01:54:33Z 04/12/2026, boot_id `82de4239-39c8-4f07-a689-31c28de49855`)

| Attempt | Cửa W1 (marker) | JSON → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 03:19:20–03:22:53Z | 20/20 (03:20:49Z) → 03:22:47Z | 20/20, exit 0 | 51,0 ms (n=600; p90 76,0; max 113; min 28; hậu flip 51,0) | **VI PHẠM B2** |
| att2 | W1b 03:24:01–03:27:34Z | 20/20 (03:25:31Z) → 03:27:28Z | 20/20, exit 0 | 50,0 ms (n=599; p90 78,0; max 248; min 28; hậu flip 48,0) | **VI PHẠM B2** |
| att3 | W1c 03:27:57–03:30:47Z | partial 16/20 → 03:30:41Z | partial, exit 2 | 48,0 ms partial (n=445; p90 76,6; max 127; min 29; hậu flip 47,0) | ĐẠT 5/5 |

- **att1 (W1a, gate poll #43 03:19:20Z: load1 0,63, load5 1,86, RAM 1.401 MB, gate0=T5).**
  LOP B **VI PHẠM: B2 (load)** — sampler n=101, **load1 max 4,06**, RAM min 768 MB
  (0/101 mẫu <500; 30/101 mẫu <1024); B1 ĐẠT (load5 lúc kết thúc ≤2,5); B3/B4/B5 ĐẠT
  (không reboot; dpkg delta 0; RAM min 768 MB).
  JSON 3.268.020 B (20/20). Load1 trung bình theo pass: 2,24 → 4,01 (tăng dần suốt lượt —
  xem perpass §2 dưới); median theo pass 38,0–60,0.
  **KHÔNG HỢP LỆ: LOP B vi phạm** (dù exit 0 + median 51,0 ≤ 60 — fail-closed).
  (c2) 2 seq [397, 470] — coverage 2/2 (xem §3). Wallbands: 0–20k median 46,5 (n=86) /
  20–32k median 54,5 (n=98) / 32–45k median 49,0 (n=112) / 45–62k median 52,0 (n=137) /
  62–70k median 54,5 (n=64) / 70–80k median 51,0 (n=83). Labellag/lag5: (b) 0 occ ≥5f cả
  hai khối; lag5 0 event.
- **att2 (W1b, gate poll #45 03:24:00Z: load1 1,15, load5 1,92, RAM 1.574 MB, gate0=T5).**
  LOP B **VI PHẠM: B2 (load)** — sampler n=101, **load1 max 4,60**, RAM min 699 MB
  (0/101 mẫu <500; 41/101 mẫu <1024); B1 ĐẠT; B3/B4/B5 ĐẠT (không reboot; dpkg delta 0).
  JSON 3.348.940 B (20/20). Load1 trung bình theo pass: 1,01 → 3,29 (tăng dần, đỉnh ở
  các pass giữa — xem F-230-T4-3); median theo pass 38,5–62,0 (1 pass median 62,0 > 60 —
  xem file perpass att2; median toàn lượt vẫn 50,0 ≤ 60).
  **KHÔNG HỢP LỆ: LOP B vi phạm** (dù exit 0 + median 50,0 ≤ 60 — fail-closed).
  (c2) 2 seq [192, 290] — coverage 2/2 (xem §3). Wallbands: 0–20k median 51,0 (n=76) /
  20–32k median 55,0 (n=97) / 32–45k median 48,5 (n=108) / 45–62k median 46,5 (n=138) /
  62–70k median 51,0 (n=69) / 70–80k median 43,5 (n=80). Labellag (b) khối chính 0 occ
  ≥5f (max 4f, n=190); khối đối chứng `skippedLatest=0`: **10 occ ≥5f (max +14f, n=522)**
  — chính là 2 event lag5 (xem F-230-T4-6).
- **att3 (W1c, gate poll #46 03:27:56Z: load1 0,90, load5 1,70, RAM 1.830 MB, gate0=T5).**
  **PAGE-WEDGED — exit 2, partial JSON 16/20 (2.530.551 B).** Cả 3 fetch timeout 30 s sau
  pass 16 (writePartial tickCost/blendTick/c2DrawLog — xem F-230-T4-5); vòng pass tự thoát
  sau pass 16, không chạy pass tiếp theo. tickCost partial n=445 median 48,0.
  LOP B ĐẠT 5/5: sampler n=80, load1 max 3,50, RAM min 1.188 MB (0/80 mẫu <500; 0/80 mẫu
  <1024); B1/B3/B4/B5 ĐẠT (không reboot; dpkg delta 0). 10 spike ≥3,0 — 0 trong cửa đo
  (không có JSON 20/20 nên không xác định được cửa đo), 0 vượt 4.
  **KHÔNG HỢP LỆ: probe không hoàn thành (exit 2, partial)** — dù median partial ≤ 60 và
  LOP B đạt (fail-closed: chỉ tính lượt khi probe 20/20 + exit 0).
  (c2) 4 seq [171, 198, 223, 340] — coverage 4/4 TRÊN LOG PARTIAL (c2DrawLog n=863, 16 pass;
  xem §3 + F-230-T4-5). Wallbands (partial): 0–20k / 20–32k / 32–45k / 45–62k / 62–70k /
  70–80k — xem file wallbands att3 (n=445). Labellag (b) 0 occ ≥5f cả hai khối (main max 3f
  n=110; control max 3f n=360). Lag5 0 event.
- **F-230-T4-7 — probe lặng: att1 118 s, att2 117 s, att3 không có JSON 20/20.**
  att1: JSON 20/20 03:20:49Z → inner-end 03:22:47Z = **118 s** — lần thứ 3 mẫu 117 s bị lệch
  (lần đầu: att2 đợt 227 là 118 s; lần 2: att2 đợt 229 là 116 s; các đợt còn lại đều 117 s).
  att2: 03:25:31Z → 03:27:28Z = 117 s. att3: probe-start 03:27:59Z → inner-end 03:30:41Z
  (không có mốc JSON 20/20 để tính probe lặng — trang wedged sau pass 16).
  Không có JSON mới sau 20/20 trong lúc probe lặng (att1/att2); inner-end đúng lịch cả 2 attempt
  hoàn thành.

## §3. (c2) + P3' — GIỮ 62 lượt (0 lượt hợp lệ mới); sổ đề xuất GỘP ĐÚNG 168/171

- **(c2): att1 2 seq [397, 470]; att2 2 seq [192, 290]; att3 (partial) 4 seq [171, 198, 223, 340].**
- **att1 seq 397: DAT** (stall_truoc=6; covered 1/1, delta +29 ms); **seq 470: DAT**
  (stall_truoc=5; covered 1/1, delta +28 ms).
  P1 att1: **YẾU** (2/2 seq gần run-end, baseline 54/358 = 0,1508, p=0,02275 — n=2 < 3 và
  p > 0,01); P3-A1 att1: **YẾU** (2/2 đóng băng-tại-tick, baseline 87/357 = 0,2437,
  p=0,05939); P7: **ĐÚNG** (làm yếu desync — tre ≥+1f: 0 entry).
  P3' att1 (mức attempt): 2/2 seq stall≥2 — P3' DAT ở mức attempt.
- **att2 seq 192: DAT** (stall_truoc=2; covered 1/1, delta −23 ms); **seq 290: DAT**
  (stall_truoc=4; covered 1/1, delta −20 ms).
  P1 att2: **YẾU** (2/2, baseline 51/356 = 0,1433, p=0,02052); P3-A1 att2: **YẾU** (2/2,
  baseline 109/355 = 0,3070, p=0,09427); P7: **ĐÚNG** (tre ≥+1f: 0 entry).
  P3' att2 (mức attempt): 2/2 seq stall≥2 — P3' DAT ở mức attempt.
- **att3 (partial) seq 171: DAT** (stall_truoc=2; covered 1/1, delta −24 ms);
  **seq 198: DAT** (stall_truoc=7; covered 1/1, delta −27 ms); **seq 223: DAT**
  (stall_truoc=5; covered 1/1, delta −23 ms); **seq 340: DAT** (stall_truoc=3; covered 1/1,
  delta −25 ms).
  P1 att3: **ĐÚNG** (4/4 seq gần run-end, baseline 30/235 = 0,1277, p=0,00027 — n=4 ≥ 3 và
  p < 0,01); P3-A1 att3: **ĐÚNG** (4/4 đóng băng-tại-tick, baseline 64/234 = 0,2735,
  p=0,00560); P7: **ĐÚNG** (tre ≥+1f: 0 entry).
  P3' att3 (mức attempt): 4/4 seq stall≥2 — P3' DAT ở mức attempt (TRÊN DỮ LIỆU PARTIAL —
  xem F-230-T4-5).
- **P3' GIỮ 62 lượt** — cả 3 attempt đều KHÔNG hợp lệ nên KHÔNG cộng lượt nào.
  Các phân số tích lũy GIỮ NGUYÊN số liệu từ đợt 215 (P1 259/264, P2 254/255, P3-A1 224/264,
  P3' 224/238 occ = 158/161 distinct-seq, P7 158/158 — xem F-228-T4-3).
- **Sổ đề xuất mới đã ghi: `distinct-seq-ledger-230-proposed.json`** (md5 `fc510eee`,
  trong `hidden_files/round230-t4/`): gộp 3 attempt đợt 230 (8 seq, 8/8 DAT) lên trên
  **sổ GỘP 228+229** (xem F-230-T4-4):
  att1: seq 397 ĐÃ CÓ + seq 470 MỚI; att2: seq 192 + 290 MỚI; att3 (partial): seq 171 + 198
  + 223 + 340 MỚI → distinct 161/164 → **168/171**, occ 230/244 → **238/252**
  (occ đợt này 8/8 từ c2coverage gộp; mỗi seq xuất hiện đúng 1 lần).
  **Sổ đề xuất CHƯA THĂNG CẤP — T10/parent phán.** `valid_rounds_p3` trong sổ đề xuất ghi
  52 — đây là số lượt-chạy-đóng-góp của script distinct-seq (cộng 1 mỗi lần chạy: 49 + 1
  (228) + 1 (229) + 1 (230)), KHÔNG phải số lượt hợp lệ; số lượt hợp lệ đứng là **62**.
  Không trích 52 làm số lượt hợp lệ (cùng cảnh báo F-227-T4-6/F-226-T4-7/F-228-T4-3/
  F-229-T4-4 — xem F-230-T4-4).
  CAVEAT att3: 4 seq att3 lấy từ dữ liệu PARTIAL (16/20 pass, c2DrawLog n=863 thay vì ~1.160)
  — các seq đã phát hiện là quan sát thật trong 16 pass đã chạy (covered 4/4, stall-verified),
  nhưng các pass 17–20 thiếu nên sổ có thể THIẾU seq (không thừa — không có false positive
  nào từ partial). T10/parent có thể loại 4 seq att3 khi quyết; nếu loại, sổ đề xuất còn
  **164/167 distinct, occ 234/248** (161/164 + 470 + 192 + 290).

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: GIỮ n=57 lượt, mean 47,9737 (verified_core), min 39,0,
  max 60,0, 0 lượt vượt 60.** (0 lượt hợp lệ mới — att1/att2 median ≤ 60 nhưng LOP B vi phạm;
  att3 exit 2.)
  Ghi chú hai mean: strict-valid 46 lượt có mean 47,9783; verified_core 57 lượt (46
  strict-valid + 11 lượt kỷ P 128–138) có mean 47,9737 — hai con số khác nhau là đúng,
  không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round230-t4/median-chain-230.json`
  (193 attempt quét (+3 so với 190 đợt 229); strict-valid 46; verified_core 57, mean
  47,9737; entries đợt 230: att1 51,0 exit 0 lopb False invalid (lopB); att2 50,0 exit 0
  lopb False invalid (lopB); att3 48,0 exit 2 lopb True invalid (exit!=0)).
  Gap với 62 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết
  từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-230.py` (range tới đợt 230, 128–230; `claimed_P3_luot` tính
  động 62 + số lượt hợp lệ đợt 230 (= 0) → 62; công thức gap giữ nguyên — cùng mẫu
  F-227-T4-7/F-228-T4-4/F-229-T4-5). Lưu ý: script in "ky vong: n=58" là hằng cũ từ
  thời đợt 210 (thực tế verified_core n=57) — chỉ là dòng in, không ảnh hưởng số liệu.
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f ở cả 3 attempt
  trong khối chính `skippedLatest=1` (att1 max 4f n=146; att2 max 4f n=190; att3 max 3f
  n=110). Khối đối chứng `skippedLatest=0`: att1 0 occ ≥5f (max 4f, n=570); att2
  **10 occ ≥5f (max +14f, n=522)** — chính là 2 event lag5 (xem F-230-T4-6); att3
  0 occ ≥5f (max 3f, n=360).
  T2-230 LIMITS đã có lúc T4 đóng nhưng T4 chỉ ghi đề xuất (cùng mẫu đợt
  216/217/218/219/220/221/222/224/225/226/227/228/229 — T2 không phán chuỗi labellag).
- **Lag5: att1 0 event; att2 2 event (max +14f); att3 0 event.**
  **Chuỗi 0 event GIỮ 0** (đã 0 sau đợt 229 — att2 đợt này có event nên chuỗi không tăng).
  Event 1 att2: 2 occ, M=[19], tBlend 81018–81094 (76 ms), presented 17→20, label 14→14,
  lag max +5f. Event 2 att2: 8 occ, M=[31], tBlend 81094–81404 (310 ms), presented 20→29,
  label 17→25, lag max +14f (seq 462–467 — KHÔNG phải seq (c2) vì (c2) att2 là [192, 290]).
  Lịch sử lag5: đợt 221: 1 event ở att1; đợt 222: 1 event ở att2; đợt 224: 1 event ở att1,
  max +5f; đợt 225: 1 event ở att2, max +17f — lớn nhất từng ghi; đợt 226: 0 event;
  đợt 227: 1 event ở att2, max +7f; đợt 228: 0 event; đợt 229: 1 event ở att2, max +9f;
  đợt 230: **2 event ở att2, max +14f** — lớn thứ hai từng ghi (sau +17f đợt 225) và là
  lần đầu có 2 event trong một attempt. T4 ghi để T10/parent theo dõi (lag5 không nằm
  trong luật verdict yên — chỉ theo dõi).

## §5. B2 + live-check + spike-report ngưỡng 3,0 — T9-230 CHƯA ĐÓNG (F-230-T4-15)

- **T9-230 CHƯA ĐÓNG lúc T4 đóng cờ (~03:59Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-230.**
  Daemon T9-230 vẫn chạy lúc T4 đóng (`b2-spikes.log` mtime 03:45Z, 108.320 B, 238 entry
  SPIKE; `ram-sampler.log` đang cập nhật; T9 đã chạy `sampler-autotrigger.py --dry-run`
  suốt đợt — xuất hiện trong ps-before/after cả 3 attempt).
- **Spike-report ngưỡng đúng 3,0 (script `spike-report-230.py`, kết quả đầy đủ trong
  `spike-report-230-out.txt`):**
  Cửa đo = probe-start .. JSON 20/20 (20 pass đo tickCost); cửa lặng = JSON 20/20 .. inner-end;
  cửa W1 = CUA YEN MO .. W1-ACTIVE xoa. (att3 không có JSON 20/20 nên không xác định được
  cửa đo/cửa lặng — spike chỉ phân loại IN-W1-ONLY.)
  | Attempt | Sampler n | Spike ≥3,0 | Trong cửa đo | Vượt 4 (phạm B2) | load1 max |
  |---|---|---|---|---|---|
  | att1 | 101 | **41** | 29 | **4** | **4,06** |
  | att2 | 101 | **19** | 19 | **8** | **4,60** |
  | att3 | 80 | **10** | 0 (không có cửa đo) | **0** | 3,50 |
  **Phán về verdict LOP B: att1/att2 VI PHẠM B2 đã được poller ghi đúng (LOP-B-TONG: VI PHAM);
  att3 LOP B ĐẠT 5/5 đã ghi trong classb là ĐÚNG — KHÔNG cần đính chính verdict nào.**
  - att1: 41 spike ≥3,0 — ramp kéo dài 03:19:51–03:21:28Z (~97 s), đỉnh 4,06 lúc
    03:20:11–03:20:13Z và 4,01 lúc 03:20:46–03:20:48Z; 29 spike ROI VÀO cửa đo
    (03:19:51–03:20:48Z), 12 spike trong cửa lặng (03:20:50–03:21:28Z); 4 mẫu vượt 4.
    Nguồn tải: **chính WebKitWebProcess của T4** (pid 195583, 74,6% CPU lúc 03:20:10Z;
    79,5% lúc 03:20:46Z) + MiniBrowser (31,1–32,9%) — đối chiếu độc lập từ `b2-spikes.log`
    của T9 (cùng ramp; top process tại đỉnh: WebKitWebProces 74,6%, MiniBrowser 31,1%,
    hatch 5,9%, MainThread 5,4%). KHÔNG có ffmpeg/chrome/node-test của luồng khác trong
    top process. Đây là tải TỰ GÂY bởi renderer của chính phép đo (cùng mẫu F-229-T4-2 —
    đợt thứ hai liên tiếp B2 vi phạm do renderer tự đốt CPU).
  - att2: 19 spike ≥3,0 — TẤT CẢ 19 đều ROI VÀO cửa đo (03:24:31–03:25:28Z); 8 mẫu vượt 4
    (4,60 ×3 @03:25:00–03:25:04Z; 4,31 ×2 @03:25:06–03:25:08Z; 4,04 ×3 @03:25:10–
    03:25:14Z); đỉnh 4,60 lúc 03:25:01Z. Nguồn tải: **chính WebKitWebProcess của T4**
    (pid 198788, 76,7% CPU) + MiniBrowser (32,6%) — đối chiếu độc lập từ `b2-spikes.log`
    của T9 (top process tại đỉnh: WebKitWebProces 76,7%, MiniBrowser 32,6%, hatch 6,0%).
    KHÔNG có process nặng của luồng khác.
  - att3: 10 spike ≥3,0 (03:29:06–03:29:24Z, max 3,50) — 0 vượt 4, 0 trong cửa đo
    (không xác định được cửa đo do partial); LOP B ĐẠT là ĐÚNG.
- **Số liệu đối chiếu từ phía T4 (chỉ dùng làm đối chiếu):**
  `ram-sampler.log` (T9) và `b2-spikes.log` (T9, 238 entry SPIKE) khớp sampler T4 ở cả
  hai đỉnh (4,06 @03:20:10Z; 4,60 @03:25:01Z).
- Top process trong các cửa (theo ps-before/after của T4 — snapshot tức thời):
  W1a — vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run); không có
  ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1b — vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run) + driver P3
  (`run-all230.sh`) + vòng chờ gate của một luồng khác (bash loop kiểm W1/DECODE mỗi 30 s,
  nhẹ); không có ffmpeg/chrome/node-test của luồng khác trong snapshot.
  W1c — vite của chính T4 + `sampler-autotrigger.py` của T9 (--dry-run); không có
  ffmpeg/chrome/node-test của luồng khác trong snapshot.
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-230.
- P4-230 đóng 03:55:28Z, P3-230 đóng 03:58:56Z (trong lúc T4 viết LIMITS — xem §8 (d));
  T8-230 CHƯA ĐÓNG lúc T4 đóng cờ; P1/P2/T01/T2/T5/T7/T56-230 đã đóng.

## §6. Khôi phục 5 script T4-227 + GST / apt / postboot — boot #178

- **5 script T4-227 ĐÃ KHÔI PHỤC (F-230-T4-16 — nợ (i)-229 ĐÃ TRẢ).** Copy từ
  `hidden_files/round227-t4/` vào `repo-1/apps/web/scripts/` lúc **02:47:20Z** (trước khi đo
  yên), marker SẠCH cả trước và sau khi copy
  (kiểm 4 đường trong cùng lệnh, ngay trước `cp`):
  | Script | md5 trên đường repo-1 (sau copy) | mtime bản repo-1 | size |
  |---|---|---|---|
  | run-attempt-227.sh | `f9b49ec09471e301db32cc2a12e2fa6d` | 2026-12-04 02:47:20.086823438Z | 5.739 B |
  | run-analyzers-227.sh | `ca232bccef25f3b31274626e1db91b88` | 2026-12-04 02:47:20.090580616Z | 4.190 B |
  | distinct-seq-227.py | `65d26aa266c4d29d8a5318026ae10f40` | 2026-12-04 02:47:20.091182999Z | 4.442 B |
  | spike-report-227.py | `adadb0d53063d4ff9d8c2f3d4371331b` | 2026-12-04 02:47:20.092070983Z | 5.772 B |
  | check-files-227.sh | `9825de195fa439341289ab99d422717c` | 2026-12-04 02:47:20.092124663Z | 2.534 B |
  md5 khớp byte-chính-xác với bản sao trong `hidden_files/round227-t4/` (xác minh bằng
  `md5sum` TRÊN ĐƯỜNG repo-1 sau khi copy — theo bài học quy trình (i)-229).
  Đối chứng: `poll-wait-t4-227.sh` vẫn có sẵn từ trước (`cf96f2d2`, không mất).
  **Số đếm KHÔNG viết lại** (5 script đã tính trong đợt 227; không đưa vào paths đợt 230 —
  xem §8). Kết luận F-229-T4-18 (CHƯA TỪNG GHI, không phải đã bị xóa) đứng.
- **Boot #178** (btime 1796349273 = 01:54:33Z 04/12/2026; boot_id
  `82de4239-39c8-4f07-a689-31c28de49855`): KHÔNG reboot trong lúc đo (kiểm lại trước khi
  đóng ~03:54Z — btime/boot_id/uptime -s KHÔNG ĐỔI).
  **POSTBOOT #178 ĐÃ CÓ từ 02:46:58Z** (xem F-230-T4-14): `round230-t56/POSTBOOT_PASS`
  315 B / md5 `97df827d`, boot 82de4239, replay-day-du, poll=0, exit 0 (watcher-230,
  T56-230). Poller T4 dùng làm gate0=T5 từ poll #1 (t5flag=PASS cả 46 poll). Mâu thuẫn
  với (h)-229 của parent ("POSTBOOT #178 CHƯA CÓ (nợ T56-230)") — xem F-230-T4-14;
  T7-230 §0.2 cũng xác nhận "ĐÃ CÓ trong lúc T7 làm việc".
  Boot #176/#177 ĐÃ XÁC NHẬN theo (h)-229 (parent). Survey #178 đầy đủ thuộc T01-231
  theo lệ (T01-230 đã survey 02:44–02:45Z — parent chấp nhận làm survey của record
  theo đính chính §158 (11)).
- dpkg.log: **1519 dòng ổn định suốt đợt** (không reset — không reboot trong đợt).
  Không có apt-get/dpkg chạy trong cửa attempt (pgrep -x = 0; ps exact-comm = 0; B4 ĐẠT cả
  3 attempt; dpkg delta trong cửa = 0 cả 3 attempt). **apt>0 ở 0 poll** (khác đợt 229:
  apt chạy sau reboot — đợt này reboot xảy ra TRƯỚC khi đợt mở).
- vite chạy được (probe 20/20 att1/att2; att3 wedged sau pass 16 — xem F-230-T4-5;
  median ≤ 60 cả 3 attempt, kể cả partial att3).
- RAM (quan sát): poll min 445 MB (poll #12 02:55:57Z — poll RAM<500 duy nhất, trong cửa
  DECODE #1); poll max 2.023 MB. RAM min theo attempt: att1 768 MB → att2 699 MB →
  att3 1.188 MB (att1: 0 mẫu <500; 30/101 mẫu <1024; att2: 0 mẫu <500; 41/101 mẫu <1024;
  att3: 0 mẫu <500; 0/80 mẫu <1024 — RAM dư dả ở att3; chuỗi E-247 xem T9-230;
  parent ĐÃ ĐÓNG E-247 ở (r)-228 và TÁI KHẲNG ĐỊNH ở (g)-229; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-230.py — `hidden_files/round230-t4/poll-t4.log`)

- Tổng **47 poll thật** (1 test + 46 poller), 02:47:26Z–03:27:56Z, 1 boot
  (82de4239 — KHÔNG reboot trong lúc polling).
  RAM 445–2.023 MB (≥1024: 27/47; <500: 1/47 — poll #12 02:55:57Z, 445 MB, trong cửa
  DECODE #1); load1<2 19/46, load5<2 7/46 (instance 2); blockers (comm-based) >0 8 poll;
  apt>0 0 poll; gate0 T5=46/46; lock không=46; dpkg 1519→1519.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 3/47** —
  #43 03:19:20Z (mở W1a), #45 03:24:00Z (mở W1b), #46 03:27:56Z (mở W1c).
  Chỉ 3 poll trong 46 poll mở được cửa — các poll còn lại bị chặn bởi tải (load1/load5 cao
  kéo dài, đặc biệt #15–#42) / DECODE (#3–#13, #35–#39) / RAM<1024 (19/46 poll instance 2)
  / blockers (8 poll).
- Chờ gate mở lần đầu: **~31m41s** (poller mở 02:47:39Z → #43 03:19:20Z, gồm DECODE #1
  499 s + DECODE #2 226 s + tải cao kéo dài + RAM<1024 xen kẽ).
  Chờ gate giữa att1 và att2: **~1m07s** (W1a đóng 03:22:53Z → gate #45 03:24:00Z;
  poll #44 03:23:15Z chưa đủ (load5 2,13); analyzer att1 + eval xong trong thời gian chờ).
  Chờ gate giữa att2 và att3: **~22 s** (W1b đóng 03:27:34Z → gate #46 03:27:56Z).
- Blockers>0 ở 8 poll (comm-based): vite preview :5193 của luồng khác (P2 pan-a) và/hoặc
  `vite build` của luồng khác — tất cả thoáng qua, không chặn cửa nào khi gate mở (mọi poll
  mở cửa đều blockers=0). 7 file snapshot blockers-list (1 poll trong cửa DECODE nên
  snapshot chỉ chạy qua pipe, không lưu file — đúng luật F-227-T4-2).
- **Poll test ghi đúng hạn cắt 04:30Z — không lặp F-220-T4-9/F-221-T4-10:**
  dòng TEST-start 02:47:26Z ghi đúng "deadline=2026-12-04T04:30:00Z"; `DEADLINE_S` trong
  script ĐÚNG là 04:30Z 04/12. Chuỗi header đã sạch từ đợt 222.
- Kiểm tra file bắt buộc (quyết đợt 158): `check-files-230.sh` chạy ĐẠT lúc setup (02:47Z
  — đủ file, md5 đúng: probe `4291e539`, b.json `078938cf`, vite config `e3e874e1`,
  preview.tsx `4ee77197`, CẢ 10 script analyzer đã kiểm) VÀ trước mỗi attempt (poller gọi
  trước run-attempt — cả 3 lần đều ĐẠT, không lần nào chặn attempt).
- Ghi chú setup: poller chạy 1 instance duy nhất (không reboot, không resume); POSTBOOT #178
  đã có từ trước khi poller mở (02:46:58Z) nên gate0=T5 ngay từ poll #1, không cần
  T4-check-only lần nào (pb_age chỉ tăng do check-only định kỳ mỗi 4 poll — xem F-230-T4-14).

### DECODE-MEASURING trong đợt — 3 cửa sổ (luật hợp nhất §7.2)

- **Cửa DECODE-230#1 (P3-230, poller-logged): 02:49:09Z → 02:57:28Z theo poll (~499 s).**
  Poller ghi rõ: `DECODE-WINDOW-MO 02:49:09Z (mo giua 02:48:24Z poll #2 flag=0 va
  02:49:09Z poll #3 flag=1)` + `DECODE-WINDOW-DONG 02:49:09Z..02:57:28Z (dong giua
  02:56:43Z poll #13 flag=1 va 02:57:28Z poll #14 flag=0; dai ~499s theo poll)`.
  Cờ DECODE CÓ trong 11 poll: #3–#13 (02:49:09–02:56:43Z). Poller giữ gate đóng đúng cả
  11 poll (decode-flag=1 chặn mở cửa) và bỏ check-only đúng cả 11 poll (xem F-230-T4-13).
  **Không có cửa DECODE nào trong lúc 3 attempt chạy** (decode-flag=0 ở cả 3 poll mở cửa
  #43/#45/#46; W1a/W1b/W1c đều sạch DECODE).
  Tóm tắt đầy đủ cho T2-230/P3-230 đối chiếu biên cửa trong `decode-windows-230.txt`
  (trích từ poll-t4.log lúc poller thoát 03:31:10Z).
- **Cửa DECODE-230#2 (P3-230, poller-logged): 03:13:18Z → 03:17:04Z theo poll (~226 s).**
  `DECODE-WINDOW-MO 03:13:18Z (mo giua 03:12:33Z poll #34 flag=0 va 03:13:18Z poll #35
  flag=1)` + `DECODE-WINDOW-DONG 03:13:18Z..03:17:04Z (dong giua 03:16:19Z poll #39 flag=1
  va 03:17:04Z poll #40 flag=0; dai ~226s theo poll)`.
  Cờ DECODE CÓ trong 5 poll: #35–#39 (03:13:18–03:16:19Z). Poller giữ gate đóng + bỏ
  check-only đúng cả 5 poll (xem F-230-T4-13). P1-230 §7 ghi khớp: gate 10a 03:13:54Z
  thấy DECODE HIỆN → hoãn viết LIMITS; clear 03:17:50Z mới viết (10b) — cùng cửa #2.
- **Cửa DECODE-230#3 (quan sát SAU khi poller thoát — KHÔNG poller-logged): mở 03:42:30.966Z
  (mtime marker), đã gỡ lúc T4 kiểm 03:46:45Z (còn hiện lúc 03:44:47Z).**
  T4 phát hiện khi kiểm marker trước khi sửa script scan-windows (03:42:32Z — xem
  F-230-T4-1: 2 lần ghi của T4 hạ cánh TRONG cửa này). Biên chính xác (mở/gỡ) KHÔNG có
  trong log T4 — P3/T2 tái dựng từ log của họ. Đây là cửa DECODE duy nhất T4 ghi file
  trong đó đợt này (F-230-T4-1 — tự báo VI PHẠM).
  T4 không quan sát thêm cửa DECODE nào sau 03:46:45Z (kiểm 03:49:11Z, 03:51:58Z,
  03:52:50Z, 03:54:23Z đều vắng).
- **F-230-T4-13 — POLLER GIỮ ĐÚNG LUẬT HỢP NHẤT TRONG CẢ 2 CỬA DECODE POLLER-LOGGED
  (nợ (b)-227 ĐÃ TRẢ từ đợt 227): 0 lần ghi file trong cửa DECODE #1 + #2.**
  Trong 16 poll có DECODE (#3–#13, #35–#39), poller ghi đúng 16 dòng "check-only BO QUA
  (DECODE-MEASURING dang bat — no F-227-T4-2)" vào BỘ NHỚ ĐỆM (không ghi file lúc đó)
  và KHÔNG chạy postboot-check, KHÔNG ghi file `postboot-t4-230-gate0wait-*.log` nào
  trong cửa. Bằng chứng: gate0wait log chỉ có 8 file (1, 17, 21, 25, 29, 33, 41, 45 —
  đều ngoài cửa); danh sách gate0wait ∩ 16 poll DECODE = ∅; toàn bộ 16 poll + 16 dòng
  BO QUA + 4 dòng DECODE-WINDOW xả ra poll-t4.log/chain-t4.log lúc poll #14 / #40
  (sau khi cờ gỡ).
  Hệ quả của việc bỏ check-only trong DECODE: PB_AGE tăng trong cửa (tới 14x45s ở poll #15);
  gate0 vẫn T5 suốt (nhờ cờ T5 #178 đã có từ trước) nên không rơi về khong-dat như đợt 229.
  Test poller chạy 02:47:26Z khi DECODE chưa bật (decode-flag=0) → exit 7, ĐẠT (gate0 T5,
  postboot_exit=0, tree YES).

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-230.py` (358.382 file mtime + 358.382 file birth-time: repo-1 + hidden_files;
mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`).
Cửa dùng theo marker (CUA YEN MO / W1-ACTIVE tao → W1-ACTIVE xoa): W1a 03:19:20–03:22:53Z,
W1b 03:24:01–03:27:34Z, W1c 03:27:57–03:30:47Z.
Khe inner-end → đóng ngoài (03:22:47–03:22:53Z; 03:27:28–03:27:34Z; 03:30:41–03:30:47Z) nằm
trong cửa W1 nên đã quét chung: 0 file mtime cả 3 khe (xem bảng dưới).
Quét lần 2 (`scan-windows-230-outer.py`, cùng cửa) cho kết quả IDENTICAL về nội dung cửa (chỉ
tổng file quét lệch 1: 358.382 → 358.383 — 1 file mới xuất hiện giữa 2 lần quét, ngoài cửa).

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round230-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 03:19:20–03:22:53Z | **4 file** (aggregate-229 + P1 LIMITS + P1 .done + GAP — xem F-230-T4-8/F-230-T4-9) | **3 file (round229-parent-verify ×3)** | 14 file (4 file trên + 10 T4 tự att1) |
| W1b 03:24:01–03:27:34Z | **0 file** | **1 file (build-loop-log.md)** | 6 file (T4 tự att2) |
| W1c 03:27:57–03:30:47Z | **0 file** | **1 file (PARENT-NOTE.md)** | 10 file (T4 tự att3) |

- T9-method cross-check: T9-230 CHƯA ĐÓNG lúc T4 đóng nên chưa có cross-check độc lập — T9
  đối chiếu khi đóng (F-230-T4-15).
- Birth-time scan: W1a đúng 10 file của chính T4 được TẠO trong cửa (ps-before/dpkg/apt/
  marker/vite-log/load-mid/run-webkit/JSON/stop-sampler/ps-after att1) + 4 file của
  parent/P1 (xem F-230-T4-8/F-230-T4-9); W1b 6 file của chính T4 att2 (vite-log/load-mid/
  run-webkit/JSON/stop-sampler/ps-after — ps-before/dpkg/apt/marker att2 sinh TRƯỚC khi
  W1b mở, trong lúc check-files/gate, nên không nằm trong cửa); W1c 10 file của chính
  T4 att3.
- **Điểm mù quét mtime (F-214-T4-4):** `vite-lock-v2.log` append trong CẢ 3 cửa
  (RELEASED 03:22:53Z W1a, hold 213 s + RELEASED 03:27:34Z W1b, hold 213 s + RELEASED
  03:30:47Z W1c, hold 170 s) nhưng quét mtime chỉ thấy lần append cuối — đối chiếu nội dung
  log (F-230-T4-12).
  TICKET+ACQUIRED W1a NGAY KHI cửa mở (03:19:20Z — ngoài cửa đo); W1b TICKET 03:24:01Z;
  W1c TICKET 03:27:57Z.
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 230: 4 ỨNG VIÊN vi phạm từ
  phía luồng khác / parent / điều phối** (F-230-T4-8 P1 LIMITS + .done trong W1a +
  F-230-T4-9 parent viết §14.2-229 + đính chính §158 trong W1a + F-230-T4-10
  build-loop-log.md sửa trong W1b + F-230-T4-11 PARENT-NOTE.md sửa trong W1c) **+ 1 VI
  PHẠM TỰ BÁO từ phía chính T4** (F-230-T4-1: ghi 2 script scan-windows trong cửa DECODE #3
  — DECODE, không phải W1); **0 vi phạm W1 từ phía chính T4** (xem F-230-T4-12 — ghi của
  chính T4 / bookkeeping khóa đo, có bằng chứng thứ tự + nano-giây).
  Log daemon (b2-spikes/ram-sampler) miễn theo (p2).
  P1/P3/P4/T8/T9/T56 W1 chờ tự báo (P1 đã báo 0 vi phạm ở P1-230 §7 — xem F-230-T4-8;
  P3/P4 đã báo 0 vi phạm — xem §8 (d); T8/T9 chưa đóng; T2/P2/T5/T7/T56/T01-230 không có
  file nào trong 3 cửa W1 theo quét T4).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-229 BẢN PARENT 48.093 B / md5 `753aaa89` (§14.2-229, parent viết
  ~03:20:39Z — TRONG cửa W1a của T4, xem F-230-T4-9) + GAP sau đính chính §158 của parent:
  1.582.651 B / md5 `94fcb746` / 2.945 dòng. Khi T4 mở lượt (~02:43Z), aggregate-229 vẫn là
  bản T10 26.025 B / `c2adba96` (§14.2 TRỐNG) và GAP 1.567.657 B / `21e7198c` / 2.934 dòng
  (khớp brief điều phối); T4 đo bằng §12/§13 của T10-229 làm bàn giao, rồi đối chiếu quyết
  parent khi viết LIMITS này (xem F-230-T4-15).
  Các quyết liên quan T4 từ §14.2-229 bản parent: (a) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL
  PASS KHÔNG, CLEAN CLOSE #21 (tổng điền sẵn GIỮ 32; clean 20 → 21); (b) OUTAGE: KHÔNG CÓ
  OUTAGE MỚI; **ngưỡng NÂNG 1.600 s → 1.900 s TỪ ĐỢT 230**; slot-lành 0 → 0 (GIỮ 0);
  (d) CA #60 KHÔNG TÍNH; run 261 TIMEOUT cf 135 s → **CA #61 TÍNH (đề xuất — verdict chính
  thức T7-230)**; họ CA 50 → 51 = 27S/16T/8F; chuỗi SUCCEEDED 4 → 0; (i) W1: chỉ
  F-229-T4-10 VI PHẠM (điều phối); F-229-T4-8/T4-9/T2-2/T4-11/12 KHÔNG vi phạm (§7.1(2)
  độ trễ — parent đính chính cả tự phán VI PHẠM của T2 ở F-229-T2-2); chuỗi W1 0-vi phạm
  GIỮ 0; (j) DECODE: chỉ F-229-T2-1 VI PHẠM → **chuỗi 9 → 10**; F-229-T4-17 KHÔNG vi phạm
  (§7.1(2)); thủ tục "stat mtime + kiểm lại marker ngay sau khi hạ cánh" ĐƯỢC ÁP DỤNG làm
  thực hành đứng từ 230; (k) 5 script T4-227 CHƯA TỪNG GHI — copy lại + md5 trong cửa
  marker sạch, số đếm KHÔNG viết lại; sổ đề xuất 160/163 CHƯA THĂNG CẤP; gộp đúng 161/164;
  (m) yên #96 0/1 KHÔNG ĐẠT; chuỗi 0 lượt hợp lệ 0 → 1; P3' GIỮ 62; median GIỮ n=57;
  (p) parent-229 = 271 (lần thứ 271 liên tiếp); (q) đợt 229 là ĐỢT SẠCH THỨ 21; (r) GAP
  §158: parent viết trực tiếp (xem F-230-T4-9 — mâu thuẫn về tác giả thân §158);
  (s) đợt 230 = đợt thứ 40 theo hướng mới; nợ chuyển 230 đầy đủ.
  Luật hợp nhất W1/DECODE T2-226 §7 (hiệu lực từ đợt 227) + quyết (j) đợt 143 (check-only
  dự phòng) + quyết (p) đợt 179 (analyzer ngoài cửa attempt) + quyết đợt 158 (check-files
  bắt buộc) + thủ tục (j)-229 (stat mtime + kiểm lại marker sau khi hạ cánh, từ 230) —
  tất cả vẫn đứng.
- **F-230-T4-1 — T4 TỰ BÁO VI PHẠM DECODE (ghi 2 file trong cửa DECODE #3 — xem §7).**
  Lần kiểm marker ở exec RIÊNG trước đó (03:42:06Z) SẠCH; DECODE #3 mở 03:42:30.966Z
  (mtime marker); lần kiểm NGAY TRƯỚC khi ghi — trong CÙNG exec với lệnh ghi —
  (03:42:32Z) ĐÃ THẤY marker hiện ("MARKER-CO: .../DECODE-MEASURING") nhưng vòng kiểm
  của T4 chỉ `echo` cảnh báo mà KHÔNG dừng lệnh (thiếu `exit 1` — khác các lệnh
  restore/stage của chính T4 đợt này, vốn có abort); 2 lần ghi hạ cánh 03:42:32.898Z
  (`scan-windows-230.py`) và 03:42:32.899Z (`scan-windows-230-outer.py`) — ~1,9 s sau khi
  cửa mở, ~26 s sau lần kiểm sạch trước đó. Nội dung ghi: chỉ sửa WINS (cửa W1 đợt 230)
  trong 2 script làm việc của chính T4 trong `round230-t4/` (không phải deliverable
  repo-1; không chạm file đo nào của P3). Đây KHÔNG phải mẫu F-229-T4-17 (kiểm sạch rồi
  cửa mở sau — parent (j)-229 phán KHÔNG vi phạm theo §7.1(2)): ở đây lần kiểm ngay
  trước ghi ĐÃ THẤY marker mà vẫn ghi — đúng mẫu F-229-T2-1 mà parent (j)-229 phán
  VI PHẠM theo §7.4 ("kiểm thấy marker hiện mà vẫn ghi = VI PHẠM"). T4 tự phán VI PHẠM
  theo §7.4; parent/T10 xác nhận. **Hệ quả: chuỗi DECODE riêng 10 → 11** (baseline 10
  theo (j)-229). Bài học: vòng kiểm marker PHẢI abort (exit 1) khi thấy marker — không
  bao giờ dùng vòng chỉ-echo trước lệnh ghi; từ đây T4 kiểm marker TRONG CÙNG tiến trình
  ghi, ngay trước khi ghi (như đã làm cho sổ gộp 02:59:07Z và sổ đề xuất 03:51:47Z).
- **F-230-T4-2 — att1 B2 VI PHẠM + median 51,0 ≤ 60 (KHÔNG hợp lệ — fail-closed vì LOP B).**
  att1: 20/20 exit 0, median 51,0 (n=600) — đạt ngưỡng median nhưng LOP B VI PHẠM B2:
  load1 max 4,06, 41 spike ≥3,0 (29 trong cửa đo, 4 mẫu vượt 4). Ramp tải 03:19:51–
  03:21:28Z (~97 s). **Nguồn tải XÁC ĐỊNH ĐƯỢC — cùng mẫu F-229-T4-2:** chính
  WebKitWebProcess của T4 (pid 195583, 74,6–79,5% CPU) + MiniBrowser (31,1–32,9%) —
  đối chiếu độc lập từ `b2-spikes.log` của T9 (cùng ramp; top process tại đỉnh khớp).
  Không có process nặng của luồng khác. Kết luận: B2 vi phạm đợt này (lần thứ hai liên
  tiếp) là tải TỰ GÂY bởi renderer của chính phép đo — median att1 (51,0) vẫn ≤ 60 nên
  tải tự gây lần này chưa đẩy median vượt ngưỡng (khác att2 đợt 229: median 68,0).
- **F-230-T4-3 — att2 B2 VI PHẠM + median 50,0 ≤ 60 (KHÔNG hợp lệ — fail-closed vì LOP B).**
  att2: 20/20 exit 0, median 50,0 (n=599) — đạt ngưỡng median nhưng LOP B VI PHẠM B2:
  load1 max 4,60, 19 spike ≥3,0 (TẤT CẢ 19 trong cửa đo, 8 mẫu vượt 4). Ramp tải
  03:24:31–03:25:28Z. **Nguồn tải XÁC ĐỊNH ĐƯỢC:** chính WebKitWebProcess của T4
  (pid 198788, 76,7% CPU) + MiniBrowser (32,6%) — đối chiếu độc lập từ `b2-spikes.log`
  của T9. Không có process nặng của luồng khác. Per-pass load1 mean tăng dần 1,01 → 3,29
  suốt lượt — tải tự gây leo thang theo pass (cùng mẫu att1: 2,24 → 4,01).
  Ghi nhận cho P3/P4: renderer tự đốt CPU leo thang theo pass ở cả 2 attempt hoàn thành
  đợt này (và att2 đợt 229) — nếu tái diễn, cần xem có phải đoạn blendTick nặng dần
  theo pass hay không.
- **F-230-T4-4 — P3' GIỮ 62; sổ đề xuất GỘP ĐÚNG 168/171 distinct, occ 238/252 — CHƯA THĂNG
  CẤP; `valid_rounds_p3=52` ĐÍNH CHÍNH (bộ đếm chạy script, KHÔNG phải lượt hợp lệ).**
  Sổ GỘP 228+229 được xây đúng bằng script (không cộng tay): cơ sở `distinct-seq-ledger.json`
  as_of 227 (158/161 distinct, occ 224/238, valid_rounds_p3 49) + per_round 228 (seq 400
  mới) + per_round 229 (seq 95 + 320 mới) = **161/164 distinct, occ 230/244,
  valid_rounds_p3 51** (file `distinct-seq-ledger-merged-228-229.json`, md5 `12eef54d`,
  ghi 02:59:07Z trong cửa marker sạch — kiểm marker TRONG CÙNG tiến trình ngay trước
  khi ghi). Sổ đề xuất đợt 230 xây trên sổ gộp đó + 8 seq 3 attempt (7 mới: 470, 192, 290,
  171, 198, 223, 340; 397 đã có) = **168/171 distinct, occ 238/252, valid_rounds_p3 52**
  (file `distinct-seq-ledger-230-proposed.json`, md5 `fc510eee`).
  **Sổ CHƯA THĂNG CẤP — T10/parent phán.** Các biến thể nếu parent chỉ chấp nhận một phần:
  chỉ chấp nhận 228-proposed: sổ gộp 159/162, occ 227/241 → đề xuất 230 là 166/169 distinct,
  occ 235/249; chỉ chấp nhận 229-proposed: sổ gộp 160/163, occ 227/241 → đề xuất 230 là
  167/170 distinct, occ 235/249; không chấp nhận sổ nào: sổ gộp 158/161, occ 224/238 →
  đề xuất 230 là 165/168 distinct, occ 232/246. (Các biến thể đều cộng 7 seq mới + 8 occ
  của đợt 230; biến thể loại 4 seq att3-partial: trừ thêm 4 distinct + 4 occ.)
  LƯU Ý: sổ đề xuất ghi `valid_rounds_p3` 52 — đây là số lượt-chạy-đóng-góp của script
  distinct-seq (49 + 1 (228) + 1 (229) + 1 (230)), KHÔNG phải số lượt hợp lệ; số lượt
  hợp lệ đứng là **62**. Không trích 52 làm số lượt hợp lệ (cùng cảnh báo
  F-227-T4-6/F-226-T4-7/F-228-T4-3/F-229-T4-4).
- **F-230-T4-5 — att3 PAGE-WEDGED (exit 2, partial 16/20) — lần đầu page wedged trong các
  đợt gần đây (đợt 228/229: 0 lần).**
  Sau pass 16, cả 3 fetch (tickCost, blendTick, c2DrawLog) timeout 30 s (03:29:45–
  03:30:40Z); trang wedged, vòng pass tự thoát sau khi ghi partial JSON (16/20 pass,
  tickCost timeout n=445, blendTick timeout n=360, c2DrawLog timeout n=863). Tải lúc
  wedged: load1 ~1,5–2,1 (thấp — KHÔNG phải spike tải: load1 max cả lượt chỉ 3,50, 0 mẫu
  vượt 4); RAM dư dả (min 1.188 MB). Nguyên nhân wedged CHƯA XÁC ĐỊNH (không phải tải,
  không phải RAM — có thể renderer treo ở pass 17; log `run-webkit-t4-attempt3-*.log`
  giữ đầy đủ HB129 timeout để P3/T8 đối chiếu nếu cần). 4 seq (c2) att3 lấy từ dữ liệu
  partial — xem caveat §3 (T10/parent có thể loại).
- **F-230-T4-6 — lag5 2 event ở att2 (max +14f) — chuỗi 0 event GIỮ 0; labellag (b)
  0 occ GIỮ 0.**
  att1 lag5: 0 event. att2 lag5: **2 event** (event 1: 2 occ, M=[19], max +5f; event 2:
  8 occ, M=[31], max +14f — lớn thứ hai từng ghi sau +17f đợt 225; lần đầu 2 event trong
  một attempt). att3 lag5: 0 event.
  Chuỗi 0 event: đợt 229 = 0 (đứt) → đợt 230 có 2 event → **GIỮ 0**. Khối chính
  `skippedLatest=1` của cả 3 attempt đều 0 occ ≥5f — chuỗi labellag (b) 0 occ KHÔNG đứt
  (đề xuất). Lưu ý: 10 occ ≥5f của att2 chỉ xuất hiện ở khối đối chứng `skippedLatest=0`
  (max +14f, n=522) — cùng 2 event lag5 trên; khối chính vẫn 0 occ. T4 ghi để T10/parent
  theo dõi.
- **F-230-T4-7 — probe lặng: att1 118 s, att2 117 s, att3 không có JSON 20/20** (xem §2;
  att1 lệch 118 s là lần thứ 3 mẫu 117 s lệch — 227 att2 118 s, 229 att2 116 s, 230 att1
  118 s).
- **F-230-T4-8 — P1 LIMITS + .done trong W1a (ứng viên vi phạm W1 — parent/T10 phán;
  P1 tự báo 0 vi phạm ở P1-230 §7).**
  `docs/PHASE9_ROUND230_P1_LIMITS.md` (27.437 B): birth 03:19:09.147Z — TRƯỚC khi W1a mở
  (03:19:20Z) 11 s; mtime 03:19:47.691Z — NẰM TRONG W1a, 27 s sau khi cửa mở.
  `docs/PHASE9_ROUND230_P1_LIMITS.md.done` (0 B): birth = mtime 03:19:55.761Z — NẰM TRONG
  W1a, 35 s sau khi cửa mở.
  P1 khai trong P1-230 §7: kiểm 4 đường marker ngay trước MỌI lần ghi; gate 10a 03:13:54Z
  thấy DECODE HIỆN → HOÃN viết LIMITS; clear 03:17:50Z mới viết (10b); kết luận "W1: 0 vi
  phạm". T4 ghi CẢ HAI (birth/mtime đĩa + lời khai P1), parent/T10 đối chiếu bằng chứng
  gate của P1 rồi phán — T4 KHÔNG tự kết luận. Lưu ý đối chiếu: (1) P1 viết LIMITS từ
  ~03:17:50Z (sau khi DECODE #2 gỡ 03:17:04Z) — lệnh ghi phát TRƯỚC khi W1a mở 03:19:20Z
  (mẫu §7.1(2) như F-229-T2-2 mà parent (i)-229 vừa phán KHÔNG vi phạm); (2) NHƯNG file
  `.done` sinh 03:19:55Z — 35 s SAU khi cửa mở: nếu lệnh touch `.done` phát sau khi lệnh
  ghi LIMITS trả về (~03:19:47Z, mtime LIMITS) thì lệnh đó phát TRONG cửa W1a (không có
  gate kiểm nào của P1 được ghi giữa hai lần ghi) — khác mẫu §7.1(2); (3) P1-230 §7 cũng
  tự nhận chuỗi W1 "0 vi phạm 1 → 2" — MÂU THUẪN với (i)-229 của parent ("chuỗi W1
  0-vi phạm GIỮ 0") — P1 viết §7 TRƯỚC khi parent viết §14.2-229 (~03:20:39Z) nên dùng
  số chuỗi cũ; T10 đối chiếu lại.
  Đây KHÔNG phải log daemon miễn trừ (p2) và KHÔNG phải ghi của chính T4 — là file
  deliverable của luồng khác trong cửa W1. Chuỗi W1 đã ở 0 sau (i)-229 nên ứng viên này
  KHÔNG làm đứt thêm chuỗi nào — chỉ ghi nhận vào hồ sơ đợt.
- **F-230-T4-9 — Parent viết §14.2-229 + đính chính §158 TRONG W1a (ứng viên vi phạm W1 —
  parent/T10 phán; parent là người phán nên đây là trường hợp đặc biệt).**
  `docs/PHASE9_ROUND229_LIMITS.md` (26.025 B → 48.093 B): mtime 03:20:39.591Z — NẰM TRONG
  W1a (03:19:20–03:22:53Z), 79 s sau khi cửa mở. Nội dung append: §14.2-229 bản parent
  (19 bullet (a)–(s)).
  `PHASE9_GAP_ANALYSIS.md` (1.567.657 B → 1.582.651 B qua 2 bước): mtime cuối
  03:22:30.930Z — NẰM TRONG W1a, 23 s trước khi cửa đóng. Nội dung append: đính chính §158
  của parent (+3.912 B; file nháp `section158-correction-229.md` 3.911 B sinh 03:22:17.884Z
  trong W1a; script `append158correction.py` sinh 03:22:27.542Z trong W1a; script
  `write142-229.py` sinh 03:19:50.669Z + sửa 03:20:33.661Z trong W1a).
  T4 ghi sự kiện + bằng chứng (mtime nano-giây, cửa W1a theo marker, nội dung append),
  parent/T10 phán có phải vi phạm W1 hay không. T4 KHÔNG tự kết luận — và ghi rõ: parent
  là người viết các lần ghi này, nên việc phán thuộc về T10/parent (tiền lệ: chưa từng có
  lần ghi của parent trong cửa W1 trước đây).
  MÂU THUẪN TÁC GIẢ §158 (ghi nhận để T10 đối chiếu, KHÔNG phán): (r)-229 nói parent viết
  §158 trực tiếp vì "T01-230 chưa chạy"; NHƯNG thân §158 (GAP dòng 2936) tự ghi "T01-230
  viết tạm theo §14.1 của T10-229" + "T01-230 kiểm lúc ~02:45Z", và đính chính §158 (GAP
  dòng 2945) ghi "§158 do T01-230 viết tạm...; parent CHẤP NHẬN §158 làm tóm tắt... và
  đính chính như sau". Bằng chứng đĩa: T01-230 ĐÃ chạy (thư mục `round230-t01/` tồn tại;
  GAP 1.578.739 B / `529fe9e2` lúc P1 kiểm 03:12:23Z — chỉ có §158 của T01-230, chưa có
  đính chính parent). Đọc đúng theo đĩa: **T01-230 viết thân §158; parent viết ĐÍNH CHÍNH
  §158** (dòng 2945) — (r)-229 nói "parent viết §158" là chưa chính xác nếu hiểu là thân
  §158; nếu hiểu là "parent viết (đính chính) §158" thì đúng. T10 đối chiếu.
- **F-230-T4-10 — build-loop-log.md được SỬA TRONG W1b (ứng viên vi phạm W1 —
  parent/T10 phán; cùng mẫu F-229-T4-10 đã phán VI PHẠM).**
  `hidden_files/build-loop-log.md` (4.113.182 B): mtime 03:24:08.084Z — NẰM TRONG W1b
  (03:24:01–03:27:34Z), 7 s sau khi cửa mở. Nội dung append: mục của điều phối trong đợt
  230 (T4 chưa đọc nội dung chi tiết lúc đóng — điều phối tự báo nếu có).
  Đây KHÔNG phải log daemon miễn trừ (p2) — là file log điều phối do tiến trình điều phối
  append giữa cửa yên của T4. T4 ghi sự kiện + bằng chứng (mtime nano-giây, cửa W1b theo
  marker), parent/T10 phán có phải vi phạm W1 hay không. Tiền lệ trực tiếp: F-229-T4-10
  (cùng file, cùng hành vi, đợt 229) đã được parent (i)-229 phán VI PHẠM.
- **F-230-T4-11 — PARENT-NOTE.md được SỬA TRONG W1c (ứng viên vi phạm W1 —
  parent/T10 phán).**
  `hidden_files/round229-parent-verify/PARENT-NOTE.md` (7.497 B): mtime 03:28:48.755Z —
  NẰM TRONG W1c (03:27:57–03:30:47Z), 51 s sau khi cửa mở. (File sinh 03:23:54.397Z —
  trước W1c; lần sửa này nằm trong W1c.) Nội dung: ghi chú của tiến trình parent-verify
  trong lúc đóng đợt 229. T4 ghi sự kiện + bằng chứng (mtime nano-giây, cửa W1c theo
  marker), parent/T10 phán có phải vi phạm W1 hay không.
- **F-230-T4-12 — khóa vite của CHÍNH T4 RELEASED trong CẢ 3 cửa** (bằng chứng nội dung,
  quét mtime chỉ bắt được lần append cuối):
  W1a RELEASED 03:22:53Z (giữ 213 s), W1b RELEASED 03:27:34Z (giữ 213 s), W1c RELEASED
  03:30:47Z (giữ 170 s);
  TICKET+ACQUIRED W1a NGAY KHI cửa mở (03:19:20Z — ngoài cửa đo); W1b TICKET 03:24:01Z;
  W1c TICKET 03:27:57Z.
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6/
  F-227-T4-12/F-228-T4-10/F-229-T4-12. T4 đề xuất KHÔNG tính.
  Không có dương tính giả 1 s đợt này (khác F-229-T4-11): mọi file analyzer att1/att2/att3
  đều sinh SAU khi marker của attempt mình được tạo (birth trong cửa = file của chính
  attempt đang chạy — đo lường, không phải ghi ngoài); gate0wait-45 sinh trước khi W1b mở
  (không nằm trong cửa quét) — không liệt kê nhầm.
- **F-230-T4-13 — POLLER GIỮ ĐÚNG LUẬT HỢP NHẤT TRONG CẢ 2 CỬA DECODE POLLER-LOGGED
  (xem §7): 0 lần ghi file trong cửa DECODE #1 + #2.**
  16 poll có DECODE (#3–#13, #35–#39) đều "check-only BO QUA" vào bộ nhớ đệm; gate0wait
  chỉ 1/17/21/25/29/33/41/45, đều ngoài cửa; 0 file ghi trong cửa. Gate0 vẫn T5 suốt nhờ
  cờ T5 #178 đã có từ trước (khác đợt 229: gate0 rơi về khong-dat 9 poll vì cờ T5 chưa có).
- **F-230-T4-14 — POSTBOOT #178: parent (h)-229 ghi "CHƯA CÓ (nợ T56-230)" — TRÊN ĐĨA
  ĐÃ CÓ từ 02:46:58Z.**
  `round230-t56/POSTBOOT_PASS` 315 B / md5 `97df827d`, boot 82de4239 (btime 01:54:33Z),
  replay-day-du, poll=0, exit 0 (watcher-230, T56-230 — file `POSTBOOT_PASS-e67a2f23`
  lưu cờ cũ bên cạnh). Poller T4 dùng làm gate0=T5 từ poll #1 (02:47:39Z). T7-230 §0.2
  cũng xác nhận "ĐÃ CÓ trong lúc T7 làm việc". Đề nghị T10/parent đính chính (h)-229:
  nợ POSTBOOT #178 ĐÃ ĐƯỢC TRẢ lúc 02:46:58Z (trước khi parent viết §14.2-229 ~03:20:39Z)
  — parent có thể đã dùng brief điều phối lúc ~02:38Z (khi file chưa có) mà không kiểm
  lại đĩa lúc đóng. T4 KHÔNG tự sửa quyết parent — chỉ ghi bằng chứng đĩa.
- **F-230-T4-15 — T8/T9-230 CHƯA ĐÓNG lúc T4 đóng cờ (~03:59Z); B2 #41 + live-check
  #49 + chuỗi birefnet xem LIMITS T9-230. P3 đóng 03:58:56Z, P4 đóng 03:55:28Z (trong lúc
  T4 viết LIMITS — xem §8 (d)).**
  P1/P2/T01/T2/T5/T7/T56-230 đã đóng. T9-method cross-check cho quét mtime (§7) chưa có
  — T9 đối chiếu khi đóng.
  **Nguồn ổn định:** aggregate-229 bản T10 26.025 B / `c2adba96` (kiểm lúc mở lượt ~02:43Z
  — §14.2 TRỐNG) → bản parent 48.093 B / `753aaa89` (parent viết §14.2-229 ~03:20:39Z,
  TRONG W1a — xem F-230-T4-9); GAP 1.567.657 B / `21e7198c` / 2.934 dòng (lúc mở lượt)
  → T01-230 append §158 (~02:45Z) → 1.578.739 B / `529fe9e2` (P1 kiểm 03:12:23Z) →
  parent append đính chính §158 03:22:30Z → 1.582.651 B / `94fcb746` / 2.945 dòng
  (TRONG W1a — xem F-230-T4-9). Các append đều hợp pháp theo nội dung (T01-230 viết tạm
  có ghi rõ nguồn; parent viết quyết + đính chính) — T4 tiếp tục đo, không dừng.
  **Boot #178:** số hiệu do parent xác nhận ở (h)-229 (parent xác minh trực tiếp btime +
  boot_id + uptime -s lúc đọc); T4 dùng #178 trong LIMITS này (không còn "đề xuất").
- **F-230-T4-16 — 5 script T4-227 ĐÃ KHÔI PHỤC (xem §6 — nợ (i)-229 ĐÃ TRẢ).**
  Copy 02:47:20Z trong cửa marker sạch; md5 khớp byte-chính-xác trên đường repo-1;
  mtime bản repo-1 đã ghi ở §6; số đếm KHÔNG viết lại (không đưa vào paths đợt 230).
- **F-230-T4-17 — stats-230.py có dòng in cứng cũ (không ảnh hưởng số liệu).**
  Dòng "cong don P3' (MOI, 61 luot hop le): P1 259/264 ... P3' 224/238 occ = 158/161
  distinct-seq" là hằng in từ thời đợt 227 (ghi chú trong script: "GIU — dot 227 CO 1
  luot hop le") — KHÔNG phải số đợt 230. Số đứng trong LIMITS này: P3' GIỮ 62 (§3);
  sổ đề xuất 168/171 distinct, occ 238/252 (§3); chuỗi median GIỮ n=57 (§4). Các đợt sau
  nên sửa dòng in này (hoặc bỏ) để khỏi nhầm.
- **F-230-T4-18 — Quyết parent §14.2-229 (bản parent 48.093 B / `753aaa89`) áp dụng cho
  đợt 230 — T4 dùng làm chuẩn (thay cho §12/§13 T10-229 đã dùng lúc mở lượt):**
  (a) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG, CLEAN CLOSE #21; (b) ngưỡng OUTAGE
  1.600 s → 1.900 s TỪ ĐỢT 230 (lựa chọn (i)); slot-lành GIỮ 0; (d) CA #60 KHÔNG TÍNH,
  CA #61 TÍNH (đề xuất — T7-230 đã verdict chính thức TÍNH, cf 135 s); họ CA 50 → 51;
  (i) W1: chỉ F-229-T4-10 VI PHẠM, chuỗi GIỮ 0; (j) DECODE: chỉ F-229-T2-1 VI PHẠM,
  chuỗi 9 → 10; thủ tục stat-mtime + kiểm-lại-marker sau hạ cánh có hiệu lực từ 230;
  (k) E18 ĐẠT; F-220-P2-2 MỞ LẠI + khôi phục loại trừ F-217-P2-1 từ 230; (m) yên #96 0/1;
  (p) parent-229 = 271; (q) đợt 229 ĐỢT SẠCH THỨ 21, tổng điền sẵn GIỮ 32.

### Hệ quả cho T10 / parent

- (a) **Yên #97 0/1 — KHÔNG CÓ lượt hợp lệ (att1/att2 median ≤ 60 nhưng LOP B vi phạm;
  att3 exit 2 partial). Chuỗi 0 lượt hợp lệ 1 → 2. Ngân sách dùng 3/3.
  FULL PASS đợt 230 KHÔNG ĐẠT (chân yên).**
- (b) **P3' GIỮ 62 lượt; sổ distinct-seq ĐỀ XUẤT GỘP ĐÚNG 168/171 distinct, occ 238/252**
  (từ sổ gộp 228+229 là 161/164 + 7 seq mới đợt 230; 4 seq att3-partial có caveat — nếu
  loại thì 164/167 distinct, occ 234/248; CHƯA thăng cấp — chờ T10/parent phán);
  **chuỗi median GIỮ n=57 (mean 47,9737).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 **2 event ở att2 (max +14f)** — chuỗi
  0 event GIỮ 0 (đã 0 sau đợt 229).
- (d) T9-230 cần xác nhận B2 #41 + live-check #49 + chuỗi birefnet; T8-230 chưa đóng
  lúc T4 đóng cờ. P3-230 đóng 03:58:56Z, P4-230 đóng 03:55:28Z (trong lúc T4 viết
  LIMITS): P3 tự báo 0 vi phạm W1/DECODE (F-230-P3-12 — chờ đúng luật cả 3 cửa W1; pass b
  trip 03:27:10Z trong W1b nhưng chỉ ghi nhận, launch 03:31:52Z sau khi W1c đóng); P4 tự
  báo DECODE 0 vi phạm, W1 0 vi phạm, 0 file trong cả 3 cửa W1 (1 ABORT đúng luật + 8 BLOCK
  trong lúc chờ DECODE #1 gỡ). N11b (P3): +2 điểm, n 29→31, median 2,592→2,588 s (ĐỔI —
  chuỗi đổi = 3), ĐẠT 28/31. Sampler v2 KHÔNG CHẠY đợt này (early-rate 0,0% = 0/16 — chuỗi
  CHẠY (1 lần, 229) DỪNG). Boot #178 (btime 1796349273 = 01:54:33Z — parent đã xác nhận số
  hiệu ở (h)-229): POSTBOOT #178 ĐÃ CÓ từ 02:46:58Z (315 B / `97df827d`) — đề nghị đính
  chính (h)-229 (xem F-230-T4-14); (m) FINAL #175/#176/#177 + ENOSPC #176/#177 thuộc
  T2-230; CA #61 TÍNH (T7-230 đã verdict chính thức); ngưỡng OUTAGE 1.900 s có hiệu lực
  từ 230 (theo (b)-229).
- (e) Hệ quả F-146-T4-1 + F-214-T4-3(i) ÁP DỤNG đợt này: att1/att2 exit 0 + median ≤ 60
  nhưng LOP B vi phạm → KHÔNG tính lượt nào (fail-closed); att3 exit 2 partial → KHÔNG
  tính lượt (fail-closed) — không cập nhật chuỗi median/P3' (xem F-230-T4-2/F-230-T4-3/
  F-230-T4-5).
- (f) **W1: 4 ỨNG VIÊN vi phạm từ luồng khác / parent / điều phối — F-230-T4-8 (P1 LIMITS
  mtime 03:19:47.691Z + .done birth 03:19:55.761Z trong W1a; P1 tự báo 0 vi phạm) +
  F-230-T4-9 (parent viết §14.2-229 mtime 03:20:39.591Z + đính chính §158 mtime
  03:22:30.930Z trong W1a) + F-230-T4-10 (build-loop-log.md mtime 03:24:08.084Z trong W1b)
  + F-230-T4-11 (PARENT-NOTE.md mtime 03:28:48.755Z trong W1c) — parent/T10 phán;
  0 vi phạm W1 từ phía chính T4 (F-230-T4-12 vite-lock của chính T4 — miễn);**
  P1/P3/P4/T8/T9/T56 W1 chờ tự báo (P1 đã báo 0 vi phạm; T2/P2/T5/T7/T56/T01-230 không có
  file nào trong 3 cửa W1 theo quét T4).
- (g) §14.2-229 trên đĩa là bản parent (48.093 B / `753aaa89`) — T10-230 dùng bản này làm
  nguồn quyết (T4 mở lượt bằng bản T10 26.025 B / `c2adba96` + §12/§13 T10-229, rồi đối
  chiếu quyết parent khi viết LIMITS — xem F-230-T4-15). GAP §158: T01-230 viết tạm
  (~02:45Z) + parent đính chính (03:22:30Z) — mâu thuẫn tác giả ở (r)-229 xem F-230-T4-9.
- (h) Chuỗi 0 lượt hợp lệ 1 → 2 — chân yên của FULL PASS đợt 230 KHÔNG ĐẠT.
- (i) **DECODE: 1 VI PHẠM TỰ BÁO từ phía chính T4 — F-230-T4-1** (ghi 2 script
  scan-windows trong cửa DECODE #3, hạ cánh 03:42:32.898Z/03:42:32.899Z — kiểm ngay trước
  ghi ĐÃ THẤY marker mà vòng kiểm không abort; đúng mẫu F-229-T2-1 theo §7.4).
  **Chuỗi DECODE riêng 10 → 11** (baseline 10 theo (j)-229). Các cửa DECODE #1/#2:
  poller giữ đúng luật, 0 ghi trong cửa (F-230-T4-13).
- (j) **(q) đợt 230 (tính từ aggregate-229 BẢN PARENT 48.093 B / `753aaa89`, theo §14.2
  (q)-229 bản parent + GAP §158 + đính chính parent): parent-229 = 271;
  T10-230 trước 269 → sau 270; điều phối-230 = 271; parent-230 trước 271 → sau 272.**
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round230-t4/` — xác minh bằng
  md5sum TRÊN ĐƯỜNG repo-1 sau khi copy, mtime bản repo-1 03:52:50.941–03:52:50.955Z):
  `poll-wait-t4-230.sh` md5 `835898b8cfb0194ca32e2206aa499302`,
  `run-attempt-230.sh` md5 `7fac2fee138fa3985d905499dadd4282`,
  `run-analyzers-230.sh` md5 `dc76e0a782e2ee03ace8281847c5f755`,
  `distinct-seq-230.py` md5 `6363b6282644e08f890ccd33b09f7db2`,
  `spike-report-230.py` md5 `f7475469acaaa9e96887bc7013ea66d4`,
  `check-files-230.sh` md5 `090bca02ecf8400dfc5b042a1991c7ed`.
  KHÔNG stage lại 5 script T4-227 đã khôi phục (đã tính trong đợt 227 — xem §6/F-230-T4-16).
  KHÔNG stage: `stats-230.py`, `build-median-chain-230.py`, `median-chain-230.json`,
  `check-classb-t4.sh`, `t4-attempt-inner.sh`, `scan-windows-230.py`,
  `scan-windows-230-outer.py` — file làm việc trong `hidden_files/round230-t4/`
  (`median-chain-230.json` là danh sách đầy đủ 57 median đã xác minh;
  sổ đề xuất att1/att2/att3 vẫn là đề xuất, chưa thăng cấp). Không stage lại probe/b.json
  (byte-identical với đợt 221/222/224/225/226/227/228/229,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb chỉ đổi token 229→230.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round230-t4.txt`.

## Phụ lục A — số liệu poll (stats-230.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 02:47:26Z, boot 82de4239; RAM 1.599 MB;
  load1 3,48, load5 1,99; blockers=1 (vite preview :5193 của luồng khác); gate0 T5;
  dpkg 1519→1519; decode-flag=0. (rc=7 theo thiết kế.)
- **Instance 2:** 46 poll, 02:47:39Z–03:27:56Z, boot 82de4239; RAM min 445 MB, max 2.023 MB
  (≥1024: 26/46; 500–1023: 19/46; <500: 1/46 — poll #12 02:55:57Z, 445 MB, trong cửa
  DECODE #1); load1<2: 19/46; load5<2: 7/46; blockers>0: 8; apt>0: 0; gate0 T5=46/46;
  lock không=46; dpkg 1519→1519.
- **Tổng poll thật: 47.** Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 3/47 —
  #43 03:19:20Z (RAM 1.401, L1 0,63, L5 1,86, blk 0, gate0 T5),
  #45 03:24:00Z (RAM 1.574, L1 1,15, L5 1,92, blk 0, gate0 T5),
  #46 03:27:56Z (RAM 1.830, L1 0,90, L5 1,70, blk 0, gate0 T5).
  Boot 82de4239: RAM≥1024 lần cuối 03:27:56Z #46; RAM<1024 lần đầu 02:49:55Z #4 (858 MB).
- LƯU Ý (F-230-T4-17): dòng in "cong don P3' (MOI, 61 luot hop le): ... P3' 224/238 occ =
  158/161 distinct-seq" trong output stats-230.py là hằng cũ từ thời đợt 227 — KHÔNG phải
  số đợt 230. Số đứng: P3' GIỮ 62 (§3); sổ đề xuất 168/171 distinct, occ 238/252 (§3);
  chuỗi median GIỮ n=57, mean 47,9737 (§4).
