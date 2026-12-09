# PHASE9_ROUND220_T4_LIMITS.md — T4 đợt 220 (yên #88 trên boot #162)

T4 đợt 220 — luồng YÊN: đo yên #88 + gate W1. Editing Core — Audio Mixer, đợt thứ 30 theo hướng mới.
Đợt 220 mở trên boot #162 (run 233); yên #88 đo HOÀN TOÀN trên boot #162 (xem §8 / F-220-T4-1).
Hạn cờ ~14:00Z, hạn cứng 14:35:51Z 30/11/2026. T4 đóng cờ 12:31Z.

## §1. Verdict — KHÔNG ĐẠT: yên #88 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #88: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách 3/3 đã dùng hết. Poller thoát 12:22:01Z (exit 3 — attempt3 wedged, hết ngân sách).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 5: #84 → #85 → #86 → #87 → #88.** Lần hợp lệ gần nhất: #83 (đợt 215, attempt3, median 53,0 ms).
- Att1 median đúng 60,0 ms (ngưỡng ≤60) nhưng LOP B VI PHẠM (B2) nên không hợp lệ; att2 là attempt sạch tải duy nhất (LOP B ĐẠT 5/5) nhưng median vẫn 68,0 ms > 60 — mẫu median-cao-không-tải-ngoài (F-218-T4-11) TIẾP TỤC (xem F-220-T4-5 — điều tra riêng theo (m)-219); att3 WEDGED ở pass 4 (exit 3, partial 3/20) — KHÔNG TÍNH lượt theo luật fail-closed (F-214-T4-3 (i) ÁP DỤNG — lần đầu có attempt wedged kể từ đợt 214).
- P3' GIỮ 60 lượt (§3). Chuỗi median GIỮ n=55, mean 47,8818 (§4). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event att1/att2 (att3 không có flip — guard F-214-T4-2).
- Cây lúc đo: `apps/web/src/components/editor/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212; mọi poll đều `tree=YES`.
- **Chân yên của FULL PASS đợt 220: KHÔNG ĐẠT (0/1).**
- Live-check #39 / B2 #31 / chuỗi birefnet: T9-220 CHƯA ĐÓNG lúc T4 đóng — xem §5.

## §2. Ba attempt (cả 3 trên boot #162 — btime 1796037187 = 11:13:07Z, boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`)

| Attempt | Cửa W1 | JSON 20/20 → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 12:00:24–12:03:55Z | 12:01:50Z → 12:03:48Z | 20/20, exit 0 | 60,0 ms (n=518; p90 91,0; max 183; min 28; hậu flip 61,0) | VI PHẠM (B2) |
| att2 | W1b 12:05:05–12:08:45Z | 12:06:39Z → 12:08:36Z | 20/20, exit 0 | 68,0 ms (n=485; p90 92,0; max 163; min 28; hậu flip 66,0) | ĐẠT 5/5 |
| att3 | W1c 12:17:56–12:22:01Z | partial 3/20 12:21:52Z → 12:21:53Z | 3/20, exit 3 (wedged) | 56,0 ms partial (n=71 — chỉ quan sát) | ĐẠT 5/5 (partial — không tính) |

- **att1 (W1a, gate poll #28 12:00:21Z: load1 0,70, load5 1,82, RAM 2.798 MB, gate0=T5).**
  LOP B VI PHẠM: B2 load1 max 5,11 > 4 (sampler n=101, RAM min 2.112 MB, 0/101 mẫu <1.024); B1 ĐẠT (load5 lúc kết thúc 2,16); B3/B4/B5 ĐẠT (không reboot trong lúc đo; dpkg delta 0; RAM min 2.112 MB).
  JSON 2.900.519 B. Load1 trung bình theo pass: 1,43 (pass 1) → 4,94 (pass 20), TĂNG DẦN ĐỀU; median theo pass 38,0–94,0; r=−0,02/+0,05.
  Nguồn tải (đối chiếu B2, §5): probe T4 (WebKitWebProcess max 70,7%, MiniBrowser 29,5%) + các spike python3 CHƯA XÁC ĐỊNH CHỦ (max 95,9% lúc 12:02:09Z — F-220-T4-8).
  Wallbands median theo pass: 61,0 (0–20k). F6' ĐÓNG (100% pixel-verified, 62/62 tick). Labellag (b) unique-match max 4f (n=124), 0 occ ≥5f. Lag5 0.
- **att2 (W1b, gate poll #30 12:05:04Z: load1 1,34, load5 1,97, RAM 2.983 MB, gate0=T5).**
  LOP B ĐẠT 5/5: sampler n=104, load1 max 1,90, RAM min 1.873 MB (0/104 mẫu <1.024), load5 lúc kết thúc 1,52.
  **KHÔNG HỢP LỆ duy nhất vì median 68,0 > 60** (luật F-146-T4-1).
  JSON 2.750.775 B. Load1 trung bình theo pass: 1,06–1,90 (đều thấp, không tăng); median theo pass 54,5–83,0 — chỉ 3/20 pass <60 (p11 59,5; p15 57,0; p16 54,5); r=−0,46/+0,50.
  (c2) 3/3 COVERED — seq [156, 173, 241] (xem §3). Wallbands median theo pass: 72,0 (0–20k). F6' ĐÓNG (100%, 71/71 tick). Labellag (b) max 3f (n=142), 0 occ ≥5f. Lag5 0.
- **att3 (W1c, gate poll #42 12:17:54Z: load1 0,98, load5 1,96, RAM 1.790 MB, gate0=T5).**
  WEDGED ở pass 4: pass-timeout 120 s wall-clock (12:20:22Z, kẹt rAF/renderer) → writePartial CA 3 FETCH đều TIMEOUT 30 s → partial JSON 3/20 (485.159 B) 12:21:52Z, exit 3, inner-end 12:21:53Z.
  LOP B ĐẠT 5/5 trên dữ liệu partial (sampler n=117, load1 max 3,17, RAM min 851 MB, 40/117 mẫu <1.024 — cảnh báo, không vi phạm B5; load5 lúc kết thúc 1,56) — CHỈ QUAN SÁT, không tính verdict (F-214-T4-3 (i)).
  Không có flip (flip sau pass 5, chỉ xong 3 pass) → labellag "KHONG CO FLIP", lag5 guard (F-214-T4-2), 0 occ; (c2)=0. tickCost partial n=71 median 56,0 (chỉ quan sát); median theo pass 49,0/58,0/37,5.
- **F-220-T4-6 — probe lặng ~117–118 s att1/att2** (JSON 20/20 → inner-end: att1 118 s, att2 117 s). Lần thứ 8 mẫu này lặp theo đợt (F-213/214/215/216/217/218/219/220). Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch (223–224 s sau mở cửa). Att3 không lặng (wedged → inner-end 1 s sau partial).

## §3. (c2) + P3' — GIỮ 60 lượt

- **(c2): att1 4/4 COVERED seq [128, 153, 223, 290]; att2 3/3 COVERED seq [156, 173, 241]; att3 0 seq.**
- att1 (seq [128, 153, 223, 290]): P1 ĐÚNG (4/4, p=0,0042); P3-A1 ĐÚNG (4/4, p=0,0045); P3' stall-based ĐẠT 4/4 (stall_truoc 5, 7, 3, 7); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/372).
- att2 (seq [156, 173, 241]): P1 SAI (3/3, p=0,0359 — không đạt p<0,01); P3-A1 SAI (3/3, p=0,0252); P3' stall-based ĐẠT 3/3 (stall_truoc 4, 5, 7); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/358).
- **P3' GIỮ 60 lượt** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct-seq, P7 158/158).
  Sổ cơ sở vẫn là `distinct-seq-ledger-215-proposed-att3.json` (157/160). KHÔNG có sổ distinct-seq mới:
  sổ gốc as-of-204 KHÔNG sửa; sổ đề xuất att3-215 vẫn là cơ sở cho đợt 221.
- **F-220-T4-7 — seq của att1 + att2 KHÔNG cộng vào sổ (fail-closed).**
  att1: 3 seq mới [128, 223, 290] (153 đã có trong sổ) — would-be 160/163 distinct, occ 226/240.
  att2: 2 seq mới [156, 241] (173 đã có) — would-be 159/162 distinct, occ 225/239.
  Cả hai cộng lại (giả thuyết — cả hai attempt đều KHÔNG hợp lệ nên không xảy ra): 162/165 distinct, occ 229/243.
  Kiểm bằng `distinct-seq-220.py --ledger <sổ-215-proposed> --out-ledger /tmp/ds220-att1-check.json` (att1)
  và `/tmp/ds220-att2-check.json` (att2). Cùng mẫu seq [303] của att2-219 (vẫn CHƯA có trong sổ — không đổi).

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=55 lượt, mean 47,8818 (verified_core), min 39,0, max 60,0, 0 lượt vượt 60 — KHÔNG ĐỔI so với đợt 219.**
  Ghi chú hai mean: strict-valid 44 lượt có mean 47,8636; verified_core 55 lượt (44 strict-valid + 11 lượt kỷ P 128–138) có mean 47,8818 — hai con số khác nhau là đúng, không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round220-t4/median-chain-220.json` (md5 `9bba5be05c376c7ffeec2ba9188d008b`;
  168 attempt quét (+3 so với 165 đợt 219); strict-valid 44; verified_core 55, mean 47,8818; entries đợt 220: att1 60,0 exit 0 lopb False invalid; att2 68,0 exit 0 lopb True invalid (median>60); att3 56,0 partial exit 3 lopb True invalid (exit≠0)).
  Gap với 60 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-220.py` (range tới đợt 220, 128–221).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f cả att1 lẫn att2 trong khối `skippedLatest=1`
  (att1 max 4f n=124; att2 max 3f n=142).
  Khối đối chứng `skippedLatest=0` cũng 0 occ ≥5f cả hai attempt (max 4f/4f).
  T2-220 LIMITS không có mục labellag nên T4 chỉ ghi đề xuất (cùng mẫu đợt 216/217/218/219).
- **Lag5: 0 event att1 + att2.** Att3: không có flip → guard F-214-T4-2 (ghi graceful, 0 occ).

## §5. B2 + live-check — T9-220 CHƯA ĐÓNG (F-220-T4-10)

- **T9-220 CHƯA ĐÓNG lúc T4 đóng (12:31Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-220.**
  Daemon T9-220 vẫn chạy lúc T4 đóng (b2watch pid 175242, sampler pid 172057, sampler-autotrigger pid 173626 — đều etime ~50 phút lúc 12:29:38Z;
  `ram-sampler.log` mẫu cuối 12:28:30Z, vẫn ghi; `b2-spikes.log` 145 spike header tổng, mẫu cuối trong W1c 12:18:18Z).
- **Số liệu đối chiếu từ phía T4 (đếm lại từ spike header của T9, chỉ dùng làm đối chiếu):**
  Trong cửa: W1a 16 spike (max load1 5,11), W1b 0 spike (load1 max 1,90 dưới ngưỡng spike), W1c 1 spike (max load1 3,17)
  — max load1 KHỚP TỪNG SỐ với sampler T4 (5,11 / 1,90 / 3,17).
  `ram-sampler.log`: 4 mẫu trong mỗi cửa (log daemon, miễn theo (p2)).
- Top process trong các cửa: W1a — python3 CHƯA XÁC ĐỊNH CHỦ (max 95,9% lúc 12:02:09Z, pid 201923 — F-220-T4-8),
  WebKitWebProcess (probe T4, max 70,7%), MiniBrowser (probe T4, 29,5%), hatch 13,3%, MainThread (vite T4, max 5,6%);
  W1b — 0 spike; W1c — WebKitWebProcess (probe T4, max 54,2%), MiniBrowser (24,3%), hatch 14,9%, MainThread (vite T4, max 9,4%), esbuild 4,2%.
  KHÔNG có ffmpeg/chrome/node-test của luồng khác trong top spike của bất kỳ cửa nào.
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-220.
- P3/P4/T8-220 cũng CHƯA ĐÓNG lúc T4 đóng (xem §8 (d)).

## §6. GST / apt / postboot — boot #162

- **Boot #162** (btime 1796037187 = 11:13:07Z; boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e`):
  Replay ĐẦY ĐỦ (T56-220): dpkg.log 1.510 dòng đóng băng từ 11:18:12Z (md5 `3a89afec`), cache 174 .deb, lists 39, GST 269 plugin (thư mục thật);
  POSTBOOT #162 CÓ cờ (poll0 11:39:24Z, mode replay-day-du — xem LIMITS T56-220; T4 check-only độc lập exit 0 lúc 11:39Z).
  **#161** (chết ~11:13:07Z, sống 7.162 s): POSTBOOT REPAIR cờ (poll1 09:31:18Z đợt 219); verdict replay #161 thuộc T5-221 theo (r)-220
  (T5-220 chỉ gập #161 vào trên #162, KHÔNG verdict chính thức — xem LIMITS T5-220 §2/§5).
  **#160** đã XÁC NHẬN ở (e)-219 (marker 104 → 105) — không đếm lại.
- dpkg.log: 1.510 → 1.510 dòng (delta 0 trong mọi poll và mọi attempt); trong cửa attempt: 1.510 → 1.510, delta 0.
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0; B4 ĐẠT cả 3 attempt).
- node v24.22.1; npx vite chạy được (VITE v6.4.5) — như đợt 219.
- RAM (quan sát): poll min 880 MB (poll #7 11:44:27Z — lúc DECODE session 1 + tải vọt); poll max 3.282 MB.
  RAM min theo attempt: att1 2.112 MB → att2 1.873 MB → att3 851 MB (40/117 mẫu <1.024 — cảnh báo, không vi phạm B5; chuỗi E-247 xem T9-220; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-220.py — `hidden_files/round220-t4/poll-t4.log`)

- Tổng **43 poll thật** (1 preflight + 42 instance thật), 11:39:46–12:17:54Z, boot 7af21eea duy nhất (không reboot giữa đợt).
  RAM 880–3.282 MB (≥1024: 42/43; <500: 0/43); load1<2 17/42; load5<2 3/42; blockers>0 4 poll; apt>0 0 poll;
  gate0 T5=42; lock không=42; dpkg 1.510→1.510.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 3/43** —
  #28 12:00:21Z (mở W1a), #30 12:05:04Z (mở W1b), #42 12:17:54Z (mở W1c).
- Chờ gate mở lần đầu: ~20m27s (poll #1 11:39:54Z → #28 12:00:21Z) — trùng đúng từng giây với F-214-T4-10 (ngẫu nhiên);
  phần lớn chờ tải hạ sau DECODE session 1 + P4 harness (load1 5,44 lúc poll test).
- Chờ gate giữa att1 và att2: ~1m09s (W1a đóng 12:03:55Z → gate #30 12:05:04Z, poll #29–#30).
- Chờ gate giữa att2 và att3: ~9m09s (W1b đóng 12:08:45Z → gate #42 12:17:54Z, poll #31–#42) — chờ tải hạ (load5 3,87 → 1,96)
  + cờ DECODE session 2 (12:09:36–12:12:38Z theo poll).
- **F-220-T4-9 — poller ghi sai hạn cắt trong 2 dòng log (chỉ chữ, không ảnh hưởng vận hành):**
  dòng retry-wait 12:04:19Z + dòng hết-hạn ghi "han cat 10:30Z" (sót từ bản 219); `DEADLINE_S` trong script ĐÚNG là 13:30Z
  (dòng 57 `poll-wait-t4-220.sh`); poller không hề cắt ở 10:30Z (đã chạy tới 12:22:01Z). Sửa chuỗi log ở đợt sau.

### DECODE-MEASURING trong đợt (luật (o2))

- **S1: cờ CÓ tại poll #7–#16 (11:44:27–11:51:18Z); vắng-by poll #17 11:52:03Z** (vắng tại #6 11:43:42Z).
  T2-220 ghi 11:46–~11:51Z; P1-220 ghi 11:44–11:52Z (P3-220 đo decode). Poller giữ gate đóng đúng khi cờ hiện.
- **S2: cờ CÓ tại poll #31–#35 (12:09:36–12:12:38Z); vắng-by poll #36 12:13:23Z** (vắng tại #30 12:05:04Z).
  T2-220 ghi ~12:08–12:13Z. Giờ đặt cờ chính xác KHÔNG quan sát được bằng poll (khoảng trống poll #30→#31 là 4m32s do W1b đang chạy;
  T2 ghi ~12:08Z — T10 đối chiếu LIMITS P3-220). Dù cờ đặt trong vài giây cuối W1b, việc nặng KHÔNG lọt vào W1b:
  load1 att2 giữ 1,06–1,90 tới pass 20, 0 spike B2 trong W1b (xem §5).
- **S3: ~12:22–12:27Z theo T2-220** (sau khi W1c đóng 12:22:01Z và poller đã thoát — không có phủ poll; gate sạch lại 12:27:11Z theo T2).
- Poller giữ gate đóng đúng khi cờ hiện (decode-flag=1 tại poll #7–#16, #31–#35 — 15 poll).

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-220.py` (348.228 file: repo-1 + hidden_files; mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`
— find trên máy này KHÔNG hỗ trợ `%W`/`-newerBt`):

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round220-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 12:00:24–12:03:55Z | **2 file** — `PHASE9_ROUND220_P1_LIMITS.md` (birth 12:01:40Z, mtime 12:02:57Z, 40.776 B) + `.done` (mtime 12:03:03Z) | **5 file** — `build-loop-log.md` 12:03:51Z (3.827.606 B); T2: `m56-220.py` 12:00:59Z, `blind220-fifthscope.txt` 12:01:07Z, `sessions-220.txt` 12:02:09Z, `witness220.log` 12:02:43Z | 11 file (T4 tự 6 + P1 2 + T2 3) |
| W1b 12:05:05–12:08:45Z | **0 file** | **0 file** | 8 file (T4 tự, toàn bộ) |
| W1c 12:17:56–12:22:01Z | **1 file** — `PHASE9_ROUND220_T2_LIMITS.md` (birth 12:18:29Z trong cửa; mtime 12:27:58Z sau khi ghi lại, 23.561 B) | **3 file** — `vite.lock.queue/cooldown-t4` 12:22:00Z (14 B) + `vite-lock-v2.log` 12:21:59Z (311.512 B) + `round220-t9/b2-spikes.log` 12:18:18Z (66.067 B) | 13 file (T2 LIMITS + T4 tự 12) |

- T9-method cross-check (trừ dist/): repo-1 2/0/1 — KHỚP T4.
- Birth-time scan: 0 file KHÔNG PHẢI của T4/T2/P1 được tạo trong bất kỳ cửa nào — không có file nào bị sót do mtime-final trôi, ngoài các file đã liệt kê.
- **Điểm mù quét mtime (F-214-T4-4 — LẶP LẠI):** `vite-lock-v2.log` append trong CẢ 3 cửa
  (RELEASED 12:03:53Z W1a + 12:08:40Z W1b + 12:21:59Z W1c) nhưng quét mtime chỉ thấy lần append cuối (W1c) — đối chiếu nội dung log (F-220-T4-4).
  Tương tự: `b2-spikes.log` (16/0/1 entry trong cửa), `ram-sampler.log` (4/4/4 mẫu) — đều là log daemon, MIỄN theo (p2).
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 220: 1 VI PHẠM NHẸ (F-220-T2-6 — T2 tự khai) — chuỗi 0 vi phạm GIỮ 0.**
  KHÔNG tính: P1 ghi nhẹ trong W1a (chờ T10 phán — xem F-220-P1-1), T2 sessions/witness trong W1a + hole-recheck chồng W1b (T2 tự báo, chỉ-đọc/chỉ ghi thư mục riêng — xem F-220-T2-7),
  F-220-T4-3 (build-loop-log W1a — file log, người viết điều phối/parent, miễn (p2)),
  F-220-T4-4 (vite-lock của chính T4 trong cả 3 cửa — bookkeeping khóa đo, miễn theo tiền lệ F-218-T4-15(a)/F-215-T4-6),
  b2-spikes/ram-sampler (log daemon, miễn (p2)).
  Lưu ý: dù parent/T10 có tính thêm P1 hay T2-W1a hay không, chuỗi 0 vi phạm vẫn GIỮ 0 (đã có 1 vi phạm nhẹ F-220-T2-6).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-219 BẢN PARENT 71.967 B / md5 `adb1513b` (kiểm trên đĩa lúc mở đợt 11:38Z — KHỚP;
  kiểm lại 12:30Z sau khi đóng cờ: không đổi, boot vẫn #162).
  KHÔNG dùng bản §14.2 BỊ ĐIỀN SẴN (69.943 B / `fec180f8`).
  Các quyết liên quan T4: (r) T4-220 yên #88 trên #161 — **boot thực tế #162** (xem F-220-T4-1);
  (m) P3' 60, median n=55 mean 47,8818; (p1) 0 vi phạm nhẹ đợt 219 (chuỗi 0 → 1); (p2) evidence/log miễn; (o2) luật cờ DECODE-MEASURING.
- **F-220-T4-1 — (r)-219 ghi SAI boot (viết trước reboot 11:13:07Z).**
  Boot #161 chết ~11:13:07Z (sống 09:13:45Z → 11:13:07Z = 7.162 s). Boot #162 mới: btime 1796037187 = 11:13:07Z,
  boot_id `7af21eea-430c-4aeb-af2e-00b91294e02e` (T01-220 survey 12 nguồn + T56-220 watcher + T4 tự kiểm độc lập 11:38Z — khớp).
  T10-219 đóng sổ + parent viết §14.2-219 đều TRÊN #162 (F-220-T01-2). Yên #88 đo HOÀN TOÀN trên #162, ngân sách 3/3 nguyên.
  Không có reboot nào GIỮA đợt 220 (poll #1–#42 cùng boot 7af21eea).
- **F-220-T4-2 — 3 phiên DECODE-MEASURING trong đợt (luật (o2) hoạt động).**
  S1: cờ CÓ 11:44:27–11:51:18Z theo poll (T2: 11:46–~11:51Z; P1: 11:44–11:52Z, P3-220 đo decode).
  S2: cờ CÓ 12:09:36–12:12:38Z theo poll (T2: ~12:08–12:13Z; giờ đặt chính xác không quan sát được — xem §7).
  S3: ~12:22–12:27Z theo T2-220 (sau W1c, không phủ poll). Poller giữ gate đóng đúng khi cờ hiện (15 poll cờ=1).
  P1 ghi 1 lần DECODE deferral đúng 11:44–11:52Z; T2 dừng mọi ghi/chạy khi cờ hiện (xem LIMITS P1/T2-220).
- **F-220-T4-3 — build-loop-log.md append 12:03:51Z trong W1a** (3.827.606 B).
  File log, người viết là điều phối/parent — MIỄN theo (p2) (cùng mẫu F-219-T4-3). T4 đề xuất KHÔNG tính.
- **F-220-T4-4 — khóa vite của CHÍNH T4 RELEASED trong CẢ 3 cửa** (bằng chứng nội dung, quét mtime chỉ bắt được W1c):
  W1a RELEASED 12:03:53Z (giữ 211 s), W1b RELEASED 12:08:40Z (giữ 216 s), W1c RELEASED 12:21:59Z (giữ 245 s);
  TICKET+ACQUIRED mỗi lần NGAY TRƯỚC khi cửa mở (12:00:22Z, 12:05:04Z, 12:17:54Z — ngoài cửa).
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. T4 đề xuất KHÔNG tính.
- **F-220-T4-5 — median cao dù LOP B sạch (att2: LOP B ĐẠT 5/5 nhưng median 68,0 ms) — ĐIỀU TRA RIÊNG theo (m)-219.**
  Mẫu F-218-T4-11 TIẾP TỤC (đợt thứ 3 liên tiếp có attempt sạch tải mà median >60: att2-218, att2-219 70,5, att2-220 68,0).
  Điều tra att2: median theo pass 54,5–83,0, chỉ 3/20 pass <60 — cao ĐỀU cả lượt, không phải vài pass nhọn;
  load1 trung bình theo pass 1,06–1,90 (đều thấp, không tăng); r(median~load1)=−0,46 (âm — tải càng thấp, median càng cao, ngược với giả thuyết nhiễm tải);
  RAM trung bình theo pass giảm dần 2.303 → 1.884 MB (r(median~RAM)=+0,50 — mô tả, không kết luận nhân quả từ 1 lượt).
  So sánh trực tiếp: att2 (tải thấp nhất, median 68,0) CAO HƠN att1 (tải cao, median 60,0) — tải ngoài KHÔNG giải thích được median.
  Wallbands 0–20k: att2 72,0 vs att1 61,0 — chênh lệch có ngay từ đầu lượt, không phải drift theo thời gian.
  Kết luận điều tra: median cao là ĐẶC TÍNH NỘI TẠI của lượt đo trên boot này (hoặc của probe/renderer), không phải nhiễm tải ngoài;
  không có bằng chứng nào cho thấy nới ngưỡng hay đổi luật — giữ ngưỡng 60 ms. Ghi để T10/parent theo dõi các đợt sau.
- **F-220-T4-6 — probe lặng ~117–118 s att1/att2** (xem §2; lần thứ 8 mẫu này lặp theo đợt).
- **F-220-T4-7 — seq của att1 + att2 KHÔNG cộng vào sổ distinct-seq (fail-closed)** (xem §3).
- **F-220-T4-8 — 4 spike python3 CHƯA XÁC ĐỊNH CHỦ trong W1a (12:01:08–12:02:09Z; max 95,9% lúc 12:02:09Z, pid 201923).**
  Không khớp pid nào trong ps-before/after của att1 (T9 sampler-autotrigger pid 173626 có mặt cả hai snapshot, chỉ là --dry-run cat log;
  vite T4 max 5,6%). Các pid spike (200925/201147/201386/201923) sinh và chết TRONG cửa nên snapshot đầu/cuối không bắt được.
  Thời gian trùng với job của T2 (m56 + blind-gen mở 11:56:53Z; sessions re-run + witness ~12:01–12:04Z; 4 file T2 ghi 12:00:59–12:02:43Z)
  — gợi ý T2 là chủ, nhưng KHÔNG chứng minh được từ snapshot (cùng mẫu F-219-T4-8).
  Chỉ là quan sát — att1 đã VI PHẠM B2 bất kể nguồn (tải chính là probe T4: WebKit 70,7% + MiniBrowser 29,5%).
- **F-220-T4-9 — poller ghi sai hạn cắt trong log (chỉ chữ)** (xem §7).
- **F-220-T4-10 — att3 WEDGED ở pass 4 (exit 3, partial 3/20) — lần đầu kể từ đợt 214.**
  Chữ ký giống F-214-T4-6/F-213-T4-2 (pass-timeout 120 s → CA 3 FETCH TIMEOUT). Hệ quả F-214-T4-3 (i) ÁP DỤNG:
  att3 KHÔNG TÍNH lượt (fail-closed). Wedged KHÔNG liên quan chồng lấn W1 (W1c chỉ có 1 file LIMITS của T2 + log daemon — xem §7).
- **F-220-T4-11 — chờ gate mở lần đầu 20m27s** (poll #1 11:39:54Z → #28 12:00:21Z).
  Tổng thời gian đo 11:39Z → 12:22Z (43 phút) cho 3 attempt, trong đó ~31 phút là chờ gate (tải cao + DECODE).
- **F-220-T2-6 (T2 tự khai — T4 ghi lại, đề xuất TÍNH thành 1 vi phạm nhẹ đợt 220):**
  T2 ghi LIMITS hoàn tất 12:18:29Z, 33 s trong W1c (gate kiểm sạch 12:17:38Z, W1c mở 12:17:56Z — khoảng trống kiểm→ghi ~51 s).
  1 file 22.442 B vào docs/, không chạm marker W1, không load vite/stall. T2 đã đính chính quy trình (ghi bằng exec + kiểm gate cùng lệnh, khoảng trống <10 s).
- **F-220-P1-1 (P1 tự báo — T4 ghi lại, chờ parent/T10 phán):**
  P1 ghi NHẸ 3 lần trong W1a: LIMITS lần đầu 12:01:40Z (birth), sửa 12:02:33Z, `.done` + paths 12:01:52Z (mtime cuối 12:02:57Z/12:03:03Z).
  Việc nặng của P1 xong 11:57:39Z, TRƯỚC khi W1a mở 2m45s — 0 lần đo/render nào của P1 trong cửa. P1 KHÔNG tự kết luận vi phạm hay không.
- **F-220-T2-7 (T2 tự báo — T4 ghi lại, đề xuất KHÔNG tính thành vi phạm W1 đợt 220):**
  (i) sessions re-run + witness ~12:01–12:04Z chồng W1a — chỉ đọc scan thư mục agents/exec-logs, ghi duy nhất vào thư mục round220-t2 của mình.
  (ii) hole-recheck #19 mở 12:04Z lúc gate sạch, chạy 170 s, chồng W1b ~2 phút cuối — find chỉ-đọc toàn cây + in stdout, không ghi file chung.
  (iii) m56 + blind-gen mở 11:56:53Z lúc gate sạch (không có cửa W1 nào lúc đó).
  Parent/T10 phán cuối (tiền lệ (p1)-218: chỉ tính sự kiện trong cửa; ghi nhẹ vào thư mục riêng có tính hay không — xem F-220-P1-1).

### Hệ quả cho T10 / parent

- (a) **Yên #88 0/1 HỢP LỆ.** Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 5 (#84→#85→#86→#87→#88). Ngân sách 3/3.
- (b) **P3' GIỮ 60 lượt; KHÔNG có sổ distinct-seq mới** (sổ att3-215 vẫn là cơ sở đợt 221); **chuỗi median GIỮ n=55 (mean 47,8818).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event att1/att2 (att3 không flip).
- (d) T9-220 cần xác nhận B2 #31 + live-check #39 + chuỗi birefnet; P3/P4/T8-220 chưa đóng lúc T4 đóng.
- (e) Hệ quả F-214-T4-3 (i): ÁP DỤNG cho att3 (wedged 3/20, exit 3 — KHÔNG TÍNH lượt).
- (f) **W1: đề xuất 1 VI PHẠM NHẸ (F-220-T2-6) — chuỗi 0 vi phạm GIỮ 0**; các mục KHÔNG tính / chờ phán xem §7/§8.
- (g) §14.2-219 trên đĩa là bản parent thật (71.967 B / `adb1513b`) — T10-220 dùng bản này làm nguồn quyết.
- (h) Chuỗi 0 lượt hợp lệ lặp lại lần 5 — chân yên của FULL PASS đợt 220 KHÔNG ĐẠT.
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round220-t4/`):
  `poll-wait-t4-220.sh` (`c747d53c80b13baab9cb7c7f269ffac9`),
  `run-attempt-220.sh` (`0db714ac3f5a70a55ddda81e2d912c9c`),
  `run-analyzers-220.sh` (`be75d4bfe91416499ece19ce804fc18f`),
  `distinct-seq-220.py` (`343e25d328fd670bb78c315bff29b829`).
  KHÔNG stage: `stats-220.py`, `build-median-chain-220.py`, `median-chain-220.json`, `check-classb-t4.sh`, `t4-attempt-inner.sh`,
  `windows-watcher-220.sh`, `scan-windows-220.py` — file làm việc trong `hidden_files/round220-t4/` (`median-chain-220.json` là danh sách đầy đủ 55 median đã xác minh;
  sổ đề xuất att3-215 vẫn là cơ sở đợt 221). Không stage lại probe/b.json (byte-identical với đợt 219,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb chỉ đổi token 219→220.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round220-t4.txt`.

## Phụ lục A — số liệu poll (stats-220.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 11:39:46Z, boot 7af21eea; RAM 2.092 MB; load1<2 0/1, load5<2 0/1;
  gate0 T5=1; lock không=1; dpkg 1.510→1.510. Blockers=1 (P4 harness — đúng, P4 đang chạy lúc đó).
- **Instance 2 (poller thật):** 42 poll, 11:39:54–12:17:54Z, boot 7af21eea;
  RAM min 880 max 3.282, ≥1024 41/42, 500–1023 1/42, <500 0/42; load1<2 17/42, load5<2 3/42, blockers>0 4, apt>0 0;
  gate0 T5=42; lock không=42; dpkg 1.510→1.510.
- **Tổng poll thật: 43;** RAM min 880 max 3.282; ≥1024 42/43; <500 0/43.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 3/43 (#28 12:00:21Z — mở W1a; #30 12:05:04Z — mở W1b; #42 12:17:54Z — mở W1c).

## Verdict (đóng cờ)

- **Yên #88: 0/1 HỢP LỆ (hết ngân sách 3/3).**
  Att1 (#162): 20/20 exit 0, median 60,0 ms, LOP B VI PHẠM (B2: load1 max 5,11).
  Att2 (#162): 20/20 exit 0, median 68,0 ms, LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì median >60).
  Att3 (#162): 3/20 exit 3 (wedged pass 4) — KHÔNG TÍNH lượt (F-214-T4-3 (i)).
- Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 5 (#84→#85→#86→#87→#88). P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean 47,8818 (gap 5 lượt lịch sử KHÔNG ĐỔI).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event att1/att2 (att3 không flip).
- W1: đề xuất 1 vi phạm nhẹ (F-220-T2-6 — T2 tự khai; chuỗi 0 vi phạm GIỮ 0);
  F-220-P1-1 (P1 ghi nhẹ trong W1a) + F-220-T2-7 (T2 sessions/witness trong W1a, hole-recheck chồng W1b): chờ parent/T10 phán;
  F-220-T4-3 (build-loop-log W1a) + F-220-T4-4 (vite-lock của chính T4 trong 3 cửa) + log daemon: T4 khuyến nghị không tính;
  T9/P3/P4/T8-220 chưa đóng (B2 #31 + live-check #39 xem LIMITS T9-220).
- F-220-T4-1 ((r)-219 ghi sai boot #161 — thực tế #162; yên #88 đo hoàn toàn trên #162).
