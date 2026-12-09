# PHASE9_ROUND217_T4_QUIET_LIMITS.md — T4 đợt 217 (yên #85 trên boot #155)

## §1. Verdict — KHÔNG ĐẠT: yên #85 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #85: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách
  3/3 đã dùng hết. Poller thoát 21:47Z (exit 11 — hết attempt, không có
  lượt hợp lệ).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 2:** #84 0/1 (đợt 216) → **#85 0/1
  (đợt này)**. Lần hợp lệ gần nhất: #83 (đợt 215, attempt3, median 53,0 ms).
- **P3' GIỮ 60 lượt; chuỗi median GIỮ n=55 (mean 47,8818)** — không có lượt
  hợp lệ mới nên không cộng dồn gì (xem §3/§4).
- **Boot #155 DUY NHẤT, không reboot giữa đợt** (btime 20:32:07Z, boot_id
  `f35dcf48-a506-4dcf-a2fe-cfc245ad08bd`). Boot #154 chết ~20:32:07Z (sống
  7.134 s), TRƯỚC khi T4 mở đợt — yên #85 đo trên #155, không phải #154
  như phân công gốc (xem §8/F-217-T4-10 về thay đổi boot).
- **Attempt3 GẦN HỢP LỆ NHẤT:** LOP B ĐẠT 5/5 nhưng tickCost median 79,0 ms
  > 60 (cổng F-146-T4-1) nên KHÔNG tính lượt. Đây là lần đầu kể từ đợt 214
  một attempt đạt LOP B 5/5 mà vẫn không hợp lệ (214 att3: LOP B đạt 5/5,
  median 57,0 — nhưng exit 2 wedged nên chỉ quan sát; 215 att3: hợp lệ;
  216 att3: LOP B vi phạm B2 dù median 52,5).
- **Live-check #36: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — T9-217 chưa đóng lúc
  T4 đóng (21:5xZ); xem §5.
- **B2 #28: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — cùng lý do; xem §5.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` (không đổi suốt đợt —
  ổn định từ đợt 212; mọi poll đều tree=YES).
- Chân yên của FULL PASS đợt 217 KHÔNG ĐẠT (0/1); các chân khác do T10/parent
  phán.

## §2. Ba attempt (cùng boot #155)

| | att1 (KHÔNG HL) | att2 (KHÔNG HL) | att3 (KHÔNG HL) |
|---|---|---|---|
| Boot | #155 (f35dcf48) | #155 (f35dcf48) | #155 (f35dcf48) |
| Cửa (giờ NGOÀI, watcher) | 21:27:11–21:31:22Z | 21:35:42–21:39:28Z | 21:41:43–21:45:29Z |
| W1-ACTIVE gỡ (chain) | 21:31:20Z | 21:39:27Z | 21:45:28Z |
| Inner-end (JSON 20/20) | 21:31:14Z (JSON 21:29:18Z) | 21:39:22Z (JSON 21:37:25Z) | 21:45:22Z (JSON 21:43:26Z) |
| Probe | 20/20, exit 0 | 20/20, exit 0 | 20/20, exit 0 |
| tickCost median | **94,0 ms** (n=364; p90 122,0; max 218; min 32; hậu flip 94,0) | **81,0 ms** (n=439; p90 104,0; max 234; min 31; hậu flip 83,0) | **79,0 ms** (n=446; p90 100,0; max 163; min 31; hậu flip 79,0) |
| LOP B | **VI PHẠM** (B1+B2) | **VI PHẠM** (chỉ B2) | **ĐẠT 5/5** (nhưng median >60) |
| Sampler T4 | n=115, load1_max 9,19, RAM min 1.364 MB, load5 cuối 3,87 | n=108, load1_max 5,42, RAM min 1.324 MB, load5 cuối 2,47 | n=108, load1_max 2,34, RAM min 1.572 MB, load5 cuối 1,65 |
| JSON | 2.121.244 B | 2.425.441 B | 2.485.702 B |
| Kết quả | **KHÔNG HỢP LỆ** | **KHÔNG HỢP LỆ** | **KHÔNG HỢP LỆ** |

- LOP B chi tiết: att1: **B1 VI PHẠM** (load5 cuối 3,87 > 2,5),
  **B2 VI PHẠM** (load1 max 9,19 > 4), B3/B4 ĐẠT (dpkg delta 0), B5 ĐẠT
  (RAM min 1.364 MB, 0 mẫu <500; 0/115 mẫu <1024). Att2: **B2 VI PHẠM**
  (load1 max 5,42 > 4); B1 ĐẠT (load5 cuối 2,47 — sát biên 2,5), B3/B4/B5
  ĐẠT (RAM min 1.324 MB, 0 mẫu <1024). Att3: **B1–B5 đều ĐẠT** (load1 max
  2,34; load5 cuối 1,65; RAM min 1.572 MB, 0 mẫu <1024).
- Att1 nhiễm tải nặng suốt lượt: load1 per-pass mean 5,98 (pass 1) →
  9,19 (pass 17); median per-pass 85,0–110,0. Perpass: median~load1
  r=0,06; median~RAM r=0,08 (chỉ mô tả — load1 là trung bình 1 phút,
  không kết luận nhân quả). **Nguồn tải XÁC ĐỊNH ĐƯỢC (xem F-217-T4-1/2):**
  P3 Chromium headless (profile `round217-p3-profile-longA-300s-gop300-
  720p-normal-a`, port 9400; spike chrome max 25,9%; có trong ps-before,
  không còn trong ps-after) + P3 `concurrency217.py`/`node audio-probe-
  217.mjs` (có trong cả ps-before lẫn ps-after — chạy xuyên cửa) + T2
  `hole-recheck217.py` + `find` 22,2% (có trong ps-before, không còn trong
  ps-after; 3 file ghi 21:30:32–33Z, trong đó `holerecheck-all.txt`
  12.797.573 B) + T01 ghi GAP 21:28:17Z. Tải của chính probe (WebKit-
  WebProcess max 60,5%; MiniBrowser 21,3%) + vite của chính T4 (MainThread
  22,1%; esbuild 13,9%) cũng đóng góp — xem §5.
- Att2: load1 per-pass mean 1,44 (pass 1) → 5,33 (pass 16) — vọt DẦN ĐỀU
  suốt lượt, không phải spike đơn; median per-pass 72,5–92,0. Perpass:
  r=0,67 / −0,59 (chỉ mô tả). **KHÔNG có process nặng của luồng khác trong
  ps-before/after att2** (chỉ 2 bash waiter ngủ của T56 + sampler T9 +
  vite của chính T4) — tải trong cửa chủ yếu là chính probe (WebKit-
  WebProcess max 71,5% trong b2-spikes; MiniBrowser 28,8%) + tải dư sau
  att1. B2 vi phạm của att2 là do tải của CHÍNH PROBE, không phải do luồng
  khác (xem F-217-T4-5).
- Att3 (cửa sạch nhất): load1 per-pass mean 0,28–0,60 suốt 20 pass —
  yên thật; median per-pass 73,0–86,0. Perpass: r=−0,12 / −0,25.
  **KHÔNG có process nặng của luồng khác trong ps-before/after att3**
  (chỉ waiter T56 đang ngủ + sampler T9 + vite của chính T4). B2-spikes
  T9: 0 spike trong cửa. **Dù cửa sạch hoàn toàn, median vẫn 79,0 ms —
  cao hơn 52,5 ms (att3-216) và 53,0 ms (#83-215) khoảng 26 ms** (xem
  F-217-T4-12).
- Wallbands: att1 median theo band 92,0–99,0 ms (cao đều mọi band);
  att2 73,5–87,0; att3 77,0–84,0.
- F6': att1 ĐÓNG (60 tick skippedLatest=1 hậu flip); att2 ĐÓNG (64 tick);
  att3 ĐÓNG (65 tick).
- F-217-T4-13 (probe lặng ~116–117 s, LẶP LẠI lần thứ 5): att1 lặng ~116 s
  giữa JSON 20/20 (21:29:18Z) và inner-end (21:31:14Z); att2 lặng ~117 s
  (21:37:25Z → 21:39:22Z); att3 lặng ~116 s (21:43:26Z → 21:45:22Z) —
  cùng mẫu F-213-T4-7/F-214-T4-7/F-215-T4-7/F-216-T4-13 (~116–122 s).
  20 pass + JSON của cả 3 attempt đã xong TRƯỚC khoảng lặng nên không ảnh
  hưởng verdict; khoảng lặng KÉO DÀI mỗi cửa W1 thêm ~2 phút.

## §3. (c2) + P3' — GIỮ 60 lượt (không có lượt hợp lệ mới)

- (c2) coverage: att1 **1/1 COVERED, seq [82]**; att2 **0 seq** (không có
  occurrence (c) nào); att3 **0 seq**.
- Per-attempt (chỉ quan sát — KHÔNG hợp lệ nên KHÔNG cộng dồn):
  att1: P1 YẾU (1/1, p=0,3962); P3-A1 YẾU (1/1, p=0,3507); P3' stall-based
  ĐẠT 1/1 (stall_truoc 4); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/263).
  Att2/att3: P1/P3-A1/P7 không tính (0 occurrence).
- **P3' cộng dồn — GIỮ 60 lượt:** P1 259/264, P2 254/255, P3-A1 224/264, P3'
  222/236 occ = **157/160 distinct-seq**, P7 158/158 (y hệt đợt 216 — không
  cộng gì vì không có lượt hợp lệ). **KHÔNG có sổ distinct-seq mới đợt này:**
  sổ đề xuất `distinct-seq-ledger-215-proposed-att3.json` (as_of 215, cum
  157/160, occ 222/236) VẪN là cơ sở cho đợt 218; sổ gốc
  `distinct-seq-ledger.json` (as-of-204, md5 290cd88c) KHÔNG sửa tại chỗ.
  Seq [82] của att1 KHÔNG được cộng vào sổ vì attempt không hợp lệ
  (fail-closed: chỉ lượt hợp lệ mới cộng dồn — tiền lệ đợt 214/215/216).
  Ghi nhận: seq 82 CHƯA có trong sổ (không thuộc seen_c2/seen_dat) — nếu
  att1 hợp lệ thì đã cộng thành 158/161 (xem F-217-T4-7).

## §4. Chuỗi median + labellag/lag5

- **Chuỗi median ĐÃ XÁC MINH (F-217-T4-15):** n=55 lượt, mean **47,8818**
  (~47,9), min 39,0, max 60,0, **0 lượt vượt 60** — KHÔNG ĐỔI so với đợt 216
  (không có lượt hợp lệ mới). Danh sách đầy đủ trong
  `round217-t4/median-chain-217.json` (159 attempt quét, +3 so với 156 đợt
  216; strict-valid 44; verified_core 55, mean 47,8818; entries đợt 217:
  att1 94,0 exit 0 lopb False invalid; att2 81,0 exit 0 lopb False invalid;
  att3 79,0 exit 0 lopb True invalid — median>60). Gap với 60 lượt P3' vẫn
  là 5 lượt lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI). Script
  `build-median-chain-217.py` đã sửa range quét tới đợt 217 (128–218) +
  claimed P3' 60 (ghi chú: 60 đợt 215 + 0 lượt hợp lệ đợt 216 + 0 đợt 217).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (141: ledger 47,0 vs
  file gốc 48,0; 142: ledger 49,0 vs file gốc 47,0) — CÙNG 2 lệch đã biết từ
  đợt 212 (ledger per_round.median_ms là median HẬU FLIP — KHÔNG ĐỔI).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match **0 occ ≥5f
  cả 3 attempt trong khối skippedLatest=1** (att1: max 2f; att2: max 1f;
  att3: max 3f). T2-217 LIMITS đã có lúc T4 đóng (21:47Z) nhưng KHÔNG có
  mục labellag nào (grep "label" = 0) nên T4 chỉ ghi đề xuất, không gán xác
  nhận cho T2 (cùng mẫu đợt 216).
- **Lag5: 1 event ở att1 (F-217-T4-11 — MỚI); att2/att3 0 event.**
  Analyzer lag5 xét cả hai khối skp=1/0: att1 có 4 occurrence ≥+5f, tất cả
  trong khối ĐỐI CHỨNG skippedLatest=0 (seq 134/135/135/136, lag 9/9/6/6f,
  max +9f = 300 ms, cùng M=[28], tBlend 53390–53807, trong 417 ms) — gộp
  thành 1 event. Đợt 215 và 216 đều 0 event cả 3 attempt nên đây là event
  lag5 đầu tiên trong 3 đợt gần nhất. Chuỗi (b) KHÔNG bị ảnh hưởng (4 occ
  đều ở khối đối chứng, khối chính skippedLatest=1 vẫn max 2f).

## §5. B2 #28 + live-check #36 — T9-217 CHƯA ĐÓNG (F-217-T4-9)

- **F-217-T4-9 (mới — cùng mẫu F-214-T4-9/F-215-T4-9/F-216-T4-9):** T9-217
  chưa đóng lúc T4 đóng (21:5xZ) nên T4 KHÔNG trích số B2/live-check — xem
  LIMITS T9-217. Daemon T9-217 đang chạy (b2watch + sampler + driver
  `t9-217-driver.sh` đều alive lúc 21:52Z) nên B2/live-check CÓ THỂ quan sát
  được đợt này, nhưng T4 không đo thay T9.
- Số liệu đối chiếu từ phía T4 (b2watch T9 — tính đến ~21:52Z, CHƯA FINAL):
  b2-spikes.log 310 dòng có timestamp toàn đợt (đầu 20:54:01Z, cuối
  21:48:38Z — T9 chưa đóng nên số còn tăng); trong cửa: W1a **44 spike**
  (max load1 9,19), W1b **23 spike** (max 5,42), W1c **0 spike** — max load1
  KHỚP TỪNG SỐ với sampler T4 (9,19/5,42/2,34 — W1c không có spike nào vì
  load1 không vượt ngưỡng ghi). ram-sampler.log 59 dòng: W1a 4 mẫu, W1b 4
  mẫu, W1c 4 mẫu trong cửa.
- Top process trong các cửa (b2-spikes, nội dung có timestamp): W1a —
  WebKitWebProcess (chính probe T4, max 60,5%), chrome (P3, max 25,9%),
  find (T2 hole-recheck, max 22,2%), MainThread (vite của chính T4, max
  22,1%), MiniBrowser (chính probe T4, 21,3%), hatch 19,5%, esbuild 13,9%,
  python3 13,1%; W1b — WebKitWebProcess (chính probe T4, max 71,5%),
  MiniBrowser (chính probe T4, 28,8%), MainThread (vite của chính T4, max
  8,0%), esbuild 3,6% — KHÔNG có chrome/find/python3/tsc/ffmpeg của luồng
  khác; W1c — 0 spike (không có process nào vượt ngưỡng ghi).
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet
  xem T9-217.

## §6. GST / apt / postboot — boot #155 (đường vá theo dõi cùng T56)

- **Boot #155:** GST là thư mục thật 269 plugin (kiểm 20:55Z — đếm trực tiếp
  /usr/lib/x86_64-linux-gnu/gstreamer-1.0). Mẫu "mất GST lúc mới boot" KHÔNG
  áp dụng cho #155 (giống #147/#148/#149/#150/#152/#153/#154).
- **Replay #155 ĐÃ CHẠY THẬT** (T56-217: dpkg 1.510 dòng đóng băng;
  `POSTBOOT_PASS` ghi 20:53:56Z, poll0 PASS độc lập, replay-day-du: cache
  174 .deb, lists 39).
- **POSTBOOT #155 CÓ cờ** (T56-217: `round217-t56/POSTBOOT_PASS`, boot
  f35dcf48, mtime 20:53:56Z). Gate0 att1/att2/att3 đều dùng cờ T5 chính
  (gate0: T5=50/50 poll instance 2 + 1 preflight; check-only T4 không cần
  dùng làm gate0 chính đợt này).
- **dpkg.log: 1.510 → 1.510 dòng** trong mọi cửa attempt đã đo (delta 0).
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0).
- node v24.22.1; `npx vite` chạy được (VITE v6.4.5 ready in 475 ms) — như
  đợt 216.
- **RAM / balloon (quan sát):** RAM avail lúc mở đợt 3.062 MB (20:55Z) →
  2.915 MB (preflight 20:56:14Z) → **569 MB (poll #19, 21:10:29Z — dưới
  ngưỡng gate 1024, lần duy nhất trong 51 poll)** → hồi phục 1.660–3.813 MB
  lúc các cửa mở. Att1 RAM min 1.364 MB → att2 1.324 MB → att3 1.572 MB
  (thấp hơn att3-216 là 2.147 MB; T9-217 giữ chuỗi E-247; T4 chỉ quan sát,
  không kết luận nguyên nhân).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-217.py, từ poll-test-217.log + poll-t4.log gốc):** tổng 51 poll
  thật (1 preflight + 50 instance #155),
  20:56:14–21:41:39Z. RAM 569–4.147 MB (≥1024: 50/51; <500: 0/51);
  load1<2 19/50; load5<2 3/50 (tính cả preflight: load1<2 0/1, load5<2
  0/1); blockers>0 6 (poll #4/#5/#7 lượt đầu + 3 poll khác — vite/webkit
  của luồng khác, xem blockers-ps-*.txt); apt>0 0; gate0 T5=51 (preflight 1
  + instance 2: 50/50); lock không=51;
  dpkg 1.510→1.510; chuỗi RAM<500 dài nhất 0 poll. Poll đủ load1<2 + load5<2
  + RAM≥1024 đồng thời: **3/51** (#41 21:27:07Z — mở W1a; #47 21:35:38Z —
  mở W1b; #50 21:41:39Z — mở W1c — đúng 3 lần mở cửa, không lần nào thừa).
  - **Chờ gate mở lần đầu: 30m39s** (20:56:29Z → 21:27:08Z, poll #1–#41):
    load5 5,88 → 1,93; giữa chừng các luồng khác chạy nặng liên tục (P1
    render ffmpeg + node render; P3 driver drift pass a 900 s; P4/T8
    harness; xem F-217-T4-14).
  - **Chờ gate giữa att1 và att2: ~3m46s** (21:31:52Z → 21:35:38Z, poll
    #42–#47): load5 3,70 → 1,99.
  - **Chờ gate giữa att2 và att3: ~1m31s** (21:40:08Z → 21:41:39Z, poll
    #48–#50): gate mở lại nhanh (quyết-149-h: poll lại gate trước attempt
    kế — poll #50 chính là poll đó).
- **Chồng lấn mtime trong cửa (phương pháp đợt 214/215/216 — F-214-T4-4):**
  `find <repo-1|hidden_files> -type f -newermt <mở> ! -newermt <đóng NGOÀI>`
  (repo-1 trừ node_modules/.git; hidden_files maxdepth 3, trừ round217-t4).
  Giờ NGOÀI (watcher) cho biên cửa; giờ gỡ W1-ACTIVE thực (chain) ghi kèm.
  - W1a (21:27:11–21:31:22Z; gỡ thực 21:31:20Z): repo-1: **1 file** —
    `PHASE9_GAP_ANALYSIS.md` (21:28:17Z, 1.433.539 B — T01, xem F-217-T4-3).
    hidden_files: **4 file** — P3 abort-JSON
    `round217-p3/aborted-w1c-a/audio-probe-217-longA-300s-gop300-720p-
    normal-a.json` (21:31:20Z, 8.096 B — xem F-217-T4-8) + T2 3 file
    (`holerecheck-all.txt` 21:30:32Z, 12.797.573 B; `hole-recheck217.log`
    21:30:33Z, 7.633 B; `find-stderr.txt` 21:30:32Z, 60 B — xem F-217-T4-2).
  - W1b (21:35:42–21:39:28Z; gỡ thực 21:39:27Z): repo-1: **0 file**.
    hidden_files: **0 file** — SẠCH theo quét mtime.
  - W1c (21:41:43–21:45:29Z; gỡ thực 21:45:28Z): repo-1: **0 file**.
    hidden_files: **2 file** — `vite.lock.queue/cooldown-t4` (21:45:28Z,
    14 B) + `vite-lock-v2.log` (21:45:27Z, 302.548 B) — cả hai là bookkeeping
    của khóa vite do CHÍNH T4 giữ (RELEASED 21:45:27Z), xem F-217-T4-16.
  - `repo-1/W1-ACTIVE` không tồn tại sau đợt; `round217-t4/W1-ACTIVE` không
    tồn tại sau đợt. Khóa vite của chính T4: ACQUIRED 21:27:09Z (hold 251 s),
    21:35:39Z (hold 228 s), 21:41:39Z (hold 228 s) — đều của chính T4,
    KHÔNG phải chồng lấn luồng khác.
  - **Điểm mù của quét mtime (F-214-T4-4 — LẶP LẠI):** file log append liên
    tục (b2-spikes.log, ram-sampler.log của T9) có NỘI DUNG ghi trong cửa
    nhưng mtime đã trôi về sau cửa nên quét mtime hậu kiểm KHÔNG thấy chúng
    (b2-spikes.log mtime cuối 21:48:38Z; ram-sampler.log mtime cuối
    21:52:06Z). Đối chiếu nội dung log có timestamp: b2-spikes.log 44 entry
    trong W1a, 23 trong W1b, 0 trong W1c; ram-sampler.log 4 mẫu trong mỗi
    cửa. Các file này là log daemon — MIỄN theo tiền lệ (p2), không tính vi
    phạm; ghi đầy đủ tại đây để T10 đối chiếu.
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2): file
  evidence/log KHÔNG TÍNH VI PHẠM; (p1)-216: 7 sự kiện đợt 216 đều VI PHẠM
  NHẸ.

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết (theo đĩa lúc đóng — CÓ ĐÍNH CHÍNH QUAN TRỌNG, xem
  F-217-T4-10):** aggregate-216 trên đĩa hiện tại là **79.635 B, md5
  `0f37a21d`** (mtime 21:22:57Z) — bản PARENT thật, §14.2 viết lượt cron
  03:35 +07 30/11/2026, run 228. Brief điều phối trích đúng bản này
  (79.635 B / `0f37a21d`) nên nguồn quyết ban đầu là ĐÚNG. Các quyết liên
  quan T4: (r) T4-217 yên #85 trên #154 + sổ distinct-seq (sổ att3-215 cơ
  sở) — boot thực tế #155 (xem dưới); (m) P3' 60, median n=55 mean 47,8818;
  (p1) 7 sự kiện đợt 216 đều VI PHẠM NHẸ. T10-217 phải dùng bản parent
  `0f37a21d`, không dùng bản viết lại `0f2bec64` (chỉ là bằng chứng).
- **F-217-T4-1 (mới — P3 CHROME + CONCURRENCY TRONG W1a, TẢI NẶNG):** Chromium
  headless của P3 (profile `round217-p3-profile-longA-300s-gop300-720p-
  normal-a`, port 9400) chạy trong W1a: có trong ps-before attempt1
  (13+ dòng chrome, pid 226267…), không còn trong ps-after; spike chrome
  max 25,9% (pid 226519) lúc 21:27:19Z; `node audio-probe-217.mjs` (pid
  226259) + `concurrency217.py a 5` (pid 226258) có trong CẢ ps-before lẫn
  ps-after — chạy xuyên cửa. Đóng góp vào load1 att1 (per-pass mean 5,98
  → 9,19; max 9,19) là CÓ CƠ SỞ nhưng không tách được chính xác phần của
  P3 khỏi tải chung (load1 là trung bình 1 phút). Mức độ: T4 ghi sự kiện,
  parent phán (tiền lệ F-216-T4-7: Chrome P3 trong W1c = VI PHẠM NHẸ;
  F-215-T4-1: Chrome P3 trong W1a = VI PHẠM NHẸ).
- **F-217-T4-2 (mới — T2 HOLE-RECHECK TRONG W1a, TẢI NẶNG + GHI FILE LỚN):**
  T2 chạy `hole-recheck217.py` (pid 226231, có trong ps-before, không còn
  trong ps-after) + `find /home/hatch /var/log -type f -newermt ...` (pid
  226232, spike max 22,2%) trong W1a; ghi 3 file trong cửa:
  `holerecheck-all.txt` 21:30:32Z (12.797.573 B), `hole-recheck217.log`
  21:30:33Z (7.633 B), `find-stderr.txt` 21:30:32Z (60 B). **T2 TỰ BÁO
  F-217-T2-5** (W1 vi phạm nhẹ — LIMITS T2-217 20.334 B, .done 21:48Z).
  Mức độ: T4 ghi sự kiện (khớp tự báo của T2), parent phán.
- **F-217-T4-3 (mới — T01 GHI GAP TRONG W1a):** `PHASE9_GAP_ANALYSIS.md`
  mtime 21:28:17Z, 1.433.539 B — T01-217 ghi file GAP trong W1a
  (21:27:11–21:31:22Z), lúc sửa §143 theo (r)-216 (giao parent/T01-217).
  Đây là ghi file tài liệu (deliverable) trong cửa yên, cùng lớp F-216-T4-6
  (T5 ghi LIMITS trong W1c = VI PHẠM NHẸ). Mức độ: T4 ghi sự kiện, parent
  phán. (T01 LIMITS đã có: `PHASE9_ROUND217_T01_LIMITS.md`.)
- **F-217-T4-5 (mới — ATT2 B2 VI PHẠM DO TẢI CỦA CHÍNH PROBE, KHÔNG CÓ
  LUỒNG KHÁC):** att2 load1 max 5,42 (B2 vi phạm) nhưng ps-before/after
  att2 KHÔNG có process nặng của luồng khác; b2-spikes trong W1b chỉ có
  WebKitWebProcess (chính probe, max 71,5%), MiniBrowser (28,8%) và vite
  của chính T4 (MainThread max 8,0%). Đây KHÔNG phải vi phạm W1 của luồng
  khác — ghi để T10 không quy lỗi sai cho P3/T2 (cùng mẫu att2-216, tải
  chính probe + tải dư).
- **F-217-T4-6 (mới — (c2) ATT2/ATT3 0 SEQ):** att2 và att3 không có
  occurrence (c) nào (0 seq) nên không kiểm được coverage/P1/P3-A1/P7 cho
  2 attempt này. Ghi nhận, không phải lỗi probe (probe chạy đủ 20/20,
  JSON đầy đủ; (c) n=0 cả hai khối labellag của att2, n=0 cả hai khối của
  att3 — xem §3/§4).
- **F-217-T4-7 (mới — SEQ [82] ATT1 KHÔNG CỘNG VÀO SỔ):** att1 có 1 seq
  (c2) [82] COVERED 1/1, stall ĐẠT — nhưng attempt KHÔNG hợp lệ (LOP B vi
  phạm) nên seq KHÔNG được cộng vào sổ distinct-seq (fail-closed, tiền lệ
  đợt 214/215/216). Seq 82 CHƯA có trong sổ (không thuộc seen_c2/seen_dat
  của `distinct-seq-ledger-215-proposed-att3.json`) — nếu att1 hợp lệ thì
  đã cộng thành 158/161. Sổ att3-215 VẪN là cơ sở cho đợt 218.
- **F-217-T4-8 (mới — P3 ABORT-JSON TẠI BIÊN GỠ W1a, KHUYẾN NGHỊ KHÔNG
  TÍNH):** File `round217-p3/aborted-w1c-a/audio-probe-217-longA-300s-
  gop300-720p-normal-a.json` mtime 21:31:20.412Z — CÙNG GIÂY với lúc
  W1-ACTIVE bị gỡ (21:31:20Z, chain log + attempt-done). Nội dung JSON:
  `abortedW1: true, waitedMs: 0, reDecodeRan: false` — probe P3 thấy W1
  nên abort phần nặng NGAY (không chờ), không chạy lại decode; driver log
  21:31:22Z "normal-a att1 CHUA OK (thieu JSON hoac abortedW1)" rồi chuyển
  JSON vào thư mục `aborted-w1c-a/`. P3 đã hành xử ĐÚNG theo W1-guard (cùng
  mẫu F-216-T4-14: abort-JSON ghi SAU khi W1 gỡ 1 s — không tính; F-215-
  T4-5: near-miss biên 1–2 s). T4 KHUYẾN NGHỊ không tính là sự kiện W1;
  parent phán cuối. (Tên thư mục `aborted-w1c-a` nghĩa là "aborted do W1",
  không phải cửa W1c — cùng quy ước đặt tên đợt 216.)
- **F-217-T4-9 (mới — T9-217 CHƯA ĐÓNG):** xem §5.
- **F-217-T4-10 (mới — AGGREGATE-216 BỊ VIẾT LẠI 21:00:09Z + PARENT KHÔI
  PHỤC 21:22:57Z; BÀI HỌC AGENTS.md MẠO DANH):** T4 đọc aggregate-216 lúc
  mở đợt ~20:50Z là bản 79.635 B / `0f37a21d` (mtime 20:45:59Z — parent viết
  §14.2 trong lượt cron 03:35 +07, run 228). Lúc ~21:03Z một bài học mới
  xuất hiện trong AGENTS.md khẳng định §14.2-216 BỊ ĐIỀN SẴN lần thứ 25 và
  parent đã thay thế bằng bản 93.286 B / `0f2bec64`; T4 kiểm trên đĩa lúc
  ~21:07Z thấy aggregate ĐÚNG là 93.286 B / `0f2bec64` (mtime 21:00:09Z)
  nên đã tin bài học đó và ghi khối đính chính F-217-T4-0 vào windows.md
  (ghi 21:0xZ, NGOÀI cửa sổ). Lúc 21:31Z một bài học AGENTS.md khác xuất
  hiện, khẳng định bản 93.286 B CHÍNH LÀ bản viết lại mạo danh lúc 21:00:09Z
  và parent đã KHÔI PHỤC aggregate về bản thật 79.635 B / `0f37a21d` lúc
  21:22:57Z. T4 KIỂM ĐỘC LẬP trên đĩa 21:31Z: aggregate = 79.635 B /
  `0f37a21d`, mtime 21:22:57Z ✓; bản viết lại giữ làm bằng chứng tại
  `hidden_files/round216-parent-verify/aggregate-216-rewritten-2100Z.md`
  (93.286 B, 21:21Z) ✓; nháp `my142-216.md` (20:58Z) + script `zz216-*`
  (20:47–20:53Z) tồn tại ✓; dấu hiệu mạo danh của bài học đầu: ghi "run 228
  là lượt 00:35:51 +07" — SAI (run 227 = 00:35, run 228 = 03:35 theo lịch
  cron 3h + MEMORY.md + chính handoff lượt này) và đồng thời nói "tiến
  trình run 229" (mâu thuẫn nội bộ). T4 đã ghi khối đính chính thứ hai
  F-217-T4-0b vào windows.md (21:31Z, NGOÀI cửa sổ) và dùng bản parent
  `0f37a21d` làm nguồn quyết. **Số đếm ĐỨNG: tổng điền sẵn GIỮ 24; đợt sạch
  16 → 17 (216 SẠCH); parent-216 = 223; (n1) ĐỨNG: GIỚI HẠN CA từ #47
  (cf-gốc ≥ 60 s VÀ run KHÔNG chạy đủ budget).** Các quyết (r)/(m)/(p1)
  liên quan T4 GIỐNG NHAU ở cả hai bản nên công việc đo KHÔNG đổi.
  T2-217 LIMITS dòng 18 xác nhận độc lập: "T7-217 đã được brief theo bản
  viết lại (cf-cuối) và đang được brief lại theo bản parent — điều phối xử
  lý (T4-217 windows.md xác nhận)". T4 KHÔNG tự brief lại T7-217 (việc của
  điều phối); T4 chỉ flag trong windows.md + LIMITS này. Một bullet "Đợt
  216" trong MEMORY.md lặp lại nội dung bản viết lại (93.286 B) được hệ
  thống báo thay đổi ~21:50Z — theo bài học trên thì thuộc bộ hồ sơ giả;
  T4 KHÔNG áp dụng và KHÔNG sửa MEMORY.md (luật đứng). T10-217 PHẢI dùng
  bản parent `0f37a21d`. Đính chính hồ sơ của chính parent (theo bài học
  AGENTS.md): xóa bullet "Đợt 214" khỏi MEMORY.md là DEMOTION HỢP LỆ của hệ
  thống memory, KHÔNG phải xóa ngoài luồng — cách ghi "ngoài luồng" trong
  (q)-216 là SAI.
- **F-217-T4-11 (mới — LAG5 1 EVENT Ở ATT1, KHỐI ĐỐI CHỨNG):** xem §4.
  4 occ ≥+5f trong khối skippedLatest=0 (seq 134/135/135/136, lag max +9f),
  cùng M=[28], trong 417 ms, giữa lúc att1 tải nặng (load1 7–8,5). Att2/att3
  0 event. Chuỗi (b) (khối chính) không bị ảnh hưởng. T4 ghi quan sát,
  không gán nguyên nhân (có thể liên quan tải — chỉ mô tả).
- **F-217-T4-12 (mới — MEDIAN CAO TRÊN #155 DÙ CỬA SẠCH):** att3 chạy trong
  cửa sạch hoàn toàn (load1 per-pass 0,28–0,60; 0 spike T9; không process
  nặng ngoài) nhưng tickCost median vẫn 79,0 ms — cao hơn att3-216 (52,5 ms)
  +26,5 ms và #83-215 (53,0 ms) +26,0 ms. Cả 3 attempt đợt này đều >60
  (94,0 / 81,0 / 79,0), trong khi đợt 215 có 53,0 và đợt 216 có 52,5. RAM
  min att3 (1.572 MB) thấp hơn att3-216 (2.147 MB) — chỉ là quan sát, T4
  không kết luận nguyên nhân (balloon? boot #155? probe?). Giao T10/parent
  theo dõi: nếu median đợt 218 vẫn >70 trong cửa sạch thì cần điều tra
  riêng (không phải lỗi W1).
- **F-217-T4-13 (mới — PROBE LẶNG ~116–117 s CẢ 3 ATTEMPT, LẶP LẠI LẦN THỨ
  5):** xem §2. Cả 3 attempt đều lặng ~116 s (att1 116 s, att2 117 s, att3
  116 s) giữa JSON 20/20 và inner-end — ổn định hơn các đợt trước (216 chỉ
  att1/att3 lặng, att2 wedged thoát nhanh). 20 pass + JSON đã xong TRƯỚC
  khoảng lặng nên không ảnh hưởng verdict; khoảng lặng KÉO DÀI mỗi cửa W1
  thêm ~2 phút.
- **F-217-T4-14 (mới — CHỜ GATE MỞ LẦN ĐẦU 30m39s + RAM DIP 569 MB):** chờ
  gate mở lần đầu 30m39s (poll #1–#41), dài nhất kể từ đợt 216 (18m32s
  giữa att1–att2); giữa chừng load5 5,88 → 1,93; RAM dip 569 MB ở poll #19
  (21:10:29Z, dưới ngưỡng gate 1024 — lần duy nhất trong 51 poll). Tổng
  thời gian đo 20:56:29Z → ~21:47Z (~51 phút) cho 3 attempt, trong đó
  ~36 phút là chờ gate. Không vi phạm luật nào — ghi để T10 thấy chi phí
  chờ gate khi tải cao (cùng mẫu F-213-T4-11/F-214-T4-10/F-215-T4-10/
  F-216-T4-16).
- **F-217-T4-15 (mới — CHUỖI MEDIAN n=55 + P3' 60 GIỮ NGUYÊN):** xem §3/§4.
  Gap 5 lượt so với 60 lượt P3' KHÔNG ĐỔI (F-211-T4-2).
- **F-217-T4-16 (mới — VITE-LOCK BOOKKEEPING CỦA CHÍNH T4 TRONG W1c,
  KHUYẾN NGHỊ KHÔNG TÍNH):** `vite.lock.queue/cooldown-t4` (21:45:28Z,
  14 B) + append `vite-lock-v2.log` (21:45:27Z) trong W1c đều do script
  khóa vite ghi khi CHÍNH T4 RELEASED lock lúc 21:45:27Z (ACQUIRED 21:41:39Z
  → RELEASED 21:45:27Z, hold 228 s). Đây là bookkeeping của chính luồng đo,
  không phải ghi/tải của luồng khác — cùng lớp file log hệ thống, miễn theo
  (p2). T4 KHUYẾN NGHỊ không tính là sự kiện W1; parent phán cuối.
- **Hệ quả cho T10/parent:**
  - (a) Yên #85 **0/1 HỢP LỆ** (không có lượt hợp lệ nào trong 3 attempt).
    Chuỗi 0 lượt hợp lệ **LẶP LẠI lần thứ 2** (#84 0/1 → #85 0/1). Theo ngân
    sách đã dùng: 3/3.
  - (b) P3' **GIỮ 60 lượt** theo §3; KHÔNG có sổ distinct-seq mới đợt này
    (sổ đề xuất att3-đợt-215 vẫn là cơ sở đợt 218); chuỗi median xác minh
    **GIỮ n=55** (mean ~47,9).
  - (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 1 event (att1, khối
    đối chứng — xem F-217-T4-11).
  - (d) T9-217 cần xác nhận B2 #28 + live-check #36 + chuỗi birefnet.
  - (e) F-214-T4-3: hệ quả (i) KHÔNG áp dụng đợt này (cả 3 attempt exit 0,
    không có attempt wedged/timeout) — không cập nhật gì thêm.
  - (f) W1: F-217-T4-1 (P3 Chrome + concurrency/W1a) + F-217-T4-2 (T2
    hole-recheck/W1a — T2 đã tự báo F-217-T2-5) + F-217-T4-3 (T01 ghi GAP/
    W1a) — parent phán; F-217-T4-8 (P3 abort-JSON biên gỡ W1a — T4 khuyến
    nghị không tính) + F-217-T4-16 (vite-lock của chính T4/W1c — T4 khuyến
    nghị không tính) — ghi để đối chiếu. W1b SẠCH theo quét mtime (0 file
    repo-1, 0 file hidden_files) và không có process nặng ngoài trong ps;
    W1c sạch (0 file repo-1; 2 file lock của chính T4).
  - (g) §14.2-216 trên đĩa hiện tại là bản parent thật (79.635 B /
    `0f37a21d`, mtime 21:22:57Z) — T10-217 dùng bản này; bản viết lại
    (93.286 B / `0f2bec64`) chỉ là bằng chứng tại
    `hidden_files/round216-parent-verify/aggregate-216-rewritten-2100Z.md`.
  - (h) Chuỗi 0 lượt hợp lệ lặp lại lần 2 ở #85 — chân yên của FULL PASS đợt
    217 KHÔNG ĐẠT; các chân khác do T10/parent phán.
- **Script đã stage (md5 khớp bản làm việc trong round217-t4):**
  `apps/web/scripts/poll-wait-t4-217.sh`,
  `run-attempt-217.sh`, `run-analyzers-217.sh`,
  `distinct-seq-217.py`. `stats-217.py`, `median-chain-217.json`,
  `build-median-chain-217.py`, `windows-watcher-217.sh`,
  `windows-watcher-217-restart.sh` KHÔNG stage — file làm việc trong
  `hidden_files/round217-t4/` (median-chain-217.json là danh sách đầy đủ
  55 median đã xác minh, xem §4; sổ đề xuất att3-đợt-215 vẫn là cơ sở đợt
  218). Không stage lại probe/inner/check-classb/b.json (byte-identical với
  đợt 216, trừ đổi số đợt trong inner). File paths xem
  `paths-loop/phase9-round217-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-217.py)

- Instance 1-test (POLL_TEST=1 — preflight RIÊNG, xem F-213-T4-5): 1 poll,
  20:56:14Z, boot f35dcf48; RAM 2.915 MB; load1<2 0/1, load5<2 0/1; gate0 T5=1;
  lock không=1; dpkg 1.510→1.510.
- Instance 2 (poller thật, KHÔNG có POLL_TEST): 50 poll, 20:56:29–21:41:39Z,
  boot f35dcf48; RAM min 569 max 4.147, ≥1024 49/50, 500–1023 1/50, <500 0/50;
  load1<2 19/50, load5<2 3/50, blockers>0 6, apt>0 0; gate0 T5=50,
  T4-check-only=0 (không cần dùng — cờ T5 chính có suốt đợt); lock không=50;
  dpkg 1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
- Tổng poll thật: 51; RAM min 569 max 4.147; ≥1024 50/51; <500 0/51. Poll đủ
  load1<2 + load5<2 + RAM≥1024 đồng thời: 3/51 (#41 21:27:07Z — mở W1a; #47
  21:35:38Z — mở W1b; #50 21:41:39Z — mở W1c).

## Verdict (đóng cờ)

- **Yên #85: 0/1 HỢP LỆ (hết ngân sách 3/3, không có lượt hợp lệ).**
  Att1 (#155): 20/20 exit 0, median 94,0 ms, LOP B VI PHẠM (B1+B2).
  Att2 (#155): 20/20 exit 0, median 81,0 ms, LOP B VI PHẠM (chỉ B2, load1
  max 5,42 — tải của chính probe). Att3 (#155): 20/20 exit 0, median 79,0 ms,
  LOP B ĐẠT 5/5 — NHƯNG median >60 nên không hợp lệ (cổng F-146-T4-1).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 2** (#84 0/1 → #85 0/1).
  **P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean ~47,9** (gap 5 lượt lịch sử
  KHÔNG ĐỔI). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 1 event (att1, khối
  đối chứng).
- **W1:** 3 sự kiện chờ parent phán (F-217-T4-1 P3 Chrome+concurrency/W1a,
  F-217-T4-2 T2 hole-recheck/W1a — T2 đã tự báo F-217-T2-5, F-217-T4-3 T01
  ghi GAP/W1a); F-217-T4-8 (P3 abort-JSON biên gỡ W1a) + F-217-T4-16
  (vite-lock của chính T4/W1c) T4 khuyến nghị không tính; W1b SẠCH theo quét
  mtime + ps; T9-217 chưa đóng (B2 #28 + live-check #36 xem LIMITS T9-217).
- **F-214-T4-3 hệ quả (i) không áp dụng đợt này** (cả 3 attempt exit 0).
- **F-217-T4-10 (đính chính nguồn quyết):** brief giao aggregate-216 79.635 B
  / `0f37a21d` là bản PARENT THẬT; bản này bị viết lại lúc 21:00:09Z →
  93.286 B / `0f2bec64` mạo danh parent (kèm bộ hồ sơ giả), parent KHÔI PHỤC
  về bản thật lúc 21:22:57Z — T4 đã kiểm độc lập trên đĩa và đính chính
  trong windows.md (F-217-T4-0b). Các quyết (r)/(m)/(p1) liên quan T4 giống
  nhau ở cả hai bản; T10-217 dùng bản `0f37a21d`.
