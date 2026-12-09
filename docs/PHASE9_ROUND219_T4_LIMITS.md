# PHASE9_ROUND219_T4_LIMITS.md — T4 đợt 219 (yên #87 trên boot #161)

T4 đợt 219 — luồng YÊN: đo yên #87 + gate W1. Editing Core — Audio Mixer, đợt thứ 29 theo hướng mới.
Đợt 219 mở trên boot #160 (run 232); yên #87 đo HOÀN TOÀN trên boot #161 (xem §8 / F-219-T4-1).
Hạn cờ ~11:00Z, hạn cứng 11:35:51Z 30/11/2026. T4 đóng cờ 10:15Z.

## §1. Verdict — KHÔNG ĐẠT: yên #87 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #87: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách 3/3 đã dùng hết. Poller thoát 09:57:42Z (exit 11 — không còn lượt hợp lệ).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 4: #84 → #85 → #86 → #87.** Lần hợp lệ gần nhất: #83 (đợt 215, attempt3, median 53,0 ms).
- Att2 là attempt sạch tải duy nhất (LOP B ĐẠT 5/5) nhưng median vẫn 70,5 ms > 60 — mẫu median-cao-không-tải-ngoài (F-218-T4-11) TIẾP TỤC (xem F-219-T4-5).
- P3' GIỮ 60 lượt (§3). Chuỗi median GIỮ n=55, mean 47,8818 (§4). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 3 attempt (§4).
- Cây lúc đo: `apps/web/src/components/editor/preview.tsx` md5 `4ee77197` — không đổi suốt đợt, ổn định từ đợt 212; mọi poll đều `tree=YES`.
- **Chân yên của FULL PASS đợt 219: KHÔNG ĐẠT (0/1).**
- Live-check #38 / B2 #30 / chuỗi birefnet: T9-219 CHƯA ĐÓNG lúc T4 đóng — xem §5.

## §2. Ba attempt (cả 3 trên boot #161 — btime 09:13:45Z, boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4`)

| Attempt | Cửa W1 | JSON 20/20 → inner-end | Kết quả | Median tickCost | LOP B |
|---|---|---|---|---|---|
| att1 | W1a 09:35:57–09:39:42Z | 09:37:35Z → 09:39:39Z | 20/20, exit 0 | 71,0 ms (n=460; p90 95,0; max 148; min 30; hậu flip 70,5) | VI PHẠM (B1+B2) |
| att2 | W1b 09:42:32–09:46:13Z | 09:44:09Z → 09:46:12Z | 20/20, exit 0 | 70,5 ms (n=486; p90 92,5; max 184; min 31; hậu flip 69,0) | ĐẠT 5/5 |
| att3 | W1c 09:52:49–09:56:35Z | 09:54:28Z → 09:56:31Z | 20/20, exit 0 | 68,0 ms (n=528; p90 92,0; max 160; min 30; hậu flip 68,0) | VI PHẠM (B2) |

- **att1 (W1a, gate poll #54 09:35:53Z: load1 0,68, load5 1,89, RAM 1.148 MB, gate0=T5).**
  LOP B VI PHẠM: B1 load5 cuối 2,54 > 2,5; B2 load1 max 6,25 > 4 (sampler n=106, RAM min 821 MB, 31/106 mẫu <1.024); B3/B4/B5 ĐẠT (không reboot trong lúc đo; cây khớp; postboot PASS).
  JSON 2.586.661 B. Load1 trung bình theo pass: 1,54 (pass 1) → 6,25 (pass 20), TĂNG DẦN ĐỀU; median theo pass 54,0–84,0; r=+0,01/−0,16.
  Nguồn tải (đối chiếu B2, §5): chính probe T4 — WebKitWebProcess max 72,3%, MiniBrowser 30,1%; vite T4 (MainThread) max 7,3%; python3 pid 14096 29,0% một snapshot lúc 09:36:31Z — CHƯA XÁC ĐỊNH CHỦ (F-219-T4-8); KHÔNG có ffmpeg/chrome/node-test của luồng khác trong top spike.
  Wallbands median theo pass: 68,5–73,0. F6' ĐÓNG (100% pixel-verified, 67/67 + 221/221). Labellag (b) unique-match max 4f (n=134), 0 occ ≥5f. Lag5 0.
- **att2 (W1b, gate poll #58 09:42:28Z: load1 0,90, load5 1,95, RAM 1.644 MB, gate0=T5).**
  LOP B ĐẠT 5/5: sampler n=105, load1 max 2,05, RAM min 762 MB (42/105 mẫu <1.024), load5 cuối 1,34.
  **KHÔNG HỢP LỆ duy nhất vì median 70,5 > 60** (luật F-146-T4-1).
  JSON 2.684.490 B. Load1 trung bình theo pass: 0,93 (pass 1) → 0,35 (pass 15, thấp nhất) rồi 2,05 (pass 20); median theo pass 58,0–85,5; r=+0,43/+0,07.
  (c2) 1/1 COVERED — seq [303] (xem §3). Wallbands median theo pass: 63,0–73,5. F6' ĐÓNG (100%). Labellag (b) max 3f (n=166), 0 occ ≥5f. Lag5 0.
- **att3 (W1c, gate poll #66 09:52:45Z: load1 0,63, load5 1,84, RAM 1.722 MB, gate0=T5).**
  LOP B VI PHẠM: B1 ĐẠT (load5 cuối 2,09); B2 load1 max 4,60 > 4 (sampler n=106, RAM min 1.152 MB, 0 mẫu <1.024); B3/B4/B5 ĐẠT.
  JSON 2.839.436 B. Load1 trung bình theo pass: 1,97 (pass 1) → 4,60 (pass 17), TĂNG DẦN; median theo pass 60,0–80,0; r=−0,06/+0,12.
  Nguồn tải (đối chiếu B2, §5): chính probe T4 — WebKitWebProcess max 73,2%, MiniBrowser 29,1%; vite T4 (MainThread) max 9,0%.
  Wallbands median theo pass: 66,0–72,5. F6' ĐÓNG (100%). Labellag (b) max 3f (n=172), 0 occ ≥5f. Lag5 0.
- **F-219-T4-6 — probe lặng ~123–124 s cả 3 attempt** (JSON 20/20 → inner-end: att1 124 s, att2 123 s, att3 123 s). Lần thứ 7 mẫu này lặp theo đợt (F-213/214/215/216/217/218/219 — xem F-218-T4-10). Không có JSON mới sau 20/20 trong lúc probe lặng; inner-end đúng lịch (223–226 s sau mở cửa).
- KHÔNG attempt nào wedged (cả 3 đều 20/20, exit 0); hệ quả F-214-T4-3 (i) KHÔNG áp dụng đợt này.

## §3. (c2) + P3' — GIỮ 60 lượt

- **(c2): att1 0 seq; att2 1/1 COVERED seq [303]; att3 0 seq.**
- att2 (seq [303]): P1 YẾU (1/1, p=0,2949); P3-A1 YẾU (1/1, p=0,3299); P3' stall-based ĐẠT 1/1 (stall_truoc 6); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/367).
- **P3' GIỮ 60 lượt** (P1 259/264, P2 254/255, P3-A1 224/264, P3' 222/236 occ = 157/160 distinct-seq, P7 158/158).
  Sổ cơ sở vẫn là `distinct-seq-ledger-215-proposed-att3.json` (157/160). KHÔNG có sổ distinct-seq mới:
  sổ gốc as-of-204 KHÔNG sửa; sổ đề xuất att3-215 vẫn là cơ sở cho đợt 220.
- **F-219-T4-7 — seq [303] của att2 KHÔNG cộng vào sổ (fail-closed).** 303 CHƯA có trong sổ; nếu att2 hợp lệ thì đã cộng thành 158/161 (occ 223/237).
  Kiểm bằng `distinct-seq-219.py --ledger <sổ-215-proposed> --out-ledger /tmp/ds219-check.json` (would-be 158/161).
  Cùng mẫu seq [252] của att2-218 (vẫn CHƯA có trong sổ — không đổi).
  Lưu ý: một file `distinct-seq-ledger-219-proposed.json` sai-base (204-base, 152/155) đã bị tạo nhầm trong một lần chạy script và ĐÃ XÓA; sổ kiểm đúng là `/tmp/ds219-check.json`.

## §4. Chuỗi median + labellag / lag5

- **Chuỗi median ĐÃ XÁC MINH: n=55 lượt, mean 47,8818 (verified_core), min 39,0, max 60,0, 0 lượt vượt 60 — KHÔNG ĐỔI so với đợt 218.**
  Ghi chú hai mean: strict-valid 44 lượt có mean 47,8636; verified_core 55 lượt (44 strict-valid + 11 lượt kỷ P 128–138) có mean 47,8818 — hai con số khác nhau là đúng, không phải lệch. T4-218 ghi 47,8818 = verified_core (khớp file JSON đợt 218, byte-identical danh sách valid_medians).
  Danh sách đầy đủ trong `hidden_files/round219-t4/median-chain-219.json` (md5 `65b302dad35aaaed987c00a9578e77e2`;
  165 attempt quét (+3 so với 162 đợt 218); strict-valid 44; verified_core 55, mean 47,8818; entries đợt 219: att1 71,0 exit 0 lopb False invalid; att2 70,5 exit 0 lopb True invalid (median>60); att3 68,0 exit 0 lopb False invalid).
  Gap với 60 lượt P3' vẫn là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (đợt 141, 142 — cùng 2 lệch đã biết từ đợt 212; ledger `per_round.median_ms` là median HẬU FLIP — KHÔNG ĐỔI).
  Script `build-median-chain-219.py` (range tới đợt 219, 128–220).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match 0 occ ≥5f cả 3 attempt trong khối `skippedLatest=1`
  (att1 max 4f n=134; att2 max 3f n=166; att3 max 3f n=172).
  Khối đối chứng `skippedLatest=0` cũng 0 occ ≥5f cả 3 attempt (max 4f/4f/4f).
  T2-219 LIMITS không có mục labellag nên T4 chỉ ghi đề xuất (cùng mẫu đợt 216/217/218).
- **Lag5: 0 event cả 3 attempt.**

## §5. B2 + live-check — T9-219 CHƯA ĐÓNG (F-219-T4-10)

- **T9-219 CHƯA ĐÓNG lúc T4 đóng (10:15Z); T4 KHÔNG trích số B2/live-check — xem LIMITS T9-219.**
  Daemon T9-219 vẫn chạy lúc T4 đóng (b2watch pid 3651, sampler pid 3663, sampler-autotrigger pid 3655 — đều etime 59:00 lúc 10:15:17Z;
  `ram-sampler.log` mtime 10:14:19Z, vẫn ghi; `b2-spikes.log` mtime 09:57:12Z — spike cuối ~09:57Z, 340 header tổng).
- **Số liệu đối chiếu từ phía T4 (đếm lại từ spike header của T9, chỉ dùng làm đối chiếu):**
  Trong cửa: W1a 23 spike (max load1 6,25), W1b 0 spike (load1 max 2,05 dưới ngưỡng spike), W1c 19 spike (max load1 4,60)
  — max load1 KHỚP TỪNG SỐ với sampler T4 (6,25 / 2,05 / 4,60).
  `ram-sampler.log`: W1a 4 mẫu, W1b 3 mẫu, W1c 4 mẫu trong cửa (log daemon, miễn theo (p2)).
- Top process trong các cửa: W1a — WebKitWebProcess (probe T4, max 72,3%), MiniBrowser (probe T4, 30,1%),
  python3 29,0% (pid 14096, CHƯA XÁC ĐỊNH CHỦ — F-219-T4-8), hatch 18,1%, MainThread (vite T4, max 7,3%);
  W1b — 0 spike; W1c — WebKitWebProcess (probe T4, max 73,2%), MiniBrowser (29,1%), hatch 18,1%, MainThread (vite T4, max 9,0%).
  KHÔNG có ffmpeg/chrome/node-test của luồng khác trong top spike của bất kỳ cửa nào.
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet xem T9-219.
- P3/P4/T8-219 cũng CHƯA ĐÓNG lúc T4 đóng (xem §8 (d)).

## §6. GST / apt / postboot — boot #160 + #161

- **Boot #160** (btime 1796027231 = 08:27:11Z; boot_id `59b34880-d89a-4611-9c20-ac5851a73295`; chết 09:13:45Z, sống 2.794 s ≈ 46m34s):
  GST thư mục thật 269 plugin (kiểm 08:54Z — postboot check-only PASS). Replay #160: dpkg.log 1.510 dòng (đầy đủ, cache 174, lists 37);
  POSTBOOT #160 CÓ cờ (`round219-t56/POSTBOOT_PASS`, boot 59b34880, mtime 08:54Z). 0 attempt xong trên #160.
- **Boot #161** (btime 1796030025 = 09:13:45Z; boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4`):
  Replay #161 KHÔNG chạy — **REPAIR** (T56-219): dpkg.log 2 → 777 dòng, GST 0 → 269 (symlink vá tạm K1, ephemeral),
  cache 0 → 108, lists 3 → 75; POSTBOOT #161 CÓ cờ (poll #48 09:31:21Z gate0=T5; T56-219 tự kiểm byte-identical — xem LIMITS T56-219).
  **Caveat: cờ #161 là repair, KHÔNG phải replay-đầy-đủ** (T56 đề xuất chấp nhận VỚI caveat; verdict replay #161 thuộc T5-220).
  Gate0 att1/2/3 dùng cờ T5 chính. Trước đó gate0=khong-dat 21 poll (#27–#47, postboot_exit=1 vì thiếu GST — check-only FAIL đúng).
- dpkg.log: #160: 1.510 → 1.510 dòng (delta 0 trong mọi poll); #161: 2 → 777 dòng (repair); trong cửa attempt: 777 → 777, delta 0.
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0).
- node v24.22.1; npx vite chạy được (VITE v6.4.5) — như đợt 218.
- RAM (quan sát): instance 2 (boot #160) RAM avail 1.699–3.717 MB; instance 3 (boot #161) RAM avail 541–2.308 MB
  (min 541 MB poll #39 09:24:31Z — lúc DECODE session 2 + đầu #161; poll #36 816 MB; poll #61 891 MB; tất cả ngoài attempt).
  RAM min theo attempt: att1 821 MB → att2 762 MB → att3 1.152 MB (chuỗi E-247 xem T9-219; T4 chỉ quan sát).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

### Poll (stats-219.py — `hidden_files/round219-t4/poll-t4.log`)

- Tổng **67 poll thật** (1 preflight + 26 instance #160 + 40 instance #161), 08:54:03–09:52:45Z.
  RAM 541–3.717 MB (≥1024: 61/67; <500: 0/67); load1<2 21/67; load5<2 14/67; blockers>0 5 poll; apt>0 3 poll (repair #161);
  gate0 T5=45, T4-check-only=1, khong-dat=21; lock không=67; dpkg #160 1.510→1.510, #161 2→777.
- **Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 8/67** —
  #29 09:16:57Z + #30 09:17:42Z + #34 09:20:43Z + #35 09:21:28Z + #42 09:26:47Z (gate0 chưa đạt — chỉ bị chặn bởi gate0),
  #54 09:35:53Z (mở W1a), #58 09:42:28Z (mở W1b), #66 09:52:45Z (mở W1c).
- Chờ gate mở lần đầu: ~41m05s (poll #1 08:54:48Z → #54 09:35:53Z) — phần lớn chờ replay/repair #161 + cờ POSTBOOT #161
  (gate0 khong-dat 21 poll) + tải hạ; 5 poll gần-mở chỉ bị chặn bởi gate0 (#29/#30/#34/#35/#42) — xem F-219-T4-11.
- Chờ gate giữa att1 và att2: ~2m46s (W1a đóng 09:39:42Z → gate #58 09:42:28Z, poll #55–#58).
- Chờ gate giữa att2 và att3: ~6m32s (W1b đóng 09:46:13Z → gate #66 09:52:45Z, poll #59–#66) — chờ tải hạ (load5 3,07 → 1,84)
  + cờ DECODE session 3 (09:47–09:51Z).
- **F-219-T4-1 — runtime restart + reboot #160→#161 giết poller + watcher** (xem §8): poll #26 (09:13:42Z, boot #160) là poll cuối trước khi chết;
  poller respawn 09:15:26Z với `POLL_RESUME=26`; watcher-resume (base N=0 — 0 cửa đã xong lúc respawn).
  Không mất attempt (attempt-done 0/3 trên đĩa lúc respawn; 0 attempt xong trước reboot).

### Chồng lấn mtime trong cửa (phương pháp F-214-T4-4 + đối chiếu 2 phương pháp)

| Cửa | repo-1 (cả dist) | hidden_files (full-depth, trừ round219-t4) | Birth-time trong cửa (repo-1 + hidden_files) |
|---|---|---|---|
| W1a 09:35:57–09:39:42Z | **0 file** | **1 file** — `build-loop-log.md` 09:36:19Z (3.789.467 B) | 0 file |
| W1b 09:42:32–09:46:13Z | **0 file** | **0 file** | 0 file |
| W1c 09:52:49–09:56:35Z | **0 file** | **2 file** — `vite-lock-v2.log` 09:56:31Z (308.613 B) + `vite.lock.queue/cooldown-t4` 09:56:31Z (14 B) | 0 file |

- T9-method cross-check (trừ dist/): repo-1 0/0/0 — KHỚP T4 (vì T4 đã 0 cả khi gồm dist).
  276 file repo-1 có mtime trong 09:00–10:00Z (quét hoạt động bình thường — 0 trong cửa không phải do quét hỏng).
- Birth-time scan: 0 file TẠO trong bất kỳ cửa nào — không có file nào bị sót do mtime-final trôi.
- **Điểm mù quét mtime (F-214-T4-4 — LẶP LẠI):** `vite-lock-v2.log` append trong CẢ 3 cửa
  (RELEASED 09:39:39Z W1a + 09:46:12Z W1b + 09:56:31Z W1c) nhưng quét mtime chỉ thấy lần append cuối (W1c) — đối chiếu nội dung log (F-219-T4-4).
  Tương tự: `b2-spikes.log` (23/0/19 entry trong cửa), `ram-sampler.log` (4/3/4 mẫu), `replay-watch-219.log`
  (22 dòng poll trong 3 cửa, 0 dòng phi-poll — theo T56-219 §10) — đều là log daemon, MIỄN theo (p2).
- **Phán vi phạm: T4 ghi sự kiện, parent/T10 phán. Đề xuất đợt 219: 0 VI PHẠM NHẸ** —
  chuỗi 0 vi phạm 0 → 1 (đề xuất; tiền lệ đợt 179/185: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1).
  KHÔNG tính: F-219-T4-3 (build-loop-log W1a — file log, người viết điều phối/parent, miễn (p2)),
  F-219-T4-4 (vite-lock của chính T4 trong cả 3 cửa — bookkeeping khóa đo, miễn theo tiền lệ F-218-T4-15(a)/F-215-T4-6),
  F-219-T2-1/T2-2 (T2 tự báo — 0 chồng lấn cửa / chỉ-đọc nhẹ, xem §8),
  P3 session 3 (việc nặng chạy sau khi W1b đóng, xem F-219-T4-2).

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết:** aggregate-218 BẢN PARENT 74.792 B / md5 `0828a1a3` (kiểm trên đĩa lúc mở đợt 08:45Z — KHỚP;
  kiểm lại 09:22Z sau reboot: không đổi). KHÔNG dùng bản T10-218b (59.777 B / `15df5f81`, §14.2 trống).
  Các quyết liên quan T4: (r) T4-219 yên #87 trên #159 — **boot thực tế #160 rồi #161** (xem F-219-T4-1);
  (m) P3' 60, median n=55 mean 47,8818; (p1) 6 vi phạm nhẹ đợt 218; (p2) evidence/log miễn; (o2) luật cờ DECODE-MEASURING.
  (r)-218 ghi "trên boot #159" là SAI (viết trước reboot 08:27:11Z) — đợt 219 mở run 232 trên #160, yên #87 đo hoàn toàn trên #161.
- **F-219-T4-1 — runtime restart + reboot #160→#161 giết poller + watcher (09:13:45Z).**
  Boot #160 chết 09:13:45Z (sống 08:27:11Z → 09:13:45Z = 2.794 s). Boot #161 mới: btime 1796030025 = 09:13:45Z,
  boot_id `c40214ca-b37a-4ff1-a82c-7b526b843ea4` (parent tự kiểm độc lập 09:22Z; T4 kiểm trên đĩa 09:23:30Z — khớp).
  Poller + watcher chết cùng reboot (mẫu F-218-T4-1); respawn 09:15:26Z: watcher pid 3205, poller `POLL_RESUME=26` pid 3255.
  Không có vite.lock / W1-ACTIVE / DECODE-MEASURING stale sau reboot. 0 attempt xong trước reboot; không cửa nào mở lúc reboot.
  Phát hiện reboot qua btime/boot_id đổi + khoảng trống poll (poll #26 09:13:42Z → #27 09:15:26Z), KHÔNG qua dòng REBOOT của script (poller cũ chết cùng reboot).
- **F-219-T4-2 — 5 phiên DECODE-MEASURING trong đợt (luật (o2)-218 hoạt động).**
  S1: 08:58:23Z (T2) → vắng-by 09:00:52Z (poll #9=0; #8=1 lúc 09:00:06Z).
  S1b: ~09:01:37Z (#10=1) → vắng-by 09:06:55Z (#17=0; T2 kiểm ABSENT 09:07:17Z; P1 gỡ 09:07:48Z; T5.done: có 08:59:49Z, gỡ 09:07:58Z).
  S2: 09:21:46Z (T2) → ~09:25Z (T2: gỡ ~09:25Z; poll #41=0 lúc 09:26:02Z).
  S2b: ~09:26Z (T2: CÓ lại 09:26Z; #43=1 lúc 09:27:32Z) → gỡ 09:31:05Z (T2; #48=0 lúc 09:31:21Z).
  S3: hoạt động đầu tiên quan sát 09:46:19Z (sampler run-c của P3) → vắng-by 09:51:15Z (#64=0; cờ=1 tại #59 09:47:27Z – #63 09:48:12Z).
  Cờ S3 có thể đã đặt trong vài giây cuối W1b nhưng việc nặng (run c của P3) chạy SAU khi W1b đóng 09:46:13Z
  (file đầu ra run-c 09:49–09:52; 0 file P3 trong W1b; load1 max W1b 2,05; 0 spike) — giây đặt cờ chính xác không quan sát được
  (file cờ đã xóa; P3-219 chưa đóng) — T10 đối chiếu LIMITS P3-219.
  Poller giữ gate đóng đúng khi cờ hiện (decode-flag=1 tại poll #6–8, #10–16, #36–40, #43–47, #59–63).
  P1 ghi 1 lần DECODE deferral đúng 09:01–09:07:48Z; P2 cũng deferral (xem LIMITS P1/P2-219).
- **F-219-T4-3 — build-loop-log.md append 09:36:19Z trong W1a** (3.789.467 B; mục đóng cờ T2-219; T2 LIMITS đóng 09:34:15Z).
  File log, người viết là điều phối/parent (KHÔNG phải luồng build; T2 LIMITS không ghi build-loop-log trong danh sách file của mình) — MIỄN theo (p2).
  T4 đề xuất KHÔNG tính.
- **F-219-T4-4 — khóa vite của CHÍNH T4 RELEASED trong CẢ 3 cửa** (bằng chứng nội dung, quét mtime chỉ bắt được W1c):
  W1a RELEASED 09:39:39Z (giữ 226 s), W1b RELEASED 09:46:12Z (giữ 223 s), W1c RELEASED 09:56:31Z (giữ 225 s);
  TICKET+ACQUIRED mỗi lần NGAY TRƯỚC khi cửa mở (09:35:53Z, 09:42:29Z, 09:52:46Z — ngoài cửa).
  Bookkeeping khóa của chính người đo — MIỄN theo tiền lệ F-218-T4-15(a)/F-215-T4-6. T4 đề xuất KHÔNG tính.
- **F-219-T4-5 — median cao dù LOP B sạch (att2: LOP B ĐẠT 5/5 nhưng median 70,5 ms).**
  Mẫu F-218-T4-11 TIẾP TỤC: median 68,0–71,0 cả 3 attempt, không attempt nào ≤60, dù att2 sạch tải ngoài
  (load1 max 2,05; 0 spike B2 trong cửa). Median theo pass att2: 58,0–85,5 (không pass nào <58).
  Chuỗi 0 lượt hợp lệ lặp lại lần thứ 4 (#84→#85→#86→#87).
- **F-219-T4-6 — probe lặng ~123–124 s cả 3 attempt** (xem §2; lần thứ 7 mẫu này lặp theo đợt).
- **F-219-T4-7 — seq [303] của att2 KHÔNG cộng vào sổ distinct-seq (fail-closed)** (xem §3).
- **F-219-T4-8 — python3 pid 14096 29,0% một snapshot trong W1a (09:36:31Z), CHƯA XÁC ĐỊNH CHỦ.**
  Không khớp pid nào trong ps-before/after của att1 (T9 sampler-autotrigger pid 3655; T56 waiter pid 12930; shell respawn của T4 pid 3203/3253).
  Chỉ là quan sát một snapshot — att1 đã VI PHẠM B1+B2 bất kể nguồn (tải chính là probe T4: WebKit 72,3% + MiniBrowser 30,1%).
- **F-219-T4-9 — W1b 0 spike B2 + spike trở lại NGAY SAU khi cửa đóng.**
  0 spike trong W1b (load1 max 2,05 dưới ngưỡng); 6 match crude-grep lúc 09:46:31–09:46:58Z (load1 3,83–5,86) — ĐỀU SAU khi W1b đóng 09:46:13Z.
  Các luồng khác tiếp tục việc nặng ngay sau khi cửa đóng — KHÔNG phải vi phạm (ngoài cửa), nhưng cho thấy áp lực tải.
- **F-219-T4-10 — T9/P3/P4/T8-219 CHƯA ĐÓNG lúc T4 đóng (10:15Z).**
  B2 #30 + live-check #38 + chuỗi birefnet (T9), J15/sampler v2 (P3), N2a/drift (P4), harness 6/6 + 84l10 + 86n2-P1 (T8)
  — T10 lấy từ LIMITS của họ, không từ báo cáo này.
- **F-219-T4-11 — chờ gate 41 phút vì repair #161.**
  5 poll gần-mở (#29/#30/#34/#35/#42) chỉ bị chặn bởi gate0 (chờ cờ POSTBOOT #161); gate mở lần đầu lúc poll #54 09:35:53Z.
- **F-219-T4-12 — RAM 541 MB poll #39 (09:24:31Z) — thấp nhất đợt, ngoài attempt** (lúc DECODE session 2 + đầu #161).
- **F-219-T2-1 / F-219-T2-2 (T2 tự báo — T4 ghi lại, đề xuất KHÔNG tính thành vi phạm W1 đợt 219):**
  F-219-T2-1: T2 ghi patch 08:50–08:56Z không kiểm gate cùng lệnh — 0 cửa W1 nào tồn tại lúc đó (cửa đầu mở 09:35:57Z), 0 chồng lấn.
  F-219-T2-2: job m56 của T2 chồng cờ DECODE 08:58:23–09:00:12Z — chỉ-đọc `find` metadata, việc nhẹ, không phải việc nặng theo (o2).
  Parent/T10 phán cuối (tiền lệ (p1)-218: chỉ tính sự kiện trong cửa).

### Hệ quả cho T10 / parent

- (a) **Yên #87 0/1 HỢP LỆ.** Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 4 (#84→#85→#86→#87). Ngân sách 3/3.
- (b) **P3' GIỮ 60 lượt; KHÔNG có sổ distinct-seq mới** (sổ att3-215 vẫn là cơ sở đợt 220); **chuỗi median GIỮ n=55 (mean 47,8818).**
- (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 3 attempt.
- (d) T9-219 cần xác nhận B2 #30 + live-check #38 + chuỗi birefnet; P3/P4/T8-219 chưa đóng lúc T4 đóng.
- (e) Hệ quả F-214-T4-3 (i): KHÔNG áp dụng đợt này (không attempt wedged; cả 3 exit 0).
- (f) **W1: đề xuất 0 VI PHẠM NHẸ** (chuỗi 0 vi phạm 0 → 1, đề xuất); các mục KHÔNG tính xem §7/§8.
- (g) §14.2-218 trên đĩa là bản parent thật (74.792 B / `0828a1a3`) — T10-219 dùng bản này làm nguồn quyết.
- (h) Chuỗi 0 lượt hợp lệ lặp lại lần 4 — chân yên của FULL PASS đợt 219 KHÔNG ĐẠT.
- Script đã stage (md5 khớp bản làm việc trong `hidden_files/round219-t4/`):
  `poll-wait-t4-219.sh` (`eb13f90da0a118f38bdaa0787796735b`),
  `run-attempt-219.sh` (`32e7e70b81c156184d1ee20d9db95776`),
  `run-analyzers-219.sh` (`979deac43dc1d5d9e9adc037c20e5e98`),
  `distinct-seq-219.py` (`6dae39212cf60b599b1dcef9b4778bcc`).
  KHÔNG stage: `stats-219.py`, `build-median-chain-219.py`, `median-chain-219.json`, `check-classb-t4.sh`, `t4-attempt-inner.sh`,
  `windows-watcher-219*.sh` — file làm việc trong `hidden_files/round219-t4/` (`median-chain-219.json` là danh sách đầy đủ 55 median đã xác minh;
  sổ đề xuất att3-215 vẫn là cơ sở đợt 220). Không stage lại probe/inner/check-classb/`b.json` (byte-identical với đợt 218,
  trừ đổi số đợt trong inner — inner đổi `round218-*` → `round219-*`).
  File paths xem `~/workspace/repo-1-push/paths-loop/phase9-round219-t4.txt`.

## Phụ lục A — số liệu poll (stats-219.py)

- **Instance 1-test (POLL_TEST=1):** 1 poll, 08:54:03Z, boot 59b34880; RAM 1.975 MB; load1<2 0/1, load5<2 0/1;
  gate0 T4-check-only=1; lock không=1; dpkg 1.510→1.510. Blockers=1 (vite preview :5193 của P2 — đúng, P2 đang chạy preview lúc đó).
- **Instance 2 (poller thật, lần chạy đầu):** 26 poll, 08:54:48–09:13:42Z, boot 59b34880;
  RAM min 1.699 max 3.717, ≥1024 26/26; load1<2 1/26, load5<2 0/26, blockers>0 4, apt>0 0;
  gate0 T5=26; lock không=26; dpkg 1.510→1.510.
- **Instance 3 (poller respawn sau runtime restart + reboot, POLL_RESUME=26):** 40 poll, 09:15:26–09:52:45Z, boot c40214ca;
  RAM min 541 max 2.308, ≥1024 34/40, 500–1023 6/40, <500 0/40; load1<2 20/40, load5<2 14/40, blockers>0 0, apt>0 3 (repair #161);
  gate0 T5=19, khong-dat=21; lock không=40; dpkg 2→777.
- **Tổng poll thật: 67;** RAM min 541 max 3.717; ≥1024 61/67; <500 0/67.
  Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: 8/67 (#29 09:16:57Z + #30 09:17:42Z + #34 09:20:43Z + #35 09:21:28Z + #42 09:26:47Z — gate0 chưa đạt;
  #54 09:35:53Z — mở W1a; #58 09:42:28Z — mở W1b; #66 09:52:45Z — mở W1c).

## Verdict (đóng cờ)

- **Yên #87: 0/1 HỢP LỆ (hết ngân sách 3/3).**
  Att1 (#161): 20/20 exit 0, median 71,0 ms, LOP B VI PHẠM (B1+B2).
  Att2 (#161): 20/20 exit 0, median 70,5 ms, LOP B ĐẠT 5/5 (KHÔNG hợp lệ vì median >60).
  Att3 (#161): 20/20 exit 0, median 68,0 ms, LOP B VI PHẠM (B2).
- Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 4 (#84→#85→#86→#87). P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean 47,8818 (gap 5 lượt lịch sử KHÔNG ĐỔI).
  Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 3 attempt.
- W1: đề xuất 0 vi phạm nhẹ (chuỗi 0 vi phạm 0 → 1, đề xuất);
  F-219-T4-3 (build-loop-log W1a) + F-219-T4-4 (vite-lock của chính T4 trong 3 cửa) + F-219-T2-1/T2-2 + P3 session 3: T4 khuyến nghị không tính;
  T9/P3/P4/T8-219 chưa đóng (B2 #30 + live-check #38 xem LIMITS T9-219).
- F-219-T4-1 (runtime restart + reboot #160→#161 giết poller + watcher, respawn, không mất attempt; yên #87 đo hoàn toàn trên #161).
