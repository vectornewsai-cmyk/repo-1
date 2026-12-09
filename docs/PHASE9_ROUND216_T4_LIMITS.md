# PHASE9_ROUND216_T4_QUIET_LIMITS.md — T4 đợt 216 (yên #84 + reboot #154 giữa đợt)

## §1. Verdict — KHÔNG ĐẠT: yên #84 0/1 lượt hợp lệ (hết ngân sách 3/3)

- **Yên #84: 0/1 lượt hợp lệ.** Cả 3 attempt đều KHÔNG hợp lệ; ngân sách
  3/3 đã dùng hết. Poller thoát 18:53:00Z (exit 11 — hết attempt, không có
  lượt hợp lệ).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 1:** #83 1/1 (đợt 215) → **#84 0/1
  (đợt này)**. Chuỗi 1 lượt hợp lệ đứt. Lần hợp lệ gần nhất: #83 (đợt 215).
- **P3' GIỮ 60 lượt; chuỗi median GIỮ n=55 (mean 47,8818)** — không có lượt
  hợp lệ mới nên không cộng dồn gì (xem §3/§4).
- **Reboot #154 GIỮA đợt (18:33:13Z):** attempt1 chạy HOÀN TOÀN trên boot
  #153 (btime 16:29:44Z); attempt2/attempt3 chạy trên boot #154 (btime
  18:33:13Z, boot_id `b076c771-82c3-4ee5-b5d4-9ca5d5867f04`). Số liệu hai boot
  KHÔNG trộn (tag mang boot riêng; xem F-216-T4-11).
- **Hệ quả F-214-T4-3 theo hướng (i) parent đã chọn (fail-closed ĐỨNG):**
  attempt2 (exit 3, PAGE-WEDGED, JSON partial 16/20) KHÔNG tính lượt — cùng
  họ với attempt3 đợt 214 (exit 2). Không cập nhật chuỗi median/P3' cho
  attempt2; cơ số đợt 217 là chuỗi median n=55 + P3' 60 (theo (m)-215).
- **Live-check #35: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — T9-216 chưa đóng lúc
  T4 đóng (19:0xZ); xem §5.
- **B2 #27: KHÔNG KẾT LUẬN ĐƯỢC từ phía T4** — cùng lý do; xem §5.
- Cây lúc đo: `apps/web/src/preview.tsx` md5 `4ee77197` (không đổi suốt đợt —
  ổn định từ đợt 212; mọi poll đều tree=YES).
- Chân yên của FULL PASS đợt 216 KHÔNG ĐẠT (0/1); các chân khác do T10/parent
  phán.

## §2. Ba attempt (hai boot #153/#154)

| | att1 (KHÔNG HL) | att2 (KHÔNG HL) | att3 (KHÔNG HL) |
|---|---|---|---|
| Boot | #153 (4b695790) | #154 (b076c771) | #154 (b076c771) |
| Cửa (giờ NGOÀI, watcher) | 18:19:56–18:24:22Z | 18:43:30–18:48:21Z | 18:49:06–18:52:36Z |
| W1-ACTIVE gỡ (chain) | 18:24:19Z | 18:48:18Z | 18:52:36Z |
| Inner-end (JSON 20/20) | 18:24:19Z (JSON 18:22:18Z) | 18:48:12Z (JSON partial 16/20 18:48:11Z) | 18:52:36Z (JSON 18:50:34Z) |
| Probe | 20/20, exit 0 | 16/20, exit 3 (wedged) | 20/20, exit 0 |
| tickCost median | **105,0 ms** (n=308; p90 190,3; max 302; min 30; hậu flip 103,0) | **60,5 ms** (n=446; p90 83,0; max 164; min 28; hậu flip 60,0) — partial, KHÔNG tính | **52,5 ms** (n=588; p90 79,0; max 164; min 27; hậu flip 51,0) |
| LOP B | **VI PHẠM** (B1+B2) | **ĐẠT 5/5** (nhưng exit 3) | **VI PHẠM** (chỉ B2, sát biên) |
| Sampler T4 | n=124, load1_max 11,68, RAM min 612 MB, load5 cuối 3,95 | n=141, load1_max 3,95, RAM min 1.253 MB, load5 cuối 1,54 | n=101, load1_max 4,09, RAM min 2.147 MB, load5 cuối 1,77 |
| JSON | 1.975.570 B | 2.448.935 B (partial) | 3.214.442 B |
| Kết quả | **KHÔNG HỢP LỆ** | **KHÔNG HỢP LỆ** | **KHÔNG HỢP LỆ** |

- LOP B chi tiết: att1: **B1 VI PHẠM** (load5 cuối 3,95 > 2,5),
  **B2 VI PHẠM** (load1 max 11,68 > 4), B3/B4 ĐẠT (dpkg delta 0), B5 ĐẠT
  (RAM min 612 MB, 0 mẫu <500; 14/124 mẫu <1024 — cảnh báo). Att2:
  B1–B5 đều ĐẠT (load1 max 3,95; load5 cuối 1,54; RAM min 1.253 MB,
  0 mẫu <1024) — NHƯNG exit 3 nên không tính lượt (fail-closed).
  Att3: **B2 VI PHẠM** (load1 max 4,09 > 4 — chỉ vượt 0,09, sát biên nhất
  từ trước); B1 ĐẠT (load5 cuối 1,77), B3/B4/B5 ĐẠT (RAM min 2.147 MB,
  0 mẫu <1024).
- Att1 nhiễm tải tăng dần trong lượt: load1 per-pass mean 4,42 (pass 1) →
  11,55 (pass 20); median per-pass 95,5–189,0. Perpass: median~load1
  r=-0,87; median~RAM r=-0,85 (chỉ mô tả — load1 là trung bình 1 phút,
  không kết luận nhân quả). **Nguồn tải XÁC ĐỊNH ĐƯỢC (xem F-216-T4-1/2/3):**
  P4 `tsc` (node MainThread pid 287748, 78,3% CPU lúc 18:20:07Z — b2 spike;
  có trong ps-before, không còn trong ps-after; log 0 byte, mtime
  18:19:51Z) + P2 Chromium headless (36 dòng spike, max 19,6%, từ
  18:20:17Z; pan216b-results.json ghi 18:21:36Z trong cửa) + P1 ffmpeg
  (14,2% lúc 18:20:07Z; có trong ps-after, đang render pc2.mp4; 38 file
  out/ + 22 spec ghi 18:20:35–18:24:20Z trong cửa). Probe chỉ lấy 6 fwdSample
  rồi — KHÔNG, probe T4 không abort đợt này (W1 guard của T4 chỉ áp dụng
  cho tải ngoài; probe chạy đủ 20 pass nhưng nhiễm tải).
- Att2 chạy trong cửa YÊN THẬT (load1 per-pass mean 2,62 → 3,82; RAM
  1.650–2.197 MB). Perpass (16 pass có dữ liệu): median per-pass 45,5–70,0.
  **Trang WEDGED ở pass 16/20 (xem F-216-T4-12):** cả 3 lần fetch
  writePartial đều TIMEOUT 30 s (blendTick 18:47:41Z, c2DrawLog 18:48:11Z) —
  "CA 3 FETCH DEU TIMEOUT (pass-timeout) — trang wedged, vong pass se tu
  thoat sau khi ghi partial JSON"; partial JSON 16/20 đã ghi, thoát 3.
  LOP B ĐẠT 5/5 nhưng exit≠0 nên KHÔNG tính (luật fail-closed đứng).
  Không có process nặng của luồng khác trong ps-before/after att2 (chỉ
  sampler T9 + vite của chính T4 + vòng poll nhẹ của T8) — tải trong cửa
  chủ yếu là chính probe (WebKitWebProcess + MiniBrowser) + tải dư.
- Att3 (gần hợp lệ nhất): load1 per-pass mean 0,78 (pass 1) → 3,84
  (pass 20) — vọt DẦN ĐỀU suốt lượt, không phải spike đơn; median per-pass
  37,0–70,0. Perpass: r=-0,39 / 0,27. **Nguồn tải XÁC ĐỊNH ĐƯỢC PHẦN LỚN
  (xem F-216-T4-7):** Chrome headless của P3 (profile
  `round216-p3-profile-longA-300s-gop300-720p-normal-a`, port 9399) có trong
  ps-before (13 dòng) nhưng không còn trong ps-after — chạy xuyên gần hết
  cửa W1c; driver-216.log "normal-a xong exit=0" 18:52:39Z; abort-JSON ghi
  18:52:37Z (SAU khi W1 gỡ — xem F-216-T4-14). Tải trong cửa còn có chính
  probe T4 (WebKitWebProcess + MiniBrowser).
- Wallbands: att1 median theo band 104,0–189,0 ms (cao đều mọi band);
  att2 59,0–65,0; att3 41,5–58,0.
- F6': att1 ĐÓNG (58 tick skippedLatest=1 hậu flip); att2 ĐÓNG (42 tick);
  att3 ĐÓNG (71 tick).
- F-216-T4-13 (probe lặng ~121–122 s, LẶP LẠI lần thứ 4): att1 lặng ~121 s
  giữa JSON 20/20 (18:22:18Z) và inner-end (18:24:19Z); att3 lặng ~122 s
  (18:50:34Z → 18:52:36Z) — cùng mẫu F-213-T4-7/F-214-T4-7/F-215-T4-7
  (~116–118 s). Att2 KHÔNG lặng (wedged thoát nhanh: JSON partial 18:48:11Z
  → inner-end 18:48:12Z). 20 pass + JSON của att1/att3 đã xong TRƯỚC khoảng
  lặng nên không ảnh hưởng verdict; khoảng lặng KÉO DÀI mỗi cửa W1 thêm
  ~2 phút.

## §3. (c2) + P3' — GIỮ 60 lượt (không có lượt hợp lệ mới)

- (c2) coverage: att1 **0 seq** (không có occurrence (c) nào — (c) n=0 cả hai
  khối labellag, không phân tích được; flip afterPass=5 wallMs=54542 nhưng
  0 strip dang-ngo); att2 **5/5 COVERED, seq [141, 181, 224, 315, 341]**;
  att3 **3/3 COVERED, seq [337, 361, 435]**.
- Per-attempt (chỉ quan sát — KHÔNG hợp lệ nên KHÔNG cộng dồn):
  att1: P1/P3-A1/P7 không tính (0 seq). Att2: P1 ĐÚNG (5/5, p=0,0002);
  P3-A1 ĐÚNG (5/5, p=0,0005); P3' stall-based ĐẠT 5/5 (stall_truoc
  2/2/6/7/7); P7 ĐÚNG (0 entry trễ ≥+1f; đối chứng 0/292). Att3:
  P1 ĐÚNG (3/3, p=0,0025); P3-A1 SAI (3/3, p=0,0137 ≥0,01);
  P3' stall-based ĐẠT 3/3 (stall_truoc 3/4/7); P7 ĐÚNG (0 entry trễ
  ≥+1f; đối chứng 0/434).
- **P3' cộng dồn — GIỮ 60 lượt:** P1 259/264, P2 254/255, P3-A1 224/264, P3'
  222/236 occ = **157/160 distinct-seq**, P7 158/158 (y hệt đợt 215 — không
  cộng gì vì không có lượt hợp lệ). **KHÔNG có sổ distinct-seq mới đợt này:**
  sổ đề xuất `distinct-seq-ledger-215-proposed-att3.json` (as_of 215, cum
  157/160, occ 222/236) VẪN là cơ sở cho đợt 217; sổ gốc
  `distinct-seq-ledger.json` (as-of-204, md5 290cd88c) KHÔNG sửa tại chỗ.
  Các seq att2/att3 ([141, 181, 224, 315, 341] + [337, 361, 435]) KHÔNG được
  cộng vào sổ vì attempt không hợp lệ (fail-closed: chỉ lượt hợp lệ mới cộng
  dồn — tiền lệ đợt 214/215).

## §4. Chuỗi median + labellag/lag5

- **Chuỗi median ĐÃ XÁC MINH (F-216-T4-15):** n=55 lượt, mean **47,8818**
  (~47,9), min 39,0, max 60,0, **0 lượt vượt 60** — KHÔNG ĐỔI so với đợt 215
  (không có lượt hợp lệ mới). Danh sách đầy đủ trong
  `round216-t4/median-chain-216.json` (156 attempt quét, +3 so với 153 đợt
  215; strict-valid 44; verified_core 55, mean 47,8818; entries đợt 216:
  att1 105,0 exit 0 lopb False invalid; att2 60,5 exit 3 lopb True invalid;
  att3 52,5 exit 0 lopb False invalid). Gap với 60 lượt P3' vẫn là 5 lượt
  lịch sử chưa xác định (F-211-T4-2 — KHÔNG ĐỔI). Script
  `build-median-chain-216.py` đã sửa range quét tới đợt 216 (128–216) +
  claimed P3' 60 (ghi chú: 60 đợt 215 + 0 lượt hợp lệ đợt 216).
  Đối chiếu ledger: khớp 10/47; null/thiếu 35; LỆCH 2 (141: ledger 47,0 vs
  file gốc 48,0; 142: ledger 49,0 vs file gốc 47,0) — CÙNG 2 lệch đã biết từ
  đợt 212 (ledger per_round.median_ms là median HẬU FLIP — KHÔNG ĐỔI).
- **Labellag (b) — chuỗi 0 occ GIỮ 0 (đề xuất):** unique-match **0 occ ≥5f cả 3
  attempt** (att1: max 2f; att2: max 4f; att3: max 3f — khối skippedLatest=1).
  T2-216 LIMITS chưa có lúc T4 đóng nên T4 chỉ ghi đề xuất, không gán xác
  nhận cho T2.
- **Lag5: 0 event cả 3 attempt** (att1, att2, att3 đều 0 occurrence, 0 event).
  Guard flip=None (F-214-T4-2) KHÔNG kích hoạt đợt này (cả 3 attempt đều có
  flip: wallMs 54542 / 28946 / 27267).

## §5. B2 #27 + live-check #35 — T9-216 CHƯA ĐÓNG (F-216-T4-9)

- **F-216-T4-9 (mới — cùng mẫu F-214-T4-9/F-215-T4-9):** T9-216 chưa đóng lúc
  T4 đóng (19:0xZ) nên T4 KHÔNG trích số B2/live-check — xem LIMITS T9-216.
  Daemon T9-216 đang chạy (b2watch + sampler đã khởi động lại trên #154 sau
  reboot, xem F-216-T9-1) nên B2/live-check CÓ THỂ quan sát được đợt này,
  nhưng T4 không đo thay T9.
- Số liệu đối chiếu từ phía T4 (b2watch T9 — tính đến ~18:57Z, CHƯA FINAL):
  b2-spikes.log 169 spike toàn đợt tính đến lúc đó (đếm live — T9 chưa đóng
  nên số còn tăng); trong cửa: W1a **43 spike** (max load1 11,68), W1b
  **12 spike** (max 3,95), W1c **9 spike** (max 4,09) — max load1 KHỚP TỪNG
  SỐ với sampler T4 (11,68/3,95/4,09). ram-sampler.log 42 mẫu: W1a 5 mẫu,
  W1b 5 mẫu, W1c 3 mẫu trong cửa.
- Top process trong các cửa (b2-spikes, nội dung có timestamp): W1a —
  MainThread (tsc P4 78,3% lúc 18:20:07Z; WebKitWebProcess 17,8%),
  chrome (P2, 36 dòng, max 19,6%), ffmpeg (P1, 14,2%); W1b — chủ yếu
  MainThread/WebKitWebProcess/MiniBrowser/Xvfb (chính probe T4; 0 dòng
  chrome/ffmpeg); W1c — MainThread/esbuild/WebKitWebProcess/MiniBrowser
  (chính probe T4 + vite; 0 dòng chrome/ffmpeg trong top — Chrome P3 chỉ
  thấy qua ps-before/after, không lọt top spike).
- FIRE trong đợt: T4 không quan sát FIRE nào trong các cửa. Chuỗi birefnet
  xem T9-216.

## §6. GST / apt / postboot — boot #153 + #154 (đường vá theo dõi cùng T56)

- **Boot #153:** GST là thư mục thật 269 plugin (kiểm 18:17Z — đếm trực tiếp
  /usr/lib/x86_64-linux-gnu/gstreamer-1.0). Mẫu "mất GST lúc mới boot" KHÔNG
  áp dụng cho #153 (giống #147/#148/#149/#150/#152).
- **Replay #153 ĐÃ CHẠY THẬT** (T56-216: dpkg 1.510 dòng đóng băng;
  `dpkg-1510-frozen-4b695790.log` đã lưu trong round216-t56).
- **POSTBOOT #153 CÓ cờ** — nhưng cờ do watcher-215 respawn ghi (không phải
  T56-216): `round215-t56/POSTBOOT_PASS` (mtime 16:33:20Z, boot 4b695790,
  poll0 md5 `14a92902` — khớp §14.1(c)-215). Gate0 att1 dùng cờ này qua đường
  fallback (hợp lệ: mtime ≥ btime + boot_id khớp — poller kiểm đúng luật).
  T56-216 lúc đó chưa ghi cờ riêng cho #153.
- **Boot #154:** reboot 18:33:13Z (btime mới; #153 sống 2h03m29s = 7.409 s).
  Replay #154 đang chạy lúc poller khởi động lại: dpkg.log 1.455 dòng (poll
  #1 18:37:22Z, apt-get đang chạy) → 1.510 dòng (poll #2 18:38:08Z).
  **POSTBOOT #154 CÓ cờ** (T56-216: `round216-t56/POSTBOOT_PASS`, gate0 T5
  từ poll #4 18:39:39Z). Dự phòng T4 check-only
  (`vcut-webkit-postboot-check.sh`) PASS trên #154 (poll #1/#2 gate0 qua
  T4-check-only trước khi cờ T5 có). GST trên #154 T4 không đếm trực tiếp
  (T01/T56 own survey; check-only PASS bao gồm GST thư mục thật).
- **dpkg.log: 1.510 → 1.510 dòng** trong mọi cửa attempt đã đo (delta 0;
  riêng poll #1 sau reboot đọc 1.455 do replay chưa xong — ngoài cửa).
  Không có apt-get/dpkg chạy trong cửa (pgrep -x = 0; ps exact-comm = 0).
- node v24.22.1; `npx vite` chạy được (VITE v6.4.5 ready) — như đợt 215.
- **RAM / balloon (quan sát):** RAM avail lúc mở đợt chỉ 369 MB (18:15Z) →
  726 MB (18:17Z) → 1.610 MB (poll #1 18:19:08Z) — balloon xẹp dần sau boot
  #153. Trên #154: 1.163 MB (poll #1 18:37:22Z) → 2.883 MB (poll #10).
  Att1 RAM min 612 MB → att2 1.253 MB → att3 2.147 MB (balloon tiếp tục xẹp
  qua đợt; T9-216 giữ chuỗi E-247; T4 chỉ quan sát, không kết luận nguyên
  nhân).

## §7. Poll + chồng lấn W1 (parent/T10 phán vi phạm)

- **Poll (stats-216.py, từ poll-test-216.log + poll-t4.log gốc):** tổng 25 poll
  thật (1 preflight + 14 instance #153 + 10 instance #154),
  18:18:34–18:49:03Z. RAM 689–3.944 MB (≥1024: 24/25; <500: 0/25);
  load1<2 10/25; load5<2 5/25 (tính cả preflight: load1<2 1/1, load5<2
  1/1); blockers>0 4 (poll #1: vite preview :5193 của luồng khác — hết từ
  poll #2; poll #12: 1 blocker; poll #1 sau reboot: 1 blocker); apt>0 1
  (poll #1 sau reboot: apt-get replay #154); gate0 T5=23 (preflight 1 +
  instance #153: 14/14; instance #154: 8/10, 2 poll đầu qua T4-check-only);
  lock không=25;
  dpkg 1.455→1.510 (replay #154) rồi 1.510→1.510; chuỗi RAM<500 dài nhất
  0 poll. Poll đủ load1<2 + load5<2 + RAM≥1024 đồng thời: **4/25** (#1
  18:19:08Z — bị blocker chặn, cửa không mở; #2 18:19:54Z — mở W1a; #9
  18:43:25Z — mở W1b; #10 18:49:03Z — mở W1c).
  - **Chờ gate mở lần đầu: 46 s** (18:19:08Z → 18:19:54Z, poll #1–#2):
    poll #1 đủ tải/RAM nhưng vite :5193 chặn; poll #2 vite đã thoát, cửa mở
    ngay.
  - **Chờ gate giữa att1 và att2: ~18m32s** (18:24:54Z → 18:43:26Z, poll
    #3–#9 sau reboot): load5 3,67 → 1,99; giữa chừng reboot #154 giết
    poller (18:33:13Z) + poller khởi động lại 18:37:22Z (xem F-216-T4-11).
  - **Chờ gate giữa att2 và att3: ~1 s** (18:49:03Z → 18:49:04Z, poll #10):
    gate vẫn mở sau att2, attempt3 chạy ngay (quyết-149-h: poll lại gate
    trước attempt kế — poll #10 chính là poll đó).
- **Chồng lấn mtime trong cửa (phương pháp đợt 214/215 — F-214-T4-4):**
  `find <repo-1|hidden_files> -type f -newermt <mở> ! -newermt <đóng NGOÀI>`
  (repo-1 trừ node_modules/.git; hidden_files maxdepth 3, trừ round216-t4).
  Giờ NGOÀI (watcher) cho biên cửa; giờ gỡ W1-ACTIVE thực (chain) ghi kèm.
  - W1a (18:19:56–18:24:22Z; gỡ thực 18:24:19Z): repo-1: **2 file** —
    `benchmarks/reverse216/audio-probe-216.mjs` (18:22:41Z, 29.941 B — P3) +
    `server/render/src/test_audiomix_solo_216.js` (18:20:01Z, 7.812 B — P1).
    hidden_files: **98 file** — P1 70 file (ab216 9 wav 18:20:35–18:20:54Z;
    22 file gồm frames216.json 18:22:09Z, frames216-nonotch.json 18:22:33Z +
    20 spec json 18:23:56–18:24:20Z; out/ 38 file mp4/wav 18:23:57–18:24:20Z;
    scratch/glide216.py 18:23:31Z) + P2 pan216b-results.json (18:21:36Z,
    316.091 B) +
    P3 4 script (run-suite216.sh 18:21:35Z; analyze216.py + run-all216.sh
    18:21:53Z; r2p216.py 18:22:26Z) + T01 survey-raw-1821Z.md (18:22:35Z,
    6.157 B) + T2 10 .py (18:23:45–18:24:04Z) + T2 12 .pyc (18:24:11Z —
    cùng 1 giây, tức 1 lần chạy python import các module này).
  - W1b (18:43:30–18:48:21Z; gỡ thực 18:48:18Z): repo-1: **0 file**.
    hidden_files: **1 file** —
    `round216-t5/fold-idem-216.jsonl` (18:45:55Z, 3.107 B — xem F-216-T4-8).
  - W1c (18:49:06–18:52:36Z; gỡ thực 18:52:36Z): repo-1: **1 file** —
    `docs/PHASE9_ROUND216_T5_LIMITS.md` (18:50:01Z, 48.671 B —
    xem F-216-T4-6). hidden_files: **1 file** —
    `round216-t9/b2-spikes.log` (18:51:00Z — log daemon T9, miễn theo (p2)).
  - `repo-1/W1-ACTIVE` không tồn tại sau đợt; `round216-t4/W1-ACTIVE` không
    tồn tại sau đợt. Khóa vite của chính T4: ACQUIRED 18:19:54Z (hold 265 s),
    18:43:26Z (hold 292 s), 18:49:04Z (hold 212 s) — đều của chính T4,
    KHÔNG phải chồng lấn luồng khác.
  - **Điểm mù của quét mtime (F-214-T4-4 — LẶP LẠI):** file log append liên
    tục (b2-spikes.log, ram-sampler.log của T9) có NỘI DUNG ghi trong cửa
    nhưng mtime đã trôi về sau cửa nên quét mtime hậu kiểm KHÔNG thấy chúng
    (riêng b2-spikes.log lần này CÓ mtime 18:51:00Z trong W1c vì lần append
    cuối rơi đúng trong cửa). Đối chiếu nội dung log có timestamp:
    b2-spikes.log 43 entry trong W1a, 12 trong W1b, 9 trong W1c;
    ram-sampler.log 5 mẫu trong W1a, 5 mẫu trong W1b, 3 mẫu trong W1c. Các
    file này là log daemon — MIỄN theo tiền lệ (p2), không tính vi phạm; ghi
    đầy đủ tại đây để T10 đối chiếu.
- **Phán vi phạm:** T4 ghi sự kiện, parent/T10 phán. Tiền lệ (p2): file
  evidence/log KHÔNG TÍNH VI PHẠM; (p1)-215: F-215-T2-2/F-215-T4-1/F-215-T4-2
  = VI PHẠM NHẸ.

## §8. Nguồn quyết + F-numbers + hệ quả cho T10

- **Nguồn quyết (theo đĩa lúc đo, kèm giờ) — CÓ ĐÍNH CHÍNH QUAN TRỌNG (xem
  F-216-T4-10):** T4 đọc aggregate-215 lúc mở đợt **~18:15Z** (81.656 B, md5
  `f8928869`, §14.2 đủ (a)–(r) + (s)) và dùng làm nguồn quyết duy nhất cho
  cả đợt. Lúc kiểm lại **19:00Z**, aggregate-215 đã là **83.105 B, md5
  `b6424fc1`** (mtime 18:15:12Z) — parent đã THAY THẾ §14.2-215 bằng quyết
  thật của mình. **Các quyết liên quan T4 GIỐNG NHAU ở cả hai bản** ((r)
  T4-216: yên #84 trên #153 + sổ distinct-seq mới; (m): P3' 60, median
  n=55 mean 47,8818; (p1)/(p2) W1) nên công việc đo KHÔNG đổi. T10-216 phải
  dùng bản parent `b6424fc1`, không dùng bản điền sẵn `f8928869`.
- **F-216-T4-1 (mới — P4 TSC TRONG W1a, TẢI NẶNG):** P4 chạy `npx tsc
  --project tsconfig.json` (apps/web) trong W1a: node tsc pid 287748 đạt
  78,3% CPU lúc 18:20:07Z (b2 spike cao nhất đợt trong cửa); có trong
  ps-before attempt1 (18:19:56Z), không còn trong ps-after (18:24:19Z);
  log `tsc216-appsweb.log` 0 byte, mtime 18:19:51Z (bắt đầu ngay trước khi
  cửa mở). Đóng góp vào load1 att1 (per-pass mean 4,42 → 11,55; max 11,68)
  là CÓ CƠ SỞ nhưng không tách được chính xác phần của tsc khỏi tải chung
  (load1 là trung bình 1 phút). Mức độ: T4 ghi sự kiện, parent phán (tiền lệ
  F-213-P4-1: tsc P4 trong W1a = VI PHẠM NHẸ; F-215-T4-1: Chrome P3 trong
  W1a = VI PHẠM NHẸ).
- **F-216-T4-2 (mới — P2 CHROME TRONG W1a, TẢI NẶNG):** Chromium headless của
  P2 (pan216.mjs: media thật → Chromium decode, `chromium.launch`
  headless) chạy trong W1a: 36 dòng spike, max 19,6% CPU, từ 18:20:17Z;
  không có trong ps-before/ps-after attempt1 (chạy rồi thoát trong cửa);
  pan216b-results.json ghi 18:21:36Z trong cửa. Cùng lớp với F-216-T4-1.
  Mức độ: T4 ghi sự kiện, parent phán.
- **F-216-T4-3 (mới — P1 FFMPEG + GHI RENDER TRONG W1a, TẢI NẶNG):** ffmpeg
  của P1 (render pc2.mp4, 14,2% CPU lúc 18:20:07Z; có trong ps-after
  attempt1) + 70 file P1 ghi trong cửa (ab216 9 wav; frames216.json +
  frames216-nonotch.json; out/ 38 file mp4/wav; 22 spec json — mtime
  18:20:35–18:24:20Z). Đây là đợt render solo nặng chạy xuyên cửa yên.
  Mức độ: T4 ghi sự kiện, parent phán.
- **F-216-T4-4 (mới — T2 GHI SCRIPT + CHẠY PYTHON TRONG W1a):** T2 ghi 10
  file .py trong cửa (blind216-*.py, drift216.py, eperm-probe216.py,
  evidence-check216.py, patch-blind216.py, phi216.py, witness216.py —
  mtime 18:23:45–18:24:04Z) + 12 file .pyc cùng mtime 18:24:11Z (1 lần chạy
  python import các module). File script là file làm việc (deliverable của
  luồng T2), KHÔNG phải evidence/log. Mức độ: T4 ghi sự kiện, parent phán.
- **F-216-T4-5 (mới — P3 + T01 GHI FILE TRONG W1a):** P3 ghi 5 file trong
  cửa (benchmarks/reverse216/audio-probe-216.mjs 18:22:41Z, 29.941 B;
  run-suite216.sh 18:21:35Z; analyze216.py + run-all216.sh 18:21:53Z;
  r2p216.py 18:22:26Z) + T01 ghi survey-raw-1821Z.md 18:22:35Z (6.157 B) +
  P1 ghi test_audiomix_solo_216.js 18:20:01Z (7.812 B — đã gộp ở F-216-T4-3
  về tải, ghi lại ở đây về mặt ghi file). Các file ghi nhẹ về CPU nhưng là
  ghi file trong cửa yên. Mức độ: T4 ghi sự kiện, parent phán.
- **F-216-T4-6 (mới — T5 GHI LIMITS TRONG W1c):** `docs/PHASE9_ROUND216_T5_LIMITS.md`
  mtime 18:50:01Z, 48.671 B — T5-216 ghi LIMITS của mình trong W1c
  (18:49:06–18:52:36Z), ~1m55s trước khi cửa đóng. Đây là ghi file tài liệu
  (deliverable), KHÔNG phải file log/evidence — cùng lớp F-215-T2-2 (T2 ghi
  LIMITS trong W1c đợt 215 = VI PHẠM NHẸ). Mức độ: T4 ghi sự kiện, parent
  phán.
- **F-216-T4-7 (mới — P3 CHROME XUYÊN W1c, ĐÓNG GÓP TẢI ATTEMPT3):** Chrome
  headless của P3 (audio-probe-216, profile
  `round216-p3-profile-longA-300s-gop300-720p-normal-a`, port 9399) có trong
  ps-before attempt3 (13 dòng) nhưng không còn trong ps-after — chạy xuyên
  gần hết cửa W1c; driver-216.log "normal-a xong exit=0" 18:52:39Z. Load1
  att3 vọt dần 0,78 → 3,84 suốt lượt, B2 vi phạm sát biên (max 4,09 — chỉ
  vượt 0,09). Probe P3 có W1-guard (abortedW1=true, waitedMs=15750,
  reDecodeRan=false) nhưng tiến trình Chrome sống xuyên cửa — cùng mẫu
  F-215-T4-1. Mức độ: T4 ghi sự kiện, parent phán (tiền lệ F-213-P4-1).
- **F-216-T4-8 (mới — T5 FOLD-IDEM TRONG W1b):** `round216-t5/fold-idem-216.jsonl`
  mtime 18:45:55Z, 3.107 B — T5 ghi file này trong W1b (18:43:30–18:48:21Z).
  Nội dung dòng đầu: `{"v":1,"ts":1795921463,"event":"dpkg-post-invoke",
  "compacted":true,"added":[...]}` — file ghi sự kiện fold/replay (working/
  evidence của luồng T5), không phải LIMITS deliverable. T4 KHUYẾN NGHỊ
  không tính là vi phạm (theo (p2): file evidence/log); parent phán cuối.
- **F-216-T4-9 (mới — T9-216 CHƯA ĐÓNG):** xem §5.
- **F-216-T4-10 (mới — AGGREGATE-215 BỊ THAY THẾ §14.2 TRONG LÚC ĐỢT 216 ĐANG
  MỞ):** T4 đọc aggregate-215 lúc ~18:15Z là bản 81.656 B / `f8928869`
  (bản ĐIỀN SẴN — §14.2 do một tiến trình run 227 viết 18:00–18:08Z trong lúc
  parent làm việc; tiêu đề mạo danh "parent viết trực tiếp, lượt cron 00:35
  +07, run 227"). Parent đã THAY THẾ bằng quyết thật của mình lúc 18:15:12Z
  → 83.105 B / `b6424fc1` (kiểm lại 19:00Z). Khác biệt chính so với bản điền
  sẵn: (q) chuỗi đếm ĐÚNG là T10-215 = 216→217, điều phối-215 = 218,
  parent-215 = 218→219 (bản điền sẵn ghi "trước 215 → sau 216" và
  "parent-215 = 218" là SAI); (s) về "mâu thuẫn 206–209 CHƯA NGÃ NGŨ" bị BÁC
  HOÀN TOÀN (nguồn gốc 206–209 ĐÃ NGÃ NGŨ — Chuỗi B THẬT, phán §14.2-211
  (q); bản A `c188812b` là giả mạo); **tổng điền sẵn 23 → 24; đợt sạch GIỮ
  16** (đợt 215 KHÔNG sạch — bị điền sẵn); §14.2-214 LÀ quyết thật của parent
  (Chuỗi B THẬT — parent viết lượt handoff run 225); aggregate-214 sau khôi
  phục + đính chính của parent = 72.163 B / `8daebc87` (bản bị sửa 73.859 B /
  `de6942e7` giữ làm bằng chứng tại
  `hidden_files/round214-appended-note-1504Z/`). Bản điền sẵn §14.2-215 giữ
  làm bằng chứng tại `hidden_files/round215-parent-verify/
  aggregate-215-prefilled-run227.md`. T4 KHÔNG sửa aggregate cũ; chỉ ghi
  nhận. T10-216 PHẢI dùng bản parent `b6424fc1` làm nguồn quyết.
- **F-216-T4-11 (mới — REBOOT #154 GIẾT POLLER + WATCHER):** reboot #154
  18:33:13Z giết poller T4 (poll cuối #14 18:33:14Z vẫn đọc boot cũ do đồng hồ
  cell nhảy ~29 s — mẫu F-215-T5-2) + watcher T4 (log cuối CLOSE W1a
  18:24:22Z). Khởi động lại 18:37:22Z (poller) + 18:37Z (watcher, script
  restart với N=1 để cửa kế ghi đúng nhãn W1b). Ngân sách attempt giữ trên
  đĩa (đã dùng 1/3 — attempt1-4b695790); attempt2/3 tag boot mới b076c771.
  Tác dụng phụ: poller restart đếm poll lại từ #1 nên ghi ĐÈ
  blockers-ps-1.txt / blockers-list-1.txt của lượt đầu (vite :5193 pid
  284744) — nội dung giữ trong chain-t4.log + poll-test-216.log, không mất
  hẳn. Không vi phạm luật nào — ghi để T10 thấy.
- **F-216-T4-12 (mới — ATTEMPT2 EXIT 3 PAGE-WEDGED, PARTIAL 16/20):** probe
  wedged ở pass 16/20: cả 3 fetch writePartial TIMEOUT 30 s (blendTick
  18:47:41Z, c2DrawLog 18:48:11Z); partial JSON 16/20 (2.448.935 B) đã ghi,
  thoát 3. Theo luật fail-closed (hướng (i) parent đã chọn ở F-214-T4-3):
  exit≠0 KHÔNG tính là lượt hoàn thành — attempt2 không cập nhật chuỗi
  median/P3' dù LOP B ĐẠT 5/5 và median partial 60,5 ms. Đây là lần wedged
  thứ hai trong lịch sử yên (sau F-214-T4-3).
- **F-216-T4-13 (mới — PROBE LẶNG ~121–122 s, LẶP LẠI LẦN THỨ 4):** xem §2.
- **F-216-T4-14 (mới — P3 ABORT-JSON W1c: GHI SAU KHI W1 GỠ, KHÔNG TÍNH LÀ
  GHI TRONG CỬA VỀ THỰC CHẤT):** File `round216-p3/aborted-w1c/
  audio-probe-216-longA-300s-gop300-720p-normal-a.json` mtime 18:52:37.058Z
  — SAU khi W1-ACTIVE thực bị gỡ (18:52:36Z, chain log + attempt-done) và
  SAU giờ watcher đóng (18:52:36Z). Probe P3 có W1-guard đầy đủ (kiểm W1
  lúc mở, poll, W1 xuất hiện giữa chừng → abort phần nặng, chờ W1 xóa rồi
  mới ghi JSON); JSON tự ghi `abortedW1: true, waitedMs: 15750,
  reDecodeRan: false`. P3 đã hành xử ĐÚNG — quét mtime với biên watcher
  [18:49:06Z, 18:52:36Z] cũng KHÔNG liệt kê file này (18:52:37Z nằm ngoài
  cửa). T4 KHUYẾN NGHỊ không tính là sự kiện W1; parent phán cuối (cùng mẫu
  F-215-T4-5).
- **F-216-T4-15 (mới — CHUỖI MEDIAN n=55 + P3' 60 GIỮ NGUYÊN):** xem §3/§4.
  Gap 5 lượt so với 60 lượt P3' KHÔNG ĐỔI (F-211-T4-2).
- **F-216-T4-16 (mới — CHỜ GATE GIỮA ATT1 VÀ ATT2 18m32s + TẢI VỌT):** chờ
  gate mở lại 18m32s (poll #3–#9 sau reboot); giữa chừng load1 vọt 5,74
  (poll #9 lượt đầu, 18:29:26Z — P4 harness ffmpeg 100%) + reboot giết
  poller. Tổng thời gian đo 18:19:08Z → 18:53:00Z (~34 phút) cho 3 attempt,
  trong đó ~19 phút là chờ gate. Không vi phạm luật nào — ghi để T10 thấy
  chi phí chờ gate khi tải cao (cùng mẫu F-213-T4-11/F-214-T4-10/F-215-T4-10).
- **Hệ quả cho T10/parent:**
  - (a) Yên #84 **0/1 HỢP LỆ** (không có lượt hợp lệ nào trong 3 attempt).
    Chuỗi 0 lượt hợp lệ **LẶP LẠI lần thứ 1** (#83 1/1 → #84 0/1). Theo ngân
    sách đã dùng: 3/3.
  - (b) P3' **GIỮ 60 lượt** theo §3; KHÔNG có sổ distinct-seq mới đợt này
    (sổ đề xuất att3-đợt-215 vẫn là cơ sở đợt 217); chuỗi median xác minh
    **GIỮ n=55** (mean ~47,9).
  - (c) Labellag (b) chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event (cả 3 attempt).
  - (d) T9-216 cần xác nhận B2 #27 + live-check #35 + chuỗi birefnet.
  - (e) F-214-T4-3: hệ quả (i) đã áp dụng cho attempt2 đợt này (exit 3,
    partial 16/20) — không cập nhật gì thêm.
  - (f) W1: F-216-T4-1 (P4 tsc/W1a) + F-216-T4-2 (P2 Chrome/W1a) +
    F-216-T4-3 (P1 ffmpeg+render/W1a) + F-216-T4-4 (T2 script/W1a) +
    F-216-T4-5 (P3+T01 ghi file/W1a) + F-216-T4-6 (T5 ghi LIMITS/W1c) +
    F-216-T4-7 (P3 Chrome/W1c) — parent phán; F-216-T4-8 (T5 fold-idem/W1b
    — T4 khuyến nghị không tính) + F-216-T4-14 (P3 abort-JSON — T4 khuyến
    nghị không tính) — ghi để đối chiếu. W1b SẠCH theo quét mtime (0 file
    repo-1, 1 file evidence T5) và không có process nặng ngoài trong ps.
  - (g) §14.2-215 trên đĩa hiện tại là bản parent thật (83.105 B /
    `b6424fc1`) — T10-216 dùng bản này; bản điền sẵn (81.656 B /
    `f8928869`) chỉ là bằng chứng đã lưu tại
    `hidden_files/round215-parent-verify/`.
  - (h) Chuỗi 0 lượt hợp lệ lặp lại ở #84 — chân yên của FULL PASS đợt 216
    KHÔNG ĐẠT; các chân khác do T10/parent phán.
- **Script đã stage (md5 khớp bản làm việc trong round216-t4):**
  `apps/web/scripts/poll-wait-t4-216.sh`,
  `run-attempt-216.sh`, `run-analyzers-216.sh`,
  `distinct-seq-216.py`. `stats-216.py`, `median-chain-216.json`,
  `build-median-chain-216.py`, `windows-watcher-216.sh`,
  `windows-watcher-216-restart.sh` KHÔNG stage — file làm việc trong
  `hidden_files/round216-t4/` (median-chain-216.json là danh sách đầy đủ
  55 median đã xác minh, xem §4; sổ đề xuất att3-đợt-215 vẫn là cơ sở đợt
  217). Không stage lại probe/inner/check-classb/b.json (byte-identical với
  đợt 215 hoặc không đổi, trừ đổi số đợt trong inner). File paths xem
  `paths-loop/phase9-round216-t4-quiet.txt`.

## Phụ lục A — số liệu poll (stats-216.py)

- Instance 1-test (POLL_TEST=1 — preflight RIÊNG, xem F-213-T4-5): 1 poll,
  18:18:34Z, boot 4b695790; RAM 689 MB; load1<2 1/1, load5<2 1/1; gate0 T5=1;
  lock không=1; dpkg 1.510→1.510.
- Instance 2 (poller thật lượt đầu, KHÔNG có POLL_TEST — CHẾT THEO REBOOT
  #154): 14 poll, 18:19:08–18:33:14Z, boot 4b695790; RAM min 1.545 max 3.944,
  ≥1024 14/14, 500–1023 0/14, <500 0/14; load1<2 4/14, load5<2 2/14,
  blockers>0 2, apt>0 0; gate0 T5=14, T4-check-only=0; lock không=14; dpkg
  1.510→1.510; chuỗi RAM<500 dài nhất 0 poll.
- Instance 3 (poller KHỞI ĐỘNG LẠI sau reboot #154): 10 poll,
  18:37:22–18:49:03Z, boot b076c771; RAM min 1.163 max 2.883, ≥1024 10/10,
  500–1023 0/10, <500 0/10; load1<2 5/10, load5<2 2/10, blockers>0 1, apt>0 1
  (poll #1: apt-get replay #154); gate0 T5=8, T4-check-only=2; lock
  không=10; dpkg 1.455→1.510; chuỗi RAM<500 dài nhất 0 poll.
- Tổng poll thật: 25; RAM min 689 max 3.944; ≥1024 24/25; <500 0/25. Poll đủ
  load1<2 + load5<2 + RAM≥1024 đồng thời: 4/25 (#1 18:19:08Z — bị blocker
  chặn; #2 18:19:54Z, #9 18:43:25Z, #10 18:49:03Z — đúng 3 lần mở cửa).

## Verdict (đóng cờ)

- **Yên #84: 0/1 HỢP LỆ (hết ngân sách 3/3, không có lượt hợp lệ).**
  Att1 (#153): 20/20 exit 0, median 105,0 ms, LOP B VI PHẠM (B1+B2).
  Att2 (#154): exit 3 PAGE-WEDGED partial 16/20, median 60,5 ms (không tính),
  LOP B ĐẠT 5/5. Att3 (#154): 20/20 exit 0, median 52,5 ms, LOP B VI PHẠM
  (chỉ B2, load1 max 4,09 sát biên).
- **Chuỗi 0 lượt hợp lệ LẶP LẠI lần thứ 1** (#83 1/1 → #84 0/1).
  **P3' GIỮ 60 lượt. Chuỗi median GIỮ n=55, mean ~47,9** (gap 5 lượt lịch sử
  KHÔNG ĐỔI). Labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event.
- **W1:** 7 sự kiện chờ parent phán (F-216-T4-1 P4 tsc/W1a, F-216-T4-2 P2
  Chrome/W1a, F-216-T4-3 P1 ffmpeg+render/W1a, F-216-T4-4 T2 script/W1a,
  F-216-T4-5 P3+T01 ghi file/W1a, F-216-T4-6 T5 ghi LIMITS/W1c, F-216-T4-7
  P3 Chrome/W1c); F-216-T4-8 (T5 fold-idem/W1b) + F-216-T4-14 (P3
  abort-JSON/W1c) T4 khuyến nghị không tính; T9-216 chưa đóng (B2 #27 +
  live-check #35 xem LIMITS T9-216).
- **F-214-T4-3 hệ quả (i) đã áp dụng cho attempt2:** fail-closed đứng, không
  cập nhật chuỗi.
- **F-216-T4-10 (đính chính nguồn quyết):** T4 đọc bản điền sẵn aggregate-215
  (81.656 B / `f8928869`) lúc mở đợt; parent đã thay thế §14.2 bằng quyết
  thật lúc 18:15:12Z (83.105 B / `b6424fc1`) — các quyết (r)/(m)/(p1) liên
  quan T4 giống nhau ở cả hai bản; T10-216 dùng bản `b6424fc1`.
