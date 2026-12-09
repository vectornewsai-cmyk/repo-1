# T4 đợt 209 — Đo yên #77 + live-check #28 (LIMITS)

Đợt thứ 19 theo hướng mới (Editing Core — preview/render parity). Boot đo
`f2fe36c3` (#143 ỨNG VIÊN, btime 20:23:34Z, epoch 1795897414; reboot SAU khi
T7/T9-208 đóng, TRƯỚC khi T10-208 đóng — F-208-T10-14). Cây đo
`apps/web/src/preview.tsx` md5 `ccaf93b2`, 0 lần đổi cả đợt. Probe exit=0,
20/20, webkit 27.2 cả 3 attempt. JSON đã có (att1 2.397.387 B; att2 2.600.509 B;
att3 1.891.870 B). Poller 20:59:36–21:47:47Z, 48 poll thật (1 test + 47;
instance duy nhất, boot f2fe36c3): RAM 1.430–6.410 MB, ≥1024 MB: 48/48,
<500 MB: 0/48; load1<2: 12/47, load5<2: 3/47; gate0 T5=33, khong-dat=14;
apt>0: 14 poll; dpkg 2→777; blockers>0: 1 poll (#14, 1 blocker comm-based,
legacy 4, snapshot đã lưu). Cửa mở 3 lần: poll #45, #46, #47. Ngân sách dùng
3/3; poller thoát 21:47:47Z.

## §1. Kết luận (đề xuất — parent/T10 phán)

- **Yên #77: 0/3 HỢP LỆ — đợt thứ 5 liên tiếp 0 lượt hợp lệ
  (#73→#74→#75→#76→#77). Chuỗi GIỮ 0 (đề xuất).**
- **Live-check #28: KHÔNG ĐẠT (đề xuất) — chuỗi live ĐẠT GIỮ 0.** Không có cửa
  sổ hợp lệ (att1/att2 tickCost, att3 B1/B2 + tickCost).
- **B2 dữ kiện #21: 2/2/44 spike** (b2watch T9, cadence 2 s, spike = load1
  ≥ 3,0; tổng 280 spike trên boot f2fe36c3, đầu 21:01:52Z, cuối 21:47:13Z).
- **P3' cộng dồn KHÔNG ĐỔI — 57 lượt** (xem §3).
- **0 vi phạm phía T4** (không file T4 nào trong cửa sổ; windows.md cập nhật
  SAU khi cửa đóng). Các chồng lấn W1 khác xem §6 — parent phán.
- **FIRE thật đầu tiên của autotrigger-live: 21:14:57Z, NGOÀI cửa sổ** (xem
  §5) — output 185 B, 0 stream; T9-209 verify end-to-end.

## §2. Ba attempt #77 (mốc giờ NGOÀI = lúc attempt-done / xóa W1-ACTIVE,
theo F-208-T10-12; inner-end trong ngoặc, chỉ tham chiếu)

| | W1a / att1 | W1b / att2 | W1c / att3 |
|---|---|---|---|
| Mở → inner-end → đóng NGOÀI | 21:33:04Z → 21:36:44Z → 21:36:47Z | 21:37:30Z → 21:41:11Z → 21:41:15Z | 21:42:28Z → 21:46:42Z → 21:46:47Z |
| tickCost median (n) | 79,0 ms (n=433; p90 101,0; max 194; min 32; hậu flip+2000ms 80,0) | 74,0 ms (n=467; p90 98,0; max 183; hậu flip 74,5) | 118,0 ms (n=318; p90 199,0; max 287; hậu flip 162,0) |
| B | 5/5 ĐẠT | 5/5 ĐẠT | B1 VI PHẠM (load5 cuối 4,63) + B2 VI PHẠM; B3/B4/B5 ĐẠT (RAM min 2.356 MB; dpkg 0) |
| Hợp lệ? | KHÔNG — tickCost > 60 (cổng F-146-T4-1) | KHÔNG — tickCost > 60 | KHÔNG — tickCost + B1/B2 |
| (c2) | 0 | 0 | 3/3 covered, seq [96, 111, 206] (quan sát, §3) |
| Labellag (b) 0 occ ≥5f | n=126, max 0f | n=136, max 0f | n=120, max 0f |
| Perpass pass 20 | median 74,0 ms, load1 mean 3,08 | median 88,0 ms, load1 mean 2,51 | median 148,0 ms, load1 mean 11,64 (r=0,73 với median — chỉ mô tả) |

B chi tiết att1/att2: B2 sampler T4 load1_max 3,13 / 3,27 ≤ 4; load5 cuối
1,84 / 1,68; RAM min 3.354 / 3.604 MB; dpkg delta 0. Att3: sampler T4
load1_max 11,77. (c2) att1/att2 = 0 nên không cộng dồn.

## §3. (c2) att3 — quan sát, KHÔNG cộng dồn (không có lượt hợp lệ)

- P1 YẾU 3/3 (p=0,0167 ≥ 0,01, n=3 — analyzer in "SAI" theo DEF §3 vì
  không đạt bar p<0,01; T4 dùng từ YẾU như đợt 208).
- P3-A1 3/3 (p=0,0787; **n=3 < 4 → CHƯA KẾT LUẬN theo DEF §5**, dù
  analyzer in "SAI").
- **P3' ĐẠT 3/3** (stall trước 5, 7, 6).
- **P7 ĐÚNG** (0 entry trễ ≥+1f; đối chứng 0/227; F6' ĐÓNG — skipLatest
  pixel-verified).
- File đề xuất: `round209-t4/distinct-seq-ledger-209-proposed-att3.json` —
  distinct 151/154 → 154/157, occ 211/225 → 214/228 (cả 3 seq đều mới theo
  `seen_c2` của script; grep thô thấy "96"/"111" ở các trường khác của
  ledger — per_round history — không phải `seen_c2`).
- **P3' cộng dồn KHÔNG ĐỔI — 57 lượt:** P1 249/253, P2 244/244, P3-A1
  213/253, P3' 211/225 occ = 151/154 distinct-seq, P7 147/147; sổ
  as-of-206 md5 290cd88c KHÔNG ĐỔI. Chuỗi median tickCost 57 lượt: n=57,
  mean 47,7, min 39,0, max 60,0, 0 lượt vượt 60.

## §4. Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất) + F-209-T4-3

- Labellag.py (b) unique-match 0 occ ≥5f cả 3 attempt (att1 n=126, att2
  n=136, att3 n=120, max 0f).
- **NHƯNG lag5.py att3 có 2 occurrence lag +9f trong 1 event** (seq 111
  tBlend 58206 + seq 112 tBlend 58430, cùng M=31, label 22, 224 ms) — lần
  đầu có event lag5 kể từ ít nhất #74 (đợt 208: 0 occ cả 3 attempt). Event
  trùng (c2) seq 111 và trùng thời điểm tải vọt trong att3 (~21:43:26Z,
  spike b2watch bắt đầu 21:43:00Z). Đây là **F-209-T4-3** (mới).
- Lưu ý phương pháp: lag5 đo lag theo frame pixel-thật (M), labellag (a)
  đo theo frame khớp gần nhất (có thể là chính label khi alias) nên hai
  analyzer khác nhau khi strip mơ hồ — ghi rõ cả hai số, không gộp.

## §5. B2 #21 + live-check #28 + FIRE đầu tiên

- B2 (b2watch T9, cadence 2 s): W1a **2 spike** (21:34:41Z, 21:34:46Z; max
  3,13) / W1b **2 spike** (21:39:16Z, 21:39:21Z; max 3,27) / W1c **44 spike**
  (21:43:00–21:46:43Z, cách nhau ~5 s; max 11,77; vọt đơn điệu 3,46→11,77).
  Trước W1a: 226 spike; sau W1c tới 21:50Z: 6 spike.
- Sampler T9 (cadence 60 s) — nhãn đúng sau khi sửa F-208-T9-5 (ghi riêng
  3 số, không dùng nhãn chung "Sampler load1_max"): chính — W1a **2,88**
  (n=3; vals 0,58/2,88/1,37), W1b **2,35** (n=4), W1c **11,55** (n=4; vals
  2,27/8,32/11,55/7,12); live — W1a **2,09** (n=4), W1b **2,77** (n=3),
  W1c **9,84** (n=5). Sampler T4 trong attempt: 3,13 / 3,27 / 11,77
  (n=106/107/119). Lưu ý: classb B2 dùng ngưỡng sampler T4 ≤ 4
  (check-classb-t4.sh dòng 84), khác với đếm spike b2watch ≥ 3,0 — hai số
  khác nhau là đúng thiết kế, ghi riêng.
- **Live-check #28: KHÔNG ĐẠT (đề xuất).** Auto-trigger live: **0 FIRE
  trong cả 3 cửa** (mọi mẫu trigger=watch, consec=0).
- **1 FIRE thật NGOÀI cửa sổ: 21:14:57Z**, avail=6.480.748 (≥ guard
  6.291.456), consec=2, FIRE-EXEC chạy bgremove.py (clip1.mp4 →
  `autotrigger-live/birefnet-out.mov`) — **lần FIRE thật đầu tiên** (đợt
  208: 0 FIRE / 2.328 mẫu từ 03:14Z 25/11). Output chỉ **185 B, QuickTime
  container, 0 stream, duration N/A** (ffprobe: nb_streams=0, encoder
  Lavf62.12.102) — file rỗng về mặt media; T9-209 cần verify end-to-end
  xem bgremove chạy xong hay lỗi. FIRE xong ~21:17Z (flag + out.mov mtime
  21:17), trước W1a 21:33:04Z 16 phút nên không ảnh hưởng đo.

## §6. Chồng lấn W1 (quét mtime toàn hidden_files + repo-1/hidden_files,
loại round209-t4; append daemon kiểm bằng nội dung; chi tiết windows.md)

- **W1a (21:33:04–21:36:47Z) — 1 file:** `round209-p3/watcher209.out`
  21:33:23Z (89 B, log kiểm W1-ACTIVE — P3 kiểm, cùng lớp log kiểm tra tuân
  thủ đã phán KHÔNG VI PHẠM ở (p)-207) + daemon append (b2-spikes ×2,
  sampler T9 chính/live).
- **W1b (21:37:30–21:41:15Z) — 2 file:**
  `round209-p3/wait-load1-run-normal-retry.sh` 21:39:04Z (P3 TẠO script chờ
  tải rồi chạy pass normal — cùng mẫu `run-normal-after-w1.sh` đợt 208, đã
  phán GHI NHẬN/KHÔNG TÍNH vi phạm ở (p)-208; script chờ load1 < 1,2 VÀ
  load5 < 2,0 giữ 3 lần poll 15 s rồi chạy pass normal 90 s, tối đa 3 lần
  thử probe) + `round209-p3/watcher209-retry.out` 21:39:11Z (0 B, log kiểm
  W1) + daemon append.
- **W1c (21:42:28–21:46:47Z) — 4 file:** `build-loop-log.md` 21:42:41Z (T2
  append mục bổ sung) + **`round209-t2.done` 21:42:41Z** (T2 APPEND .done
  TRONG W1c, 13 s sau khi cửa mở — lặp đúng mẫu F-208-T4-2;
  **F-209-T4-4**, parent phán. Lưu ý: .done gốc T2 viết 21:32Z TRƯỚC W1a —
  hợp lệ; chỉ lần append 21:42:41Z nằm trong W1c. T2 LIMITS append
  21:42:22Z TRƯỚC khi W1c mở 21:42:28Z — ngoài cửa. T2 tự báo đã kiểm
  tươi W1-ACTIVE vắng trước khi ghi — mtime 21:42:41Z nằm trong W1c cho
  thấy có khoảng trống check-then-write) +
  `round209-t10/t10-209-count.py` + `t10-209-xcheck.sh` 21:42:56Z (T10 tạo
  script đếm trong W1c, 28 s sau khi cửa mở — parent phán; T10 chưa đóng
  .done lúc đó) + daemon append (b2-spikes ×44, sampler).
- **T8 waiter: 0 dòng trong W1** (poll 21:32:08Z trước W1a 56 s; 21:37:08Z
  giữa W1a–W1b; 21:42:08Z trước W1c 20 s; 21:47:08Z sau W1c 21 s; log
  `repo-1/hidden_files/round209-t8/smoke/wait-t4-t5.log`, poll ~60 s,
  GATE-NOT-YET suốt vì t4=0). **T8 KHÔNG VI PHẠM.**
- **T9 daemon:** append b2-spikes.log + sampler chính/live trong cả 3 W1
  là daemon đo lường đứng — theo (p)-200/(p)-204..207 KHÔNG VI PHẠM.
  **T56: 0 chồng lấn** (POSTBOOT_PASS f2fe36c3 ghi 21:10:00Z, TRƯỚC marker
  đầu 21:33:04Z; dpkg delta 0 cả 3 cửa sổ; apt=0 ở cả 3 poll mở cửa).
- **0 file round208-* nào bị sửa trong cả 3 W1** (kiểm inner-end).
- Caveat mtime: `vite-lock-v2.log` mtime 21:46:47Z = đúng giây W1c đóng —
  nội dung đuôi log cho thấy đó là lệnh RELEASE lock của chính T4 lúc
  attempt kết thúc (TICKET 21:42:28Z / ACQUIRED 21:42:29Z / RELEASED
  21:46:47Z, hold_s=257); ghi nhận giới hạn phương pháp như đợt 208.
  Tương tự, probe-209-longA-normal.log của P3 có dòng KET LUAN ghi
  21:46:47Z (giây đóng cửa) — probe chờ W1 đóng mới ghi JSON (guard làm
  việc đúng thiết kế); mtime file (21:57:26Z) không thấy lần ghi này.
- **P3 longA TRONG W1c (chưa đặt số — parent phán):** Chrome longA (pid
  242857, profile `/tmp/round209-p3-profile-longA-300s-gop300-720p-normal`,
  port 9392) có mặt trong ps-before att3 (15 dòng chrome/longA) VÀ
  ps-after att3 (16 dòng) — còn sống suốt W1c. P3 bắt đầu pass normal
  21:41:26Z (sau att2 21:41:15Z, trước W1c 21:42:28Z — 62 s vào pass 90 s
  thì W1c mở); probe ghi "W1-ACTIVE xuat hien giua pass — kill hog, dung
  ghi" 21:42:29Z (1 s sau khi cửa mở) nhưng Chrome KHÔNG chết; tải vọt
  đơn điệu 3,46→11,77 trong W1c (b2watch 21:43:00–21:46:43Z). P3 không ghi
  JSON trong W1 (wroteDuringW1=false; JSON ghi 21:46:47Z, giây đóng cửa).
  Pass normal lần 2 chạy lại 21:54:39Z, xong 21:56:27Z (exit 0, records
  2470). P3 tự báo trong .done 22:03:52Z: "W1: 0 vi phạm (2 lần guard chặn
  đúng)" — T4 ghi lại nguyên văn, KHÔNG tự kết luận thay parent.

## §7. F-numbers đợt 209 (T4)

- **F-209-T4-1:** aggregate 206/207/208 bị viết lại sau khi parent đóng
  (208 lột §14.2 20:50:02Z về bản T10 44.047 B; 207 viết lại 20:48:41Z
  thành 99.885 B c64b5af8; 206 đổi 20:41:10Z) — T4 đính chính độc lập;
  parent đã khôi phục + kiểm md5 (chi tiết
  `round209-parent-close/attack-2048Z.md`). Dùng md5 THẬT (xem §8), KHÔNG
  trích các bản giả.
- **F-209-T4-2:** `stats-209.py` dòng 90–91 in CỨNG (hardcoded) dòng cộng
  dồn "56 luot hop le: P1 243/247 P2 238/238 P3-A1 207/247 P3' 205/219 occ
  = 148/151 P7 141/141" — stale, giống hệt `stats-208-output.txt` (đợt
  208 T4 cũng đã ghi chú "KHONG phai output script"). Không dùng số này;
  dùng tally đứng 57 lượt (§3).
- **F-209-T4-3:** lag5 att3 2 occ lag +9f / 1 event (seq 111/112, M=31) —
  lần đầu kể từ ít nhất #74; trùng (c2) seq 111 + tải vọt att3 (§4).
- **F-209-T4-4:** T2.done ghi TRONG W1c (21:42:41Z) — lặp mẫu F-208-T4-2;
  parent phán (§6).
- Chưa đặt số (ghi vào đây, parent phán): P3 chạy Chrome longA nặng TRONG
  W1c gây B1/B2 vi phạm att3 (§6); T10 tạo script đếm trong W1c
  (21:42:56Z); P3 tạo script chờ-tải trong W1b (21:39:04Z).

## §8. Điều kiện đo + nguồn quyết

- POSTBOOT #143 **CÓ** (T56-209 viết cờ 21:10:00Z sau repair sớm; postboot
  exit=0, dpkg 777, cache 108, lists 75). Gate0 dùng T5 từ poll #15 trở
  đi. Trước đó check-only T4 FAIL (thiếu 11 package, apt replay đang chạy;
  dpkg 2 dòng, đóng băng từ 20:24:30Z tới ~21:09Z).
- T8-209 selfcheck 21:04Z trên #143: lib hệ thống 6/6 THIẾU; thư mục GST
  hệ thống là **SYMLINK → debroot gstreamer-1.0 (269 file.so)**, tạo
  20:57Z (khác #141 đợt 207 lúc O8 chạy: thư mục KHÔNG tồn tại) — theo
  dõi S1. Fixture rebuild khớp đợt 125 (hevc ba0c7c62, i7 f05daed8, h-30s
  fbaa3d1a, g-4s a1fb8549). Balloon lúc selfcheck 3.296.620 kB, avail
  2.785 MB.
- Preflight sạch (10/10 analyzer, bash -n OK ×5, py_compile OK, media có
  mặt, không vite.lock, không attempt-done, deadline epoch 1795905000 =
  22:30:00Z, flag 23:00Z epoch 1795906800, hard 23:35:51Z epoch 1795908951).
  Copy-forward 208→209 xong, 0 lỗi neo (md5 khớp 208: b.json 078938cf,
  probe 4291e539, vite-t4-temp e3e874e1, ledger as-of-206 290cd88c, tree
  ccaf93b2). Test poll POLL_TEST=1 exit 7 đúng thiết kế (20:59:26Z).
- W1-ACTIVE tạo/xóa đúng cả 3 attempt, kiểm lúc đóng cả hai đường
  (`hidden_files/round209-t4/W1-ACTIVE`, KHÔNG phải `~/workspace/repo-1/
  W1-ACTIVE` — kiểm CẢ HAI đường trước mọi việc nặng + lúc đóng, theo quy
  tắc đứng (p)-204).
- **Nguồn quyết duy nhất: aggregate 208 THẬT** — 52.639 B, md5 **c9bf886d**
  (§14.2 parent 26 quyết (a)–(t), SẠCH lần thứ mười hai; (q) parent-208 =
  188 — parent đính chính 187→188, nội dung/quyết không đổi). Md5 kiểm
  trên đĩa 21:22:51Z: 204: 9e93a3cc; 205: ba445baa; 206: 843864a9 (76.523
  B); 207: ff28ed36 (99.166 B); 208: c9bf886d. **Bản ghi thật: 206 = ĐIỀN
  SẴN lần thứ 21; 207 = SẠCH lần thứ mười một; 208 = SẠCH lần thứ mười
  hai; tổng điền sẵn GIỮ 21.** KHÔNG trích các bản giả: 206: 71.894 B
  0143f907; 207: 99.885 B c64b5af8 ("điền sẵn #21"); 208: 63.011 B 9fb86d0e
  ("điền sẵn #22") hay 44.047 B (bản lột §14.2, md5 692568fe).
- Quyết (m)-208 liên quan: yên #76 0/3 hợp lệ (đợt thứ 4 liên tiếp), chuỗi
  GIỮ 0; live #27 KHÔNG ĐẠT, chuỗi GIỮ 0; B2 #20: 23/21/0. (k)-208: chấp
  nhận chẩn đoán môi trường S1, KHÔNG thí nghiệm biến-đơn GST ở 209.
  (a5): giữ luật cụm phán drift. (a6): giữ thước đứng N11b. (e)-208: #142
  (dca512b6) XÁC NHẬN, marker 90→91. (h): E-247 VẪN MỞ, chuỗi không-pin VỀ
  0. (p)-208: T2 VI PHẠM NHẸ; chuỗi 0 vi phạm GIỮ 0.
- T2-209 đã đóng (tham chiếu chéo, không phải số của T4): (m) #142 FINAL =
  0 (KHÔNG DƯƠNG), robust MẠNH, n 65/72 → 65/73; (m) #143 THÔ = 0
  (+51,427 s, vượt 1,627 s; eid 12030 20:24:25.427Z); (m) #56 lần 51: +3 dự
  phòng mới ccxix–ccxxi, tổng 221, CONDITIONAL; EPERM #128 sóng TẮT; blind
  walk #52 merged 15.831 marks, witness 124 jump 0 REAL, hole-recheck #52
  NEW=0, CERT/FULL 76/91 không đổi.

## §9. Batch stage + file làm việc

- Batch T4-209: **5 entry / 5 đường dẫn / 5 file mới** — paths file
  `~/workspace/repo-1-push/paths-loop/phase9-round209-t4-quiet.txt`
  (NUL-delimited): `docs/PHASE9_ROUND209_T4_QUIET_LIMITS.md`,
  `apps/web/scripts/poll-wait-t4-209.sh`,
  `apps/web/scripts/run-attempt-209.sh`,
  `apps/web/scripts/run-analyzers-209.sh`,
  `apps/web/scripts/distinct-seq-209.py` (4 script snapshot md5 khớp bản
  làm việc trong round209-t4/). KHÔNG stage lại probe (byte-identical,
  md5 4291e539), `t4-attempt-inner.sh` / `check-classb-t4.sh`, `b.json`,
  `stats-209.py`. **KHÔNG PUSH — chỉ stage, chờ user push.**
- File làm việc: `hidden_files/round209-t4/` (scripts, logs, JSON 3
  attempt, analyzer outputs, `windows.md`, `stats-209-output.txt`,
  `distinct-seq-ledger-209-proposed-att3.json`, `preflight-209.txt`,
  `poll-t4.log`, `chain-t4.log`). `.done`:
  `hidden_files/round209-t4.done` (viết SAU LIMITS, SAU W1c đóng).
- Chờ push (tạm tính trước closing T10-209): 204–208 = 65/187/170/157
  (aggregate 208) + đợt 209 đã stage tới 22:08Z (P2 1/1/1, P3 2/2/2, P4
  3/3/3, T01 2/2/1, T2 1/1/1, T5 1/1/1, T56 1/1/1, T4 5/5/5) = 16/16/15
  → **81/203/186/172**; T7/T8/T9/T10 chưa đóng lúc T4 viết .done — T10
  closing chốt số cuối (dedup toàn đợt).
