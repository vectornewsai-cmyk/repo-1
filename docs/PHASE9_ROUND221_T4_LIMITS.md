# PHASE9_ROUND221_T4_LIMITS.md — T4 đợt 221 (yên #89 trên boot #164)

T4 đợt 221 — luồng YÊN: đo yên #89 + gate W1. Editing Core — Audio Mixer, đợt thứ 31 theo hướng mới.
Đợt 221 mở trên boot #163 (run 234); #163 chết ~15:11:30Z TRƯỚC khi T4 bắt đầu đo; yên #89 đo HOÀN TOÀN trên boot #164 (xem §8 / F-221-T4-1).
Hạn cờ ~17:00Z, hạn cứng 17:35:51Z 30/11/2026. T4 đóng cờ 16:37Z.

## §1. Verdict — KHÔNG ĐẠT: yên #89 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #89: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách 3/3 đã dùng hết. Poller thoát 16:00:52Z (exit 11 — hết ngân sách, không có lượt hợp lệ).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 6: #84 → #85 → #86 → #87 → #88 → #89.** Lần hợp lệ gần nhất: #83 (đợt 215, attempt3, median 53,0 ms).
- Att1 median 97,0 ms + LOP B VI PHẠM (B1+B2); att2 là attempt sạch tải duy nhất (LOP B ĐẠT 5/5) nhưng median vẫn 77,0 ms > 60 — mẫu median-cao-không-tải-ngoài (F-218-T4-11) TIẾP TỤC lần thứ 4 liên tiếp (xem F-221-T4-7); att3 median 80,0 ms + LOP B VI PHẠM (B2).
- P3' GIỮ 60 lượt (§3). Chuỗi median GIỮ n=55, mean 47,8818 (§4). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5: att1 1 EVENT MỚI (F-221-T4-9), att2/att3 0 event.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212; mọi poll đều `tree=YES`.
- **Chân yên của FULL PASS đợt 221: KHÔNG ĐẠT (0/1).**
- Live-check #40 / B2 #32 / chuỗi birefnet: T9-221 CHƯA ĐÓNG lúc T4 đóng — xem §5.

## §2. Ba attempt (cả 3 trên boot #164 — btime 1796051490 = 15:11:30Z, boot_id `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`)

| Attempt | Cửa W1 | JSON 20/20 → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 15:37:05–15:41:06Z | 15:39:05Z → 15:41:00Z | 20/20, exit 0 | 97,0 ms (n=387; p90 154,4; max 272; min 33; hậu flip 99,0) | VI PHẠM (B1+B2) |
| att2 | W1b 15:52:18–15:56:03Z | 15:54:02Z → 15:55:57Z | 20/20, exit 0 | 77,0 ms (n=398; p90 159,0; max 308; min 31; hậu flip 89,0) | ĐẠT 5/5 |
| att3 | W1c 15:56:33–16:00:19Z | 15:58:14Z → 16:00:11Z | 20/20, exit 0 | 80,0 ms (n=434; p90 106,0; max 183; min 33; hậu flip 81,5) | VI PHẠM (B2) |

- **att1 (W1a, gate poll #19 15:37:03Z: load1 0,99, load5 1,99, RAM 1.227 MB, gate0=T5).**
  LOP B VI PHẠM: B1 load5 lúc kết thúc 2,59 > 2,5; B2 load1 max 4,59 > 4 (sampler n=114, RAM min 734 MB, 0/114 mẫu <500, 22/114 mẫu <1.024); B3/B4/B5 ĐẠT (không reboot trong lúc đo; dpkg delta 0; RAM min 734 MB).
  JSON 2.253.147 B. Load1 trung bình theo pass: 1,13 → 0,58 (giảm dần tới pass 17), rồi vọt 1,92 (pass 19) / 3,25 (pass 20); median theo pass 81,0–134,0 (0/20 pass <60); r=−0,01/−0,40.
  Nguồn tải (đối chiếu B2, §5): 3 process `find` CHƯA XÁC ĐỊNH CHỦ (13,7/10,2/8,2% lúc 15:39:08Z — F-221-T4-8) + hatch 14,0% + vite MainThread 5,1%; probe T4 (WebKit) không nằm top trong block mẫu 15:39:08Z vì probe đã xong 20/20 lúc 15:39:05Z (giai đoạn lặng).
  Wallbands median theo pass: 81,0 (0–20k). F6' ĐÓNG (100% pixel-verified, 72/72 tick). Labellag (b) unique-match max 1f (n=144), 0 occ ≥5f. Lag5 1 EVENT (xem F-221-T4-9).
- **att2 (W1b, gate poll #34 15:52:14Z: load1 1,16, load5 1,96, RAM 5.195 MB, gate0=T5).**
  LOP B ĐẠT 5/5: sampler n=107, load1 max 1,80, RAM min 2.966 MB (0/107 mẫu <1.024), load5 lúc kết thúc 1,32.
  **KHÔNG HỢP LỆ duy nhất vì median 77,0 > 60** (luật F-146-T4-1).
  JSON 2.272.073 B. Load1 trung bình theo pass: 1,31–1,80 (đầu lượt) → 0,83 (pass 20), GIẢM DẦN; median theo pass 44,0–168,0 — chỉ 3/20 pass <60 (p3 51,5; p5 59,0; p11 44,0); drift TĂNG nửa sau (p14–p20: 125,0/114,0/97,0/99,5/168,0/137,0/116,0) trong khi load1 GIẢM và RAM mean/pass giảm 4.167 → 2.984 MB; r=−0,76/−0,83.
  (c2) 0 seq (xem §3). Wallbands median theo pass: 65,0 (0–20k). F6' ĐÓNG (100%, 51/51 tick). Labellag (b) max 4f (n=102), 0 occ ≥5f. Lag5 0.
  LƯU Ý: P1 chạy tsc + vite build TRONG W1b (F-221-P1-1, tự báo — xem §7): vite build ghi 263 file dist/ lúc 15:54:40–42Z, nhưng sampler att2 KHÔNG thấy spike tải nào (load1 max 1,80; T9 b2-spikes 0 spike trong W1b) — việc nặng của P1 không làm nhiễu tải đo được của att2; att2 vẫn KHÔNG hợp lệ vì median nội tại 77,0.
- **att3 (W1c, gate poll #35 15:56:30Z: load1 1,38, load5 1,45, RAM 4.646 MB, gate0=T5).**
  LOP B VI PHẠM: B2 load1 max 4,94 > 4 (sampler n=107, RAM min 3.289 MB, 0 mẫu <1.024); B1 ĐẠT (load5 cuối 2,04); B3/B4/B5 ĐẠT.
  JSON 2.487.990 B. Load1 trung bình theo pass: 1,68 → 4,94, TĂNG DẦN ĐỀU; median theo pass 68,0–91,5 (0/20 <60); r=+0,34/−0,25.
  Nguồn tải (§5): probe T4 (WebKitWebProcess 70,2% + MiniBrowser 29,0%) + hatch 16,3%.
  Wallbands median theo pass: 76,0 (0–20k). F6' ĐÓNG (100%, 68/68 tick). Labellag (b) max 3f (n=136), 0 occ ≥5f. Lag5 0.
- **F-221-T4-6 — probe lặng ~115–117 s att1/att2/att3** (JSON 20/20 → inner-end: att1 115 s, att2 115 s, att3 117 s). Lần thứ 9 mẫu này lặp theo đợt (F-213/214/215/216/217/218/219/220/221). Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch.

## §3. (c2) + P3' — GIỮ 60 lượt

- **(c2): att1 0 seq; att2 0 seq; att3 0 seq.** Không có seq nào để kiểm coverage/P1/P3-A1/P3'/P7.
- **P3' GIỮ 60 lượt** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct-seq, P7 158/158).
  Sổ cơ sở vẫn là `distinct-seq-ledger-215-proposed-att3.json` (157/160). KHÔNG có sổ distinct-seq mới (không có seq mới nào từ đợt 221 — cả 3 attempt (c2)=0).

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=55 lượt, mean 47,8818 (verified_core), min 39,0, max 60,0, 0 lượt vượt 60 — KHÔNG ĐỔI so với đợt 220.**
  Ghi chú hai mean: strict-valid 44 lượt có mean 47,8636; verified_core 55 lượt (44 strict-valid + 11 lượt kỷ P 128–138) có mean 47,8818 — hai con số khác nhau là đúng, không phải lệch.
  Danh sách đầy đủ trong `hidden_files/round221-t4/median-chain-221.json` (md5 `d91ea639d8b0ab6c630aa8e125d41fe3`;
  171 attempt quét (+3 so với 168 đợt 220); strict-valid 44; verified_core 55, mean 47,8818; entries đợt 221: att1 97,0 exit 0 lopb False invalid; att2 77,0 exit 0 lopb True invalid (median>60); att3 80,0 exit 0 lopb False invalid).
  Gap với 60 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-221.py` (range tới đợt 221, 128–222).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f cả 3 attempt trong khối `skippedLatest=1`
  (att1 max 1f n=144; att2 max 4f n=102; att3 max 3f n=136).
  Khối đối chứng `skippedLatest=0`: att1 6 occ ≥5f (chính là event lag5 F-221-T4-9); att2/att3 0 occ ≥5f.
  T2-221 LIMITS chưa có lúc T4 đóng nên T4 chỉ ghi đề xuất (cùng mẫu đợt 216/217/218/219/220).
- **Lag5: att1 1 EVENT; att2 0; att3 0.** Event att1: 6 occ, seq 179–182, M=[44], tBlend 61650–62193 (543 ms), presented 33→45, label 30→36, lag max +14f (~467 ms); flip wallMs=35745 (event ~26 s sau flip). Lần đầu có lag5 event kể từ đợt 217 (đợt 217: 1 event ở att1 khối đối chứng; đợt 218/219/220: 0 event — xem F-221-T4-9).

## §5. B2 + live-check — T9-221 CHƯA ĐÓNG (F-221-T4-11)

- **T9-221 CHƯA ĐÓNG lúc T4 đóng (16:37Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-221.**
  Daemon T9-221 vẫn chạy lúc T4 đóng (sampler pid 2317, b2watch pid 11568, t9-221-driver pid 12991, sampler-autotrigger pid 39715).
  `b2-spikes.log` mẫu cuối trong cửa W1c; `ram-sampler.log` vẫn ghi (mẫu cuối 16:16:25Z).
- **Số liệu đối chiếu từ phía T4 (đếm lại từ spike header của T9, chỉ dùng làm đối chiếu):**
  Trong cửa: W1a 25 spike (max load1 4,59), W1b 0 spike (load1 max 1,80 dưới ngưỡng spike), W1c 21 spike (max load1 4,94)
  — max load1 KHỚP TỪNG SỐ với sampler T4 (4,59 / 1,80 / 4,94).
  `ram-sampler.log`: mẫu trong mỗi cửa (log daemon, miễn theo (p2)).
- Top process trong các cửa: W1a — `find` ×3 CHƯA XÁC ĐỊNH CHỦ (13,7/10,2/8,2% lúc 15:39:08Z — F-221-T4-8), hatch 14,0–14,4%, MainThread (vite T4, 5,1%), esbuild ~1%; probe T4 không nằm top block mẫu 15:39:08Z (đã xong 20/20 lúc 15:39:05Z, giai đoạn lặng);
  W1b — 0 spike (P1 tsc + vite build trong cửa nhưng KHÔNG gây spike load1 — xem F-221-P1-1);
  W1c — WebKitWebProcess (probe T4, max 70,2%), MiniBrowser (probe T4, 29,0%), hatch 16,3%, Xvfb 5,4%, MainThread (vite T4, 5,2%).
  KHÔNG có ffmpeg/chrome/node-test của luồng khác trong top spike của bất kỳ cửa nào (ngoài vite build của P1 trong W1b — xem F-221-P1-1).
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-221.
- P3/P4/T8/T2-221 cũng CHƯA ĐÓNG lúc T4 đóng (xem §8 (d)).

## §6. GST / apt / postboot — boot #164

- **Boot #164** (btime 1796051490 = 15:11:30Z; boot_id `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d`):
  Replay ĐẦY ĐỦ (T56-221): dpkg.log 1.510 dòng đóng băng, cache 174 .deb, lists 39, GST 269 plugin (thư mục thật);
  POSTBOOT #164 CÓ cờ (poll0 15:22:11Z, mode replay-day-du — xem LIMITS T56-221/T5-221; T4 check-only độc lập exit 0 lúc 15:18Z — trước khi cờ T5 có, gate0 lúc test-poll là T4-check-only).
  **#163** (chết ~15:11:30Z, sống 7.202 s): POSTBOOT CÓ cờ (poll0 13:25:10Z đợt 220); verdict replay #163 = CHẠY THẬT (T5-221 — xem LIMITS T5-221 §4).
  **#162**: POSTBOOT CÓ cờ (theo (c)-220); **#161** CÓ cờ REPAIR; **#159** CHƯA BIẾT. Verdict replay #164 thuộc T5-222 (T5-221 chỉ quan sát live).
- dpkg.log: 1.510 → 1.510 dòng (delta 0 trong mọi poll và mọi attempt); trong cửa attempt: 1.510 → 1.510, delta 0.
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0; B4 ĐẠT cả 3 attempt).
- node v24.22.1; vite chạy được (probe 20/20 cả 3 attempt).
- RAM (quan sát): poll min 907 MB (poll #1 15:23:21Z); poll max 6.324 MB.
  RAM min theo attempt: att1 734 MB → att2 2.966 MB → att3 3.289 MB (att1: 22/114 mẫu <1.024 — cảnh báo, không vi phạm B5; chuỗi E-247 xem T9-221; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-221.py — `hidden_files/round221-t4/poll-t4.log`)

- Tổng **36 poll thật** (1 preflight + 35 instance thật), 15:18:25–15:56:30Z, boot 372a7f0b duy nhất (không reboot giữa lúc polling — reboot #163→#164 xảy ra TRƯỚC khi polling bắt đầu, xem F-221-T4-1).
  RAM 907–6.324 MB (≥1024: 32/36; <500: 0/36); load1<2 15/35 (instance 2); load5<2 3/35; blockers>0 3 poll; apt>0 0 poll;
  gate0 T5=35 (instance 2); lock không=35; dpkg 1.510→1.510.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 4/36** —
  #1 test 15:18:25Z (gate0 T4-check-only — cờ T5-221 chưa có lúc đó, viết 15:22:11Z), #19 15:37:03Z (mở W1a), #34 15:52:14Z (mở W1b), #35 15:56:30Z (mở W1c).
- Chờ gate mở lần đầu: ~13m42s (poll #1 15:23:21Z → #19 15:37:03Z) — tải cao sau reboot + cờ DECODE S1.
- Chờ gate giữa att1 và att2: ~11m08s (W1a đóng 15:41:06Z → gate #34 15:52:14Z, poll #20–#34) — chờ load5 hạ (2,76 → 1,96).
- Chờ gate giữa att2 và att3: 0 s (gate #35 mở ngay sau khi att2 xong 15:56:30Z, poll #35).
- Blockers>0 ở 3 poll: #11 15:31:00Z + #13 15:32:31Z (vite preview :5193 của luồng khác — MainThread node vite preview --port 5193); #15 15:34:02Z (`node .bin/vite build` — gợi ý P2, chạy trước W1a; xem blockers-list-*.txt).
- **F-221-T4-10 — poll test ghi sai hạn cắt trong 1 dòng log (chỉ chữ, không ảnh hưởng vận hành):**
  dòng TEST-start 15:18:25Z ghi "deadline=2026-11-30T13:30:00Z" (sót từ bản 220 — chuỗi header chưa được sửa khi chạy test); `DEADLINE_S` trong script ĐÚNG là 16:30Z (đã sửa trước khi poller thật chạy 15:23:21Z, log thật ghi đúng 16:30:00Z). Cùng mẫu F-220-T4-9; chuỗi header đã sửa ở script 221 trước khi chạy thật.

### DECODE-MEASURING trong đợt (luật (o2))

- **S0/smoke: cờ CÓ 15:18:21Z (P3 smoke đặt) → gỡ 15:21:06Z (smoke exit=0).** Trước khi polling bắt đầu; T4 quan sát trực tiếp (stat file + ps — P3 smoke pid 10418, "boot #164"). Poller chưa chạy nên không có phủ poll.
- **S1/long att1: cờ CÓ tại poll #1–#7 (15:23:21–15:27:58Z); vắng-by poll #8 15:28:44Z.**
  P3-221 driver: long att1 bắt đầu 15:22:55Z, xong exit=0 15:28:25Z. Poller giữ gate đóng đúng khi cờ hiện (7 poll).
- **S2: cờ CÓ lại ~16:04Z** (P1 hoãn ghi LIMITS 16:04:43–16:09:39Z vì cờ CÓ — xem LIMITS P1-221 §6; P1 kiểm vắng 16:09:39Z mới viết) — sau khi W1c đóng 16:00:19Z và poller đã thoát (16:00:52Z), không có phủ poll.
  Cờ CÓ lại lúc 16:16Z theo `ls` của T4 (phiên P3 tiếp theo — ngoài phạm vi poll của T4; T4 không quan sát trực tiếp giờ đặt/gỡ của S2 ngoài hai mốc P1 + ls 16:16Z).
- Poller giữ gate đóng đúng khi cờ hiện trong lúc polling (decode-flag=1 tại poll #1–#7 — 7 poll).

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp + birth-time)

Quét `scan-windows-221.py` (348.934 file: repo-1 + hidden_files; mtime bằng `find -printf %T@`, birth-time bằng `stat -c %w`):

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round221-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 15:37:05–15:41:06Z | **0 file** | **0 file** | 8 file (T4 tự, toàn bộ) |
| W1b 15:52:18–15:56:03Z | **263 file — TOÀN BỘ trong dist/** (`apps/web/dist/**`, tạo 15:54:40–42Z — vite build của P1, F-221-P1-1) | **1 file** — `round220-parent-verify/aggregate-220-rewritten-1531Z.md` (sinh 15:52:58Z, 42.230 B — xem F-221-T4-4) | 271 file (263 dist + T4 tự 7 + rewritten 1) |
| W1c 15:56:33–16:00:19Z | **1 file** — `docs/PHASE9_ROUND220_LIMITS.md` (mtime 15:58:25Z; nội dung byte-identical với bản parent đã kiểm, md5 `82e10b4b` không đổi — xem F-221-T4-3) | **2 file** — `vite.lock.queue/cooldown-t4` 16:00:14Z (14 B) + `vite-lock-v2.log` 16:00:14Z (312.187 B) | 6 file (T4 tự, toàn bộ) |

- T9-method cross-check (trừ dist/): repo-1 0/0/1 — KHỚP T4.
- Birth-time scan: W1a 0 file phi-T4; W1b đúng 1 file phi-dist/phi-T4 được tạo trong cửa (rewritten-1531Z.md — F-221-T4-4); W1c 0 file phi-T4 được tạo trong cửa (aggregate-220 chỉ đổi mtime, không phải tạo mới — birth-time cũ).
- **Điểm mù quét mtime (F-214-T4-4 — LẶP LẠI):** `vite-lock-v2.log` append trong CẢ 3 cửa
  (RELEASED 15:41:03Z W1a + 15:56:01Z W1b + 16:00:14Z W1c) nhưng quét mtime chỉ thấy lần append cuối (W1c) — đối chiếu nội dung log (F-221-T4-5).
  Tương tự: `b2-spikes.log` (25/0/21 entry trong cửa), `ram-sampler.log` (mẫu trong mỗi cửa) — đều là log daemon, MIỄN theo (p2).
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 221: 1 VI PHẠM (F-221-P1-1 — P1 tự báo tsc + vite build trong W1b; chờ T10 phán mức độ) — chuỗi 0 vi phạm 0 → 0 (đã về 0 từ đợt 220, xem (r)-220).**
  KHÔNG tính / chờ phán: F-221-T4-3 (aggregate-220 mtime trong W1c — khôi phục lần 2, nội dung không đổi), F-221-T4-4 (rewritten-1531Z.md sinh trong W1b — xem §8),
  F-221-T4-5 (vite-lock của chính T4 trong cả 3 cửa — bookkeeping khóa đo, miễn theo tiền lệ F-218-T4-15(a)/F-215-T4-6),
  b2-spikes/ram-sampler (log daemon, miễn (p2)),
  F-221-P2-3 (cờ DECODE mở ≤4,6 s trong lúc pan-a teardown — vi phạm luật cờ DECODE, không phải cửa W1; P2 không tự kết luận, chờ T10 phán).
  Lưu ý: dù parent/T10 có tính thêm F-221-T4-3 hay F-221-T4-4 hay không, chuỗi 0 vi phạm vẫn GIỮ 0 (đã có F-221-P1-1).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-220 BẢN PARENT 40.370 B / md5 `82e10b4b83ce67520082c4e96dee68c3` (kiểm trên đĩa lúc mở đợt 15:0xZ — KHỚP;
  kiểm lại sau khi đóng cờ: không đổi, boot vẫn #164).
  Các quyết liên quan T4: (p) đợt 221 mở trên #163 — **boot thực tế #164** (xem F-221-T4-1); (m) P3' 60, median n=55 mean 47,8818; (r) chuỗi 0 vi phạm 1 → 0; (o2) luật cờ DECODE-MEASURING.
- **F-221-T4-1 — (p)-220 ghi SAI boot (viết trước reboot 15:11:30Z).**
  Boot #163 chết ~15:11:30Z (sống 13:11:28Z → 15:11:30Z = 7.202 s). Boot #164 mới: btime 1796051490 = 15:11:30Z,
  boot_id `372a7f0b-96a2-44f1-9f19-7dfe789e7b8d` (T01-221 survey #163 14:57–14:58Z + T5-221 + T4 tự kiểm độc lập 15:18Z — khớp; P1-221 cũng ghi nhận #164, xem LIMITS P1-221 §6).
  Yên #89 đo HOÀN TOÀN trên #164, ngân sách 3/3 nguyên (không attempt nào chạy trên #163 — reboot xảy ra trong lúc setup, trước poll test đầu tiên 15:18:25Z).
  Không có reboot nào GIỮA lúc polling (poll #1–#35 cùng boot 372a7f0b).
- **F-221-T4-2 — 2 phiên DECODE-MEASURING trong lúc poll (luật (o2) hoạt động) + 1 phiên sau khi poller thoát.**
  S0/smoke 15:18:21–15:21:06Z (P3 smoke); S1/long att1 ~15:22:55–15:28:25Z (P3-221 driver; poller thấy cờ #1–#7).
  S2 ~16:04–16:09Z (P1 hoãn ghi); cờ CÓ lại 16:16Z (phiên P3 tiếp theo). Poller giữ gate đóng đúng khi cờ hiện (7 poll cờ=1).
- **F-221-T4-3 — aggregate-220 mtime 15:58:25Z trong W1c** (40.370 B, md5 `82e10b4b` — nội dung KHÔNG ĐỔI so với bản parent đã kiểm lúc mở đợt và kiểm lại sau khi đóng cờ).
  Theo ghi chú `round220-parent-verify/REWRITE-1531Z.md` + mục build-loop-log dòng 10403 (cả hai phù hợp với (q) của aggregate-220 bản parent): 15:58:25Z là giờ parent KHÔI PHỤC lần 2 (cp bản sao byte-identical về aggregate). Tuy nhiên mục build-loop-log dòng 10388 + ghi chú `PARENT-NOTE.md` trong cùng thư mục GHI NGƯỢC LẠI (gán 82e10b4b là bản điền sẵn, 708fef18 là bản parent) — HAI BẢN GHI MÂU THUẪN TRỰC TIẾP, cùng mẫu xung đột nguồn gốc đợt 180/181. T4 KHÔNG phán tác giả: ghi sự kiện mtime + giữ nguyên cả hai bản ghi làm bằng chứng; nội dung aggregate trên đĩa (md5/size) đã được T4 kiểm độc lập và KHÔNG ĐỔI. Parent/T10 phán.
- **F-221-T4-4 — `aggregate-220-rewritten-1531Z.md` SINH 15:52:58Z trong W1b** (42.230 B — bản sao Bản B `708fef18`).
  Birth-time = mtime = 15:52:58Z (file được TẠO trong cửa, không phải sửa lại). Theo REWRITE-1531Z.md, 15:52:58Z là giờ parent khôi phục lần 1 (cp vào docs aggregate) — việc file bản sao này có cùng mốc giờ chưa giải thích được từ phía T4. T4 ghi sự kiện; parent/T10 phán (xem thêm F-221-T4-3 về hai bản ghi mâu thuẫn).
- **F-221-T4-5 — khóa vite của CHÍNH T4 RELEASED trong CẢ 3 cửa** (bằng chứng nội dung, quét mtime chỉ bắt được W1c):
  W1a RELEASED 15:41:03Z (giữ 240 s), W1b RELEASED 15:56:01Z (giữ 227 s), W1c RELEASED 16:00:14Z (giữ 224 s);
  TICKET+ACQUIRED mỗi lần NGAY TRƯỚC khi cửa mở (15:37:03Z, 15:52:14Z, 15:56:30Z — ngoài cửa).
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. T4 đề xuất KHÔNG tính.
- **F-221-T4-6 — probe lặng ~115–117 s att1/att2/att3** (xem §2; lần thứ 9 mẫu này lặp theo đợt).
- **F-221-T4-7 — median cao dù LOP B sạch (att2: LOP B ĐẠT 5/5 nhưng median 77,0 ms) — ĐIỀU TRA RIÊNG theo (m)-219.**
  Mẫu F-218-T4-11 TIẾP TỤC (đợt thứ 4 liên tiếp có attempt sạch tải mà median >60: att2-218, att2-219 70,5, att2-220 68,0, att2-221 77,0 — CAO NHẤT trong 4 đợt).
  Điều tra att2: median theo pass 44,0–168,0, chỉ 3/20 pass <60 — cao ĐỀU cả lượt và drift TĂNG nửa sau (p14–p20: 125,0/114,0/97,0/99,5/168,0/137,0/116,0);
  load1 trung bình theo pass GIẢM DẦN 1,67 → 0,83 (r(median~load1)=−0,76 — âm, ngược với giả thuyết nhiễm tải);
  RAM trung bình theo pass giảm dần 4.167 → 2.984 MB (r(median~RAM)=−0,83 — mô tả, không kết luận nhân quả từ 1 lượt).
  So sánh trực tiếp: att2 (tải thấp nhất, median 77,0) chỉ thấp hơn att3 (tải cao B2 vi phạm, median 80,0) 3 ms và thấp hơn att1 (tải cao, median 97,0) 20 ms — tải ngoài KHÔNG giải thích được median; cả 3 attempt đều cao (77–97), cao nhất kể từ khi chuỗi bắt đầu.
  Wallbands 0–20k: att2 65,0 vs att1 81,0 vs att3 76,0 — chênh lệch có ngay từ đầu lượt, không phải drift theo thời gian (riêng att2 có drift nội tại nửa sau).
  Kết luận điều tra: median cao là ĐẶC TÍNH NỘI TẠI của lượt đo trên boot này (hoặc của probe/renderer), không phải nhiễm tải ngoài;
  không có bằng chứng nào cho thấy nới ngưỡng hay đổi luật — giữ ngưỡng 60 ms. Ghi để T10/parent theo dõi các đợt sau.
- **F-221-T4-8 — 3 process `find` CHƯA XÁC ĐỊNH CHỦ trong W1a (13,7/10,2/8,2% lúc 15:39:08Z).**
  Không khớp pid nào trong ps-before/after của att1 (vite T4 max 5,1%; hatch 14,0%). Các pid find (23166/23601/23717) sinh và chết TRONG cửa nên snapshot đầu/cuối không bắt được.
  Thời gian trùng với job của T2 (scan/hole-recheck — T2-221 có file holerecheck221-all.txt 13.225.042 B lúc 16:14Z; blind-scan lúc ~15:54Z)
  — gợi ý T2 là chủ, nhưng KHÔNG chứng minh được từ snapshot (cùng mẫu F-220-T4-8).
  Chỉ là quan sát — att1 đã VI PHẠM B2 bất kể nguồn (tải chính lúc spike: find + hatch + vite T4; probe T4 đã xong 20/20 lúc 15:39:05Z).
- **F-221-T4-9 — lag5 1 EVENT ở att1 (6 occ, lag max +14f) — lần đầu kể từ đợt 217.**
  Đợt 217: 1 event ở att1 khối đối chứng; đợt 218/219/220: 0 event cả 3 attempt. Event att1-221 (seq 179–182, M=[44], tBlend 61650–62193, 543 ms, presented 33→45, label 30→36) nằm trong khối đối chứng `skippedLatest=0` (6 occ ≥5f); khối chính `skippedLatest=1` của att1 vẫn 0 occ ≥5f (max 1f, n=144) — chuỗi labellag (b) 0 occ KHÔNG đứt. T4 ghi để T10/parent theo dõi (lag5 không nằm trong luật verdict yên — chỉ theo dõi).
- **F-221-T4-10 — poll test ghi sai hạn cắt trong log (chỉ chữ)** (xem §7).
- **F-221-T4-11 — T9-221 CHƯA ĐÓNG lúc T4 đóng (16:37Z); B2 #32 + live-check #40 xem LIMITS T9-221.**
- **F-221-P1-1 (P1 tự báo — T4 ghi lại, đề xuất TÍNH thành 1 vi phạm đợt 221, chờ T10 phán mức độ):**
  P1 chạy tsc (~60 s) + `vite build` (19,82 s) TRONG W1b (~15:53:23–~15:54:50Z). Gate 9a 15:53:18Z và 9b 15:53:23Z đều nhìn thấy marker W1-ACTIVE CÓ — nhưng lệnh exec nối gate-check với tsc/vite vô điều kiện nên việc nặng vẫn chạy. Cùng lỗi cấu trúc như F-220-P4-1 (kiểm gate, thấy cờ, vẫn chạy).
  Bằng chứng độc lập từ phía T4: 263 file `apps/web/dist/**` tạo 15:54:40–42Z trong W1b (quét mtime + birth-time — KHỚP từng giây với vite build của P1); T9 b2-spikes 0 spike trong W1b; sampler att2 load1 max 1,80 (không spike) — việc nặng của P1 KHÔNG làm nhiễu tải đo được của att2. P1 đã đính chính quy trình (tách lệnh gate-check khỏi việc nặng).
- **F-221-P2-3 (P2 tự báo — T4 ghi lại, chờ parent/T10 phán):**
  Cờ DECODE-MEASURING mở 1 lần trong lúc pan-a đang teardown (≤4,6 s, KHÔNG chạm mẫu đo nào). Đây là vi phạm luật cờ DECODE, KHÔNG phải cửa W1 — không tính vào chuỗi 0 vi phạm W1 (tiền lệ F-220-P4-1). P2 không tự kết luận, chờ T10 phán.
- **T5-221 tự báo 0 VI PHẠM** (xem §7 T5-221: 10 lần ghi đều kiểm gate trong cùng lệnh; 1 lần ghi bị gate chặn đúng trong W1a ~15:38Z, abort trước khi ghi).
  **P2-221 tự báo 0 VI PHẠM W1** (gate chặn đúng 2 lần W1 + 3 lần DECODE; lần ghi cuối trước W1a 15:35:30Z; LIMITS viết sau W1c đóng).
  **P1-221 tự báo 0 lần ghi nhẹ trong W1** (LIMITS/.done/paths viết sau W1c đóng + gate tươi 16:09:39Z); chỉ đọc trong W1 (windows.md + md5 lúc 15:55:43Z W1b, kiểm marker 15:59:34Z W1c — chỉ đọc, không ghi, không tải đo; tiền lệ F-220-T2-7).

### Hệ quả cho T10 / parent

- (a) **Yên #89 0/1 HỢP LỆ.** Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 6 (#84→#85→#86→#87→#88→#89). Ngân sách 3/3.
- (b) **P3' GIỮ 60 lượt; KHÔNG có sổ distinct-seq mới** (sổ att3-215 vẫn là cơ sở đợt 222); **chuỗi median GIỮ n=55 (mean 47,8818).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 att1 1 event MỚI (F-221-T4-9), att2/att3 0 event.
- (d) T9-221 cần xác nhận B2 #32 + live-check #40 + chuỗi birefnet; P3/P4/T8/T2-221 chưa đóng lúc T4 đóng.
- (e) Hệ quả F-214-T4-3 (i): KHÔNG áp dụng đợt này (không có attempt wedged — cả 3 attempt đều 20/20 exit 0).
- (f) **W1: đề xuất 1 VI PHẠM (F-221-P1-1 — P1 tự báo; chuỗi 0 vi phạm GIỮ 0)**; các mục KHÔNG tính / chờ phán xem §7/§8.
- (g) §14.2-220 trên đĩa là bản parent thật (40.370 B / `82e10b4b`) — T10-221 dùng bản này làm nguồn quyết. Bản này ỔN ĐỊNH qua mọi lần kiểm của T4 trong đợt (mở đợt, sau khi đóng cờ) — chỉ mtime đổi 15:58:25Z trong W1c (F-221-T4-3), nội dung không đổi.
- (h) Chuỗi 0 lượt hợp lệ lặp lại lần 6 — chân yên của FULL PASS đợt 221 KHÔNG ĐẠT.
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round221-t4/`):
  `poll-wait-t4-221.sh` (`15d8e83454109e8cd3bb2de5edd8fd83`),
  `run-attempt-221.sh` (`ba015650fa125c895a5808dd4b77352b`),
  `run-analyzers-221.sh` (`3ba3aed55e8df0caba1421f3641450e2`),
  `distinct-seq-221.py` (`c70416dde571a428ceb2ddb617039aa9`).
  KHÔNG stage: `stats-221.py`, `build-median-chain-221.py`, `median-chain-221.json`, `check-classb-t4.sh`, `t4-attempt-inner.sh`,
  `windows-watcher-221.sh`, `scan-windows-221.py` — file làm việc trong `hidden_files/round221-t4/` (`median-chain-221.json` là danh sách đầy đủ 55 median đã xác minh;
  sổ đề xuất att3-215 vẫn là cơ sở đợt 222). Không stage lại probe/b.json (byte-identical với đợt 220,
  md5 `4291e539ce1d330bd35ec7b3b6764f05` / `078938cf92d33016f8bd29e45bf129c6`); inner/check-classb chỉ đổi token 220→221.
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round221-t4.txt`.

## Phụ lục A — số liệu poll (stats-221.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 15:18:25Z, boot 372a7f0b; RAM 1.621 MB; load1<2 1/1, load5<2 1/1;
  gate0 T4-check-only=1 (cờ T5-221 chưa có — viết 15:22:11Z); lock không=1; dpkg 1.510→1.510. Blockers=0.
- **Instance 2 (poller thật):** 35 poll, 15:23:21–15:56:30Z, boot 372a7f0b;
  RAM min 907 max 6.324, ≥1024 31/35, 500–1023 4/35, <500 0/35; load1<2 15/35, load5<2 3/35, blockers>0 3, apt>0 0;
  gate0 T5=35; lock không=35; dpkg 1.510→1.510.
- **Tổng poll thật: 36;** RAM min 907 max 6.324; ≥1024 32/36; <500 0/36.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 4/36 (#1 test 15:18:25Z — T4-check-only; #19 15:37:03Z — mở W1a; #34 15:52:14Z — mở W1b; #35 15:56:30Z — mở W1c).

## Verdict (đóng cờ)

- **Yên #89: 0/1 HỢP LỆ (hết ngân sách 3/3).**
  Att1 (#164): 20/20 exit 0, median 97,0 ms, LOP B VI PHẠM (B1: load5 cuối 2,59; B2: load1 max 4,59).
  Att2 (#164): 20/20 exit 0, median 77,0 ms, LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì median >60).
  Att3 (#164): 20/20 exit 0, median 80,0 ms, LOP B VI PHẠM (B2: load1 max 4,94).
- Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 6 (#84→#85→#86→#87→#88→#89). P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean 47,8818 (gap 5 lượt lịch sử KHÔNG ĐỔI).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 att1 1 event MỚI (F-221-T4-9), att2/att3 0 event.
- W1: đề xuất 1 vi phạm (F-221-P1-1 — P1 tự báo tsc + vite build trong W1b; chuỗi 0 vi phạm GIỮ 0);
  F-221-T4-3 (aggregate-220 mtime trong W1c) + F-221-T4-4 (rewritten-1531Z.md sinh trong W1b): chờ parent/T10 phán (hai bản ghi mâu thuẫn về nguồn gốc — xem §8);
  F-221-T4-5 (vite-lock của chính T4 trong 3 cửa) + log daemon: T4 khuyến nghị không tính;
  T9/P3/P4/T8/T2-221 chưa đóng (B2 #32 + live-check #40 xem LIMITS T9-221).
- F-221-T4-1 ((p)-220 ghi sai boot #163 — thực tế #164; yên #89 đo hoàn toàn trên #164).
