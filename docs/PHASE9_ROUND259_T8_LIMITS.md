# T8-259 — O8 FULL trên bundle cuối frame-2 DJQzwyP8 + harness 5/5 trên #225 VÀ #226 + reboot #45 — ĐỢT 259

- Mở đợt: 14:35:51Z 08/12/2026 (21:35:51 +07). Hạn cứng: 17:35:51Z. Nộp: ~17:2xZ (sau hạn nộp sớm ~16:35:51Z — trễ do reboot #45 + gate-fail F-259-T8-1).
- Boot mở đợt #225 (btime 1796740064 = 14:27:44Z, boot_id ba3acf6f-f3e2-4f26-bbb2-c992b06803ec).
  **Reboot #45 giữa đợt** (~15:52:22Z) → boot #226 (btime 1796745142, boot_id
  86e54f40-e21d-45a5-a8e8-a037757c5afb). Đợt 259 ĐÓNG TRÊN #226.
- Gate-check trước khi ghi LIMITS này: 17:11:39Z PASS 2/2 (W1+DECODE vắng),
  boot=86e54f40 btime=1796745142.
- Neo parent-258: agg-258 85.174 B / md5 3bc31f43, ĐỢT SẠCH #39, (q) parent-258 = 51;
  r258 = 14/31/31/30; 204–258 = 692/3.044/2.859/2.815. O8 FULL PASS chuỗi 8;
  86n2-clean chuỗi 4; 84l10-clean chuỗi 9; stall 85m4 sạch đợt thứ 4; DECODE 107;
  STALE 23; Marker 149; n (m) 115/134; F-218 43; ENOSPC chuỗi 125; OUTAGE tổng 23.

## §1. Kết quả tổng hợp

| Hạng mục | Kết quả (số đo thật) |
|---|---|
| **O8-259 trên #226** | **FULL PASS trên bundle cuối frame-2** — webkit attempt1 21/21 (17:07:51–17:08:53Z), webkit attempt2 21/21 (17:08:53–17:09:45Z), chromium 21/21 (17:09:45–17:10:36Z); exit 0/0/0. Bundle **2fbf1676** (`index-DJQzwyP8.js`, 1.812.403 B, P1-259 final, MODE frame). Chuỗi O8 FULL PASS **8 → 9 (đề xuất)** |
| O8 lần 1 trên #226 | **GATE-FAIL exit 4** (16:21:45–17:06:53Z, 45 poll) — thay thế chuẩn F-245-T8-1 KHÔNG BAO GIỜ khớp driver 5 pha (F-259-T8-1, xem §5); đã sửa mẫu + chạy lại thành công |
| Harness #225 (T8) | **5/5 PASS** (15:37:12–15:50:37Z) — wk 84l10 + 85m4, cr 84l10 + 85m4 + 86n2, exit 0 cả 5, JSON ok=True cả 5 |
| Harness #226 (T8) | **5/5 PASS** (16:09:40–16:21:21Z) — cùng mẫu exit/ok; lần thứ 2 liên tiếp đầy đủ trên 2 boot khác nhau trong cùng đợt |
| Harness #225 (T56) | **5/5 PASS** (15:21:20–15:35:30Z) — đối chiếu KHỚP chuỗi (xem §6) |
| 86n2 (kẹt P1) | **Chuỗi clean 4 → 5 (đề xuất)** — N2 PASS thật trên #225 (P6 90 s + 95 s + 100 s NOT-STUCK, after-landing n=48/50) VÀ trên #226 (P6 90 s NOT-STUCK, after-landing n=49/50) |
| Stall 85m4 (P1-phaseA) | **KHÔNG tái diễn — đợt sạch thứ 5 liên tiếp (đề xuất)**; P1 extraCount=0 ở cả 4 lần đo m4 (wk + cr × 2 boot); P5 extra duy nhất là 1 ended-at-duration trên #225 |
| 84l10-clean | **9 → 10 (đề xuất)** — wk + cr 84l10 đều PASS trên #225 và #226, 0 measurement failure trong các pha (caveat: lần chạy harness #225 đầu chết ở Xvfb trước khi pha nào chạy — xem §7) |
| POSTBOOT #225 | **PASS (đề xuất T56-259), nay FINAL-eligible** — #225 đã chết 15:52:22Z; parent/T10 phán FINAL; T8 chỉ ghi nhận |
| POSTBOOT #224 | **PASS FINAL** (T56-259 xác nhận) |
| POSTBOOT #226 | **CHƯA VERIFY** — T56-260 làm; O8 gate dùng thay thế chuẩn harness (F-245-T8-1) |
| Replay #224 / #225 | **FULL — đề xuất FINAL** (T5-259b; chuỗi FULL 0 → 1 → 2) |
| (m) #224 / #225 / #226 | **1 FINAL đề xuất / 0 xác nhận / RAW = 1** (T2-259/T5-259b); n (m) 115/134 → 116/135 (đề xuất) |
| F-251-T8-1 | **Trên #226: 16/16 + 9/9 + 21/21 + 30/30** (fail-loud 30/30 — số 29-vs-30 nay khác 258, xem §9) |
| EDQUOT | **0 lần mới trong đợt 259** (cả #225 và #226; T8 + T56-259 đồng thuận trên #225) |
| DECODE-259 | **T8: 0 lần ghi vào repo-1 trong cửa; 0 vite/webkit load trong cửa** |
| Reboot #45 | **#225→#226, 15:52:22Z — T8 XÁC MINH TRỰC TIẾP** (exec chết theo reboot, uptime 1 phút, btime đổi, /tmp wipe); #225 sống 5.078 s |

## §2. Reboot #45 + re-baseline sang #226

- #225 chết ~15:52:22Z (btime #226 1796745142, boot_id
  86e54f40-e21d-45a5-a8e8-a037757c5afb). #225 sống 5.078 s = 1h24m38s
  (14:27:44Z → 15:52:22Z).
  Bằng chứng reboot THẬT (T8 quan sát trực tiếp, không qua trung gian):
  exec sleep-240 của T8 (dispatch ~15:51Z) CHẾT giữa chừng kèm lỗi "service
  restarted"; kiểm lại 15:53:34Z: uptime 1 phút, boot_id đã đổi, btime đã đổi,
  /tmp bị wipe (thư mục /tmp/t8-259-run mất, phải tạo lại). Dist mtime
  15:52:11Z (staging cuối của P1, 11 s trước reboot — xem §5).
  (m) #226 RAW = 1 theo T5-259b (triple 14264/14265/14266 @15:53:07Z, legs
  45,832/45,941/45,979 ms — T2-260 phán FINAL); (m) #225 = 0 (T5-259b xác nhận
  trên cửa sổ đầy đủ).
- Re-baseline 15:53–15:55Z: sed toàn bộ kit 259 (trừ build-kit):
  ba3acf6f-f3e2-4f26-bbb2-c992b06803ec → 86e54f40-e21d-45a5-a8e8-a037757c5afb;
  1796740064 → 1796745142; ba3acf6f → 86e54f40 (kể cả hậu tố boot-stamped JSON
  trong driver 5 pha). Backup trước re-baseline: `o8-driver-259t8.sh.bak-boot225`,
  `run-webkit-259t8-5pha.sh.bak-boot225`, `phase-gate-259t8.sh.bak-boot225`.
  Summary + phase-gate log của harness #225 được lưu riêng với hậu tố boot
  (`run-webkit-summary-bootba3acf6f.txt`, `phase-gate-259t8-bootba3acf6f.log`).
  Mọi driver EXPECT_BOOT=86e54f40; bash -n sạch.
- Sửa comment stale (wart cũ từ đợt 227): 3 file (`run-webkit-259t8-5pha.sh`,
  `run-webkit-259t8.sh`, `run-chromium-259t8.sh`) ghi "boot #217 ... 01:43:34Z"
  nhưng trường boot/btime bị sed ghi đè qua nhiều đợt (ở 258 đã là
  "246141d5, btime 1796730169 = 01:43:34Z" — sai cả hai). Đã sửa thành boot #226
  đúng sự thật (mở 15:52:22Z, reboot #45, #225 sống 5.078 s). Chỉ comment,
  không đổi logic.
- Kiểm lại kit bằng `comm` sau reboot (theo yêu cầu bổ sung của parent):
  danh sách file script kit 259 (đổi tên 258t8→259t8) KHỚP kit 258 — 5 dòng
  lệch duy nhất đều là artifact không copy theo thiết kế (log o8/phase-gate
  của 258 + 3 file .bak-boot223); 0 tham chiếu boot cũ (ba3acf6f/1796740064/
  246141d5/1796730169) trong script sống (chỉ còn trong file .bak + extract
  bằng chứng ở smoke/); bash -n + python ast + node --check đều sạch.
- Kết quả trên #225 vẫn giữ làm bằng chứng (xem §6/§9): harness 5/5 PASS
  (15:37–15:50Z), selfcheck #225 (991 B), fixtures 6/6 md5 khớp,
  test-bootcheck-waiter 16/16, test-o8gate-glob 9/9, test-waiter-glob +
  test-fail-loud bản chạy dở vì marker DECODE (17/21 + 8/29, 4 SKIP mỗi test —
  đã chạy lại đầy đủ trên #226, xem §9).

## §3. DECODE-259 + W1-259 — 0 lần ghi vào repo-1

- Cửa DECODE-259 (theo T56-259 §1/§6 + P3-259): marker `DECODE-MEASURING`
  T8 quan sát HIỆN từ 14:46:10Z (lần kiểm test-waiter-glob) → VẮNG trở lại lúc
  kiểm 15:27:05Z; DAT 14:49:11Z theo mtime marker, GO ~15:20:07Z (T56-259/P3-259
  giữ mốc chính thức; ~31 phút — cùng độ dài với 258).
- T8 KHÔNG ghi gì vào repo-1 trong cửa; không chạy vite/webkit load trong cửa.
  Bằng chứng tuân thủ:
  - test-waiter-glob lần 1 trên #225 (14:46:10Z): PASS=17 SKIP=4 — 4 khối SKIP
    đúng vì marker DECODE hiện (per-block marker-gate hoạt động).
  - test-fail-loud lần 1 (14:46:10Z): PASS=8 SKIP=4 — 4 khối SKIP vì DECODE.
  - Cả hai đã chạy lại đầy đủ trên #226 sau khi marker vắng (21/21 + 30/30,
    0 SKIP — xem §9). Harness + O8 đều phase-gate trước mỗi pha/lần chạy.
- W1-259: T8 KHÔNG quan sát được cửa W1 nào trong đợt (marker `W1-ACTIVE`
  vắng ở mọi lần kiểm: 14:56Z, 15:06Z, 15:17Z, 15:27Z, 16:06Z, 17:07Z, 17:11Z);
  phán W1/DECODE chính thức theo T4-259/P3-259.

## §4. Handoff T56-259 / T8-258 — đã đóng ở 258, không còn tồn đọng

- T56-258 REPAIR #221 + T8-256b O8 #221 KHÔNG CHẠY đã chốt ở §14.2-257
  (parent (g)/(d)-257). Không còn việc tồn đọng nào chuyển sang 259 từ hai
  luồng này. Watcher-258 pid 24590 CHẾT theo reboot #44 (T56-259 §1);
  watcher-259 pid 5219 (T56-259, spawn 14:40:55Z, END 17:35:51Z) CHẾT theo
  reboot #45 — T56-260 tiếp quản, T8 KHÔNG spawn thêm watcher.
- POSTBOOT #224 = PASS FINAL (T56-259 xác nhận — xem §10). POSTBOOT #225 =
  PASS đề xuất, CHƯA FINAL lúc T56-259 nộp (nay FINAL-eligible — xem §10).

## §5. O8-259 trên #226 — FULL PASS (bundle cuối frame-2 DJQzwyP8 2fbf1676)

- Bundle cuối (P1-259 đã nộp khi O8 chạy — P1 LIMITS + .done có từ ~16:06Z):
  `index-DJQzwyP8.js` md5 **2fbf16769a70091d0abe4c77212cfc2f**, 1.812.403 B,
  P1-259 final, MODE frame (GIỮ REVERT frame-2 + sửa tracked=1; B rep1 = B rep2
  = final — build xác định; KHÁC 5f134995 của 256–258 vì có sửa code sản phẩm).
  index.html trỏ đúng DJQzwyP8. **Xác minh md5 5 lần quanh cửa sổ O8 đều giống
  hệt 2fbf1676:** 15:58:15Z, 16:06:29Z, 16:09:37Z, 16:21:33Z, 17:10:45Z;
  mtime 15:52:11Z (staging cuối của P1) không đổi suốt cửa sổ. **P1 KHÔNG
  rebuild trong lúc O8 chạy.** CRvYlVlt 5f134995 đã biến mất khỏi dist
  (chỉ còn DJQzwyP8) — O8 đo đúng bundle cuối hiện có, không đo nhầm bundle cũ.
- Lần 1 — GATE-FAIL (F-259-T8-1, MỚI): driver chạy 16:21:45Z, acquire lock vite
  t8-round259, rồi poll gate 45 lần 16:21:46–17:05:53Z, GATE-FAIL 17:06:53Z,
  exit 4, postboot=0 (none) suốt 45 poll dù gst_so=269, inspect=1624, dpkg=1519
  (replay #226 đã xong 16:09:37Z). Nguyên nhân GỐC (T8 xác minh bằng đúng
  pipeline awk+grep của driver — trả về 0 match): thay thế chuẩn F-245-T8-1
  đòi mẫu `"webkit: 84l10=0 85m4=0 86n2=0 ; chromium: ... 86n2=0"`, nhưng
  driver 5 pha BỎ QUA webkit 86n2 theo thiết kế nên ALL DONE luôn ghi
  `webkit: ... 86n2=-1` — mẫu cũ KHÔNG BAO GIỜ khớp output driver 5 pha.
  Thay thế chuẩn đã chết lặng từ khi T8 chuyển sang driver 5 pha làm chuẩn;
  các đợt trước O8 qua được nhờ POSTBOOT_PASS tồn tại nên không chạm nhánh này.
  Hậu quả phụ: driver GIỮ lock vite t8-round259 suốt 45 phút poll vô ích
  (16:21:45–17:06:53Z) — có thể đã chặn vite của luồng khác trong khoảng này;
  lock đã nhả sạch sau exit 4 (status TRỐNG lúc 17:07:30Z). Bằng chứng lần 1
  được giữ nguyên: `o8-259t8-gatefail-boot226.log` +
  `o8-259t8-gatefail-boot226-stdout.log` (kit).
  SỬA (F-259-T8-1): mẫu gate chấp nhận CẢ HAI dạng — 6 pha (webkit 86n2=0)
  hoặc 5 pha (webkit 86n2=-1 = skip theo thiết kế, KHÔNG phải fail — fail thật
  là exit != 0); chromium 86n2=0 vẫn bắt buộc (pha test kẹt thật chạy trên
  chromium). Các điều kiện khác giữ nguyên (BOOT-CHECK-OK boot này +
  selfcheck boot này tồn tại). Bash -n sạch sau sửa. **Parent phán:** sửa này
  chỉ khớp mẫu với output thật của driver, không nới lỏng thực chất gate —
  nhưng nếu parent không chấp nhận thay thế chuẩn trên #226 thì O8-259 coi như
  CHƯA ĐẠT gate và chuỗi GIỮ 8 (xem §11 (a)).
- Lần 2 — GATE-PASS + FULL PASS: driver chạy lại 17:07:47Z.
  Gate: poll 1 PASS ngay 17:07:50Z — postboot=harness-6/6-on-boot
  (F-245-T8-1-standard), gst_so=269, gst_deb=269, inspect=1624, dpkg=1519.
  Lock vite t8-round259 acquire 17:07:45Z (T4 không giữ lock); nhả sạch sau
  chạy (lock TRỐNG lúc 17:10:36Z). Phase-gate O8: kiểm 8 lần PASS, hold 0,
  mid-window 0.
- Kết quả (xác minh độc lập từ JSON, không chỉ tin log driver):
  - WebKit attempt1 exit 0 (17:07:51–17:08:53Z): `o8w-clicktest-report-attempt1.json`
    (10.280 B, md5 8b8a8621), run stamp 2026-12-08T17-07-51, bootId 86e54f40,
    pid 37025 — **21/21 pass, 0 fail**. S4 mask tĩnh t=1/t=5 blob=(0.3546,0.5004)
    (kỳ vọng 0.3544,0.5); S5(a) bám track Δx=0,194 (t=1 x=0.4031, t=5 x=0.5973);
    S5(a2) lúc phát blob x=0.3789 (kỳ vọng 0.3787); E0 0 lỗi JS.
    Giá trị đo TRÙNG HỆT attempt1 đợt 258 trên bundle frame-2 cũ — deterministic.
  - WebKit attempt2 exit 0 (17:08:53–17:09:45Z): `o8w-clicktest-report-attempt2.json`
    (10.280 B, md5 2d554ef1), stamp 17-08-53, pid 37462 — **21/21 pass, 0 fail**
    (giá trị đo trùng attempt1 — deterministic).
  - Chromium control exit 0 (17:09:45–17:10:36Z): `o8-clicktest-report-chromium.json`
    (12.481 B, md5 ff0af74c), stamp 17-09-45, pid 37867 — **21/21 pass, 0 fail**.
    S4 blob=(0.4158,0.5) cả 2 thời điểm (n=2364); S5(a) t=1 x=0.4436, t=5 x=0.556,
    Δx=0,112; S5(a2) blob x=0.44 (kỳ vọng 0.4411).
  - O8 DONE 17:10:36Z: webkit1=0 webkit2=0 chromium=0. Probe S1 BỎ QUA (attempt1 PASS).
  - **→ O8-259 = FULL PASS trên bundle cuối frame-2 DJQzwyP8 2fbf1676. Chuỗi 8 → 9
    (đề xuất, parent quyết ở §14.2-259 — với caveat gate F-259-T8-1 ở trên).**
    Đây là lần pass đầu tiên trên bundle MỚI (có sửa tracked=1) kể từ khi P1 đổi
    code sản phẩm — khác 258 (đo lại bundle cũ byte-identical).
- Bằng chứng O8 (kit `hidden_files/round259-t8/`): `o8-259t8.log`,
  `o8-lock.log`, `phase-gate-259t8.log`, `o8-webkit/` (2 JSON attempt +
  PNG + bridge/vite log), `o8-chromium/` (3 JSON + PNG + bridge/chrome/vite
  log + 2 mp4 + track JSON). **chrome-userdata trong kit ĐÃ XÓA sau flush**
  (24M → 1,2M — bài học đứng: KHÔNG copy chrome-userdata; profile không chứa
  bằng chứng đo; JSON/PNG/log còn nguyên).
- EDQUOT: 0 lần trong lúc O8 (không lỗi quota nào lúc flush; disk /home/hatch
  53.503.852.544 B trống lúc 17:11:07Z).

## §6. Harness 5 pha — 5/5 PASS trên CẢ #225 VÀ #226 (T8) + đối chiếu T56

- Driver `run-webkit-259t8-5pha.sh` chạy 2 lần trong đợt (do reboot #45).
  Bundle trong lúc chạy: harness dùng vite dev (src) nên md5 dist không ảnh
  hưởng các pha (lần #225 dist là CRvYlVlt 5f134995; lần #226 dist là DJQzwyP8
  2fbf1676 — P1 đã flip giữa hai lần chạy).
- Lần #225 (15:37:12–15:50:37Z, boot ba3acf6f): ALL DONE
  `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
  Phase-gate: kiểm=17, hold=0, mid-window=0. RAM lúc bắt đầu: MemAvailable
  1.178 MB, Balloon 3.691.596 kB.
  - webkit 84l10 exit 0 (15:37:17–15:39:09Z), JSON ok=True. W1 3/3 PASS
    (delta +1, hạ-cánh-về-target true; lần1 ct=2,501, lần2 ct=5,603,
    lần3 ct=2,996); W2 PASS (playhead cuối=29,933, restart tự nhiên Δ=0);
    E4 PASS (tới cuối=true, restartEndedVideo 3 → 3).
  - webkit 85m4 exit 0 (15:39:25–15:42:03Z), JSON ok=True. P1 PASS (extra 0),
    P2 PASS (extra 0), P3 PASS (0 restart), P4 ok=True, P5 CÓ-RESTART (+1) —
    1 event `ended-at-duration` ct=30/dur=30 (hết clip 30 s — hành vi cuối clip,
    không phải stall giữa clip; cùng chữ ký với wk #221 P5 extra 1 ở 257).
  - chromium 84l10 exit 0 (15:42:26–15:43:33Z), JSON ok=True. W1 3/3 PASS
    (delta +1); W2 PASS (playhead cuối=30, restart tự nhiên Δ=0);
    E4 PASS (tới cuối=true, restartEndedVideo 6 → 6).
  - chromium 85m4 exit 0 (15:43:54–15:46:08Z), JSON ok=True. P1–P5 đều PASS,
    extra 0 ở mọi pha.
  - **chromium 86n2-hb128 exit 0 (15:46:32–15:50:30Z), JSON ok=True.**
    P1 PASS (extra 0), P2 PASS (extra 0), P3 PASS (0 restart), P4 ok=True,
    P5 PASS (extra 0), P6 KHÔNG-KẸT (0 restart; P6-wait trọn 90 s + 95 s +
    100 s NOT-STUCK, playhead=30, ct=30, paused=true, seeking=false,
    playing=false), P6-after-landing lấy mẫu đủ (n=48/50, lastCt=30,
    lastPlayhead=30); KẾT QUẢ: KHÔNG FAIL. **PASS thật, không measurement failure.**
  - Lần chạy đầu 15:27:27Z CHẾT NGAY ở Xvfb (exit 1, 0 pha chạy): Xvfb :199 đã
    bị T56-259 giữ (pid 36933, harness T56 chạy 15:21–15:35Z) — driver T8 kiểm
    tra trống trước, thấy lock file, thử khởi động, fatal "Server is already
    active", dừng đúng luật (không kill Xvfb của luồng khác). Chạy lại sau khi
    T56 xong (15:37:12Z) — trọn vẹn. Không pha nào bị ảnh hưởng.
- Lần #226 (16:09:40–16:21:21Z, boot 86e54f40): ALL DONE cùng mẫu ec.
  Phase-gate: kiểm=17, hold=0, mid-window=0. RAM lúc bắt đầu: MemAvailable
  655 MB, Balloon 5.632.080 kB (balloon cao hơn #225 — headroom nhỏ hơn).
  - webkit 84l10 exit 0 (16:09:45–16:10:56Z), JSON ok=True. W1 3/3 PASS
    (delta +1); W2 PASS (playhead cuối=30, restart tự nhiên Δ=0);
    E4 ok=True.
  - webkit 85m4 exit 0 (16:11:21–16:13:37Z), JSON ok=True. P1/P2/P3 PASS
    (extra 0), P4 ok=True, P5 PASS (extra 0 — lần này KHÔNG có restart
    ended-at-duration nào).
  - chromium 84l10 exit 0 (16:13:57–16:14:54Z), JSON ok=True. W1 3/3 PASS
    (delta +1); W2 PASS (playhead cuối=29,967, restart tự nhiên Δ=0);
    E4 ok=True.
  - chromium 85m4 exit 0 (16:15:13–16:17:14Z), JSON ok=True. P1–P5 đều PASS,
    extra 0 ở mọi pha.
  - **chromium 86n2-hb128 exit 0 (16:17:29–16:21:13Z), JSON ok=True.**
    P1–P5 PASS (extra 0), P6 KHÔNG-KẸT (0 restart; P6-wait tới 90 s NOT-STUCK,
    playhead=30, ct=30, paused=true, seeking=false, playing=false),
    P6-after-landing lấy mẫu đủ (n=49/50, lastCt=30, lastPlayhead=30);
    KẾT QUẢ: KHÔNG FAIL. **PASS thật, không measurement failure.**
  - Wart: lúc flush cuối, `cp baseline-meminfo.txt` sang smoke/ lỗi
    "Permission denied" — file đích là baseline của lần #225, mode read-only
    (444). Đã sửa bằng cách lưu baseline #226 với tên có hậu tố boot
    (`baseline-meminfo/dmesg/journalctl-k-boot86e54f40.txt`); file #225 giữ
    nguyên làm bằng chứng (xem §8).
- Không có WATCHDOG-137 / LIVE-DIAG / B1-TRIGGER nào trong cả 10 pha
  (2 boot; live_diags=0 ở mọi pha).
- Đối chiếu harness T56-259 trên #225 (15:21:20–15:35:30Z, 5/5 PASS,
  ec giống hệt; phase-gate 17/0/0; bundle lúc chạy CRvYlVlt 5f134995):
  T56 wk 84l10 W1 3/3 (ct 2,1/5,5/2,501), W2 PASS (playhead 30, Δ=1),
  E4 PASS (5→5); wk 85m4 P1–P4 PASS, P5 +1 ended-at-duration; cr 84l10 W1 3/3,
  W2 PASS (30, Δ=0), E4 PASS (5→5); cr 85m4 all PASS extra 0; cr 86n2 P6
  KHÔNG-KẸT (wait tới 100 s, after-landing n=45/50). **KHỚP verdict mọi pha.**
  Khác biệt chỉ là số đo theo từng lần chạy (W2 Δ 0 vs 1; E4 3→3/6→6 vs 5→5;
  after-landing n 48/50 vs 45/50) — phương sai tự nhiên giữa các phiên browser,
  không đổi verdict. Hai lần chạy độc lập cùng boot, cùng kết luận.

## §7. Stall 85m4 + 86n2 + 84l10-clean (chuỗi)

- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 5 liên tiếp (đề xuất).**
  Bằng chứng: P1 extraCount=0 ở cả 4 lần đo m4 (wk + cr × #225 + #226); P5 extra
  duy nhất là 1 ended-at-duration ở wk #225 (ct=30, hết clip), không phải stall.
  (Neo: parent-258 ghi "đợt sạch thứ 4 liên tiếp" ở 258; đợt 259 là đợt thứ 5.
  T56-259 đồng thuận.)
- **86n2 (kẹt P1): chuỗi clean 4 → 5 (đề xuất).** N2 PASS thật trên #225
  (P6 90 s + 95 s + 100 s + after-landing n=48/50) VÀ trên #226 (P6 90 s +
  after-landing n=49/50). Không có measurement failure nào trong các pha
  (lần chạy #225 đầu chết ở Xvfb là lỗi setup trước khi pha nào chạy — không
  tính là measurement failure của pha; T56-259 đồng thuận đề xuất 4 → 5).
- **84l10-clean: 9 → 10 (đề xuất).** wk 84l10 PASS + cr 84l10 PASS trên #225
  và #226, W1 3/3 cả hai engine cả hai boot, 0 browser chết, 0 timeout.
  Caveat: lần chạy harness #225 đầu chết ở Xvfb (T56 giữ :199) — là xung đột
  setup giữa hai luồng, không phải lỗi đo; parent quyết có tính là gián đoạn
  chuỗi hay không (T8 đề xuất KHÔNG — không pha nào chạy dở).

## §8. Tách scratch theo boot + kit comm sau #45

- Driver 5 pha 259 đã vá (build-kit-259t8.sh): sau mỗi lần flush scratch của
  một pha, copy JSON của pha đó sang `smoke/attempt1/` với tên có hậu tố
  boot — `*-bootba3acf6f-*.json` (5 file #225) + `*-boot86e54f40-*.json`
  (5 file #226, đã kiểm trên đĩa). Nếu reboot xảy ra giữa đợt và pha chạy lại
  trên boot mới, bằng chứng pha cũ không bị ghi đè — **lần này đã chứng minh
  thực tế**: reboot #45 giết #225 giữa đợt, JSON #225 còn nguyên khi harness
  #226 ghi đè summary (wart 2 của 257 đã sửa và đã phát huy).
- Kit 259 KHÔNG copy scratch/log/output của 258 (chỉ script/py/mjs) —
  build-kit whitelist như 258. Sau #45, kit được kiểm lại bằng `comm`
  (xem §2): cùng tập file script, 0 tham chiếu boot cũ trong script sống.
- Wart kit (ghi nhận, không ảnh hưởng verdict):
  1. `smoke/` còn 2 file extract của test-bootcheck-waiter trên #225
     (`bootcheck-webkit/chromium-extract.sh` với EXPECT_BOOT #225) — là bằng
     chứng của lần chạy #225, giữ nguyên, không phải sót re-baseline.
  2. `smoke/fake-g` + `smoke/fake-w` là thư mục giả của test-waiter-glob
     (test tự dọn/tạo lại mỗi lần chạy) — không phải rác sót.
  3. `smoke/baseline-meminfo.txt` (bản #225, read-only) chặn `cp` flush của
     lần #226 — đã lưu bản #226 với tên boot-stamped (xem §6); file #225
     giữ nguyên.
  4. O8 driver flush kèm chrome-userdata vào kit (24M) — T8 đã xóa bản kit
     sau flush (còn 1,2M); bản /tmp còn nguyên (tmpfs, wipe theo reboot).
  5. Test-waiter-glob + test-fail-loud lần 1 trên #225 SKIP nhiều khối vì marker
     DECODE hiện — đã chạy lại đầy đủ trên #226 (21/21 + 30/30, 0 SKIP).

## §9. F-251-T8-1 kiểm chứng lại (cả 2 boot) + fail-loud 29-vs-30

- **Trên #225 (14:40–14:46Z, trước khi DECODE đóng):** test-bootcheck-waiter
  **16/16 PASS**; test-o8gate-glob **9/9 PASS** (driver dirs 31, G5b hai danh
  sách giống hệt, G6 poll-PASS chấp nhận, G7 CHUA DU loại, G8 prefix sai loại).
  test-waiter-glob lần 1: **17/21 PASS + 4 SKIP** (marker DECODE hiện lúc
  14:46:10Z); test-fail-loud lần 1: **8/29 PASS + 4 SKIP** (marker DECODE).
  Cả hai đều chạy lại đầy đủ trên #226 sau khi marker vắng (xem dưới).
- **Trên #226:** test-bootcheck-waiter **16/16 PASS** (15:56Z);
  test-o8gate-glob **9/9 PASS** (15:56Z); test-waiter-glob **21/21 PASS**
  (16:01Z, 0 SKIP — lần chạy đầy đủ); test-fail-loud **30/30 PASS** (16:01Z,
  0 SKIP — lần chạy đầy đủ; **chạy lại lần 2 xác nhận 30/30**, log lưu
  `smoke/test-fail-loud-259t8-boot86e54f40.log`).
- **Fail-loud 29-vs-30 — ĐÍNH CHÍNH kết luận 258 (F-259-T8-2, MỚI):**
  #221 = 29/29, #222 = 30/30, #224 = 29/29, #226 = 30/30 (chạy lại xác nhận).
  Kết luận 258 "29 là số ổn định, 30/30 của #222 là ngoại lệ môi trường" nay
  KHÔNG ĐỨNG — #226 cũng 30/30 (2/4 boot gần nhất là 30). Số case của test
  thay đổi theo môi trường boot (script không đổi giữa các lần chạy — build-kit
  chỉ copy + đổi tên); không có case nào FAIL ở bất kỳ boot nào (toàn PASS),
  nên đây là phương sai số lượng case, không phải lỗi sản phẩm hay lỗi kit.
  Không còn log fail-loud của #224 để đối chiếu từng case (258 chỉ ghi số
  từ stdout, không lưu log) — không xác định được case thứ 30 là gì; parent
  quyết có điều tra tiếp hay không. T8 ghi số đo đúng như chạy.
- Selfcheck #225 (14:40:19Z): boot trần — 6/6 lib THIẾU, GST dir 0, libgst* 0,
  gst-inspect vắng, dpkg.log 2 dòng, apt cache 181, lists 3. File
  `smoke/selfcheck-postboot-259t8-bootba3acf6f.txt` (991 B).
- Selfcheck #226 (15:55:04Z, boot+2m42s): boot trần — 6/6 lib THIẾU, GST dir 0,
  libgst* 0, gst-inspect vắng, dpkg.log 2 dòng, apt cache 181, lists 3. File
  `smoke/selfcheck-postboot-259t8-boot86e54f40.txt` (991 B).
  (Đối chiếu: selfcheck #222/#223/#224 cũng 6/6 thiếu, cache 181, lists 3 —
  cache 181 SỐNG qua cả 4 reboot #42/#43/#44/#45.)
- Ghi nhận chéo T56-259: test-fail-loud của T56-259 được 29/30 — 1 FAIL là
  ARTIFACT: T2 "Xvfb :199 vẫn chạy sau khi driver dừng" bắt nhầm Xvfb pid 52154
  của **T8-259** (harness T8 chạy 15:37Z, lúc test T56 chạy 15:38–15:43Z);
  Xvfb của T56-259 (pid 36933) đã chết đúng luật sau khi driver dừng. Test dùng
  `pgrep -f 'Xvfb :199'` không process-scoped nên bắt nhầm Xvfb luồng khác khi
  hai luồng chạy harness chồng nhau. Trên #226, T2 của T8-259 PASS (không có
  Xvfb nào khác chạy lúc đó) — khớp giải thích artifact của T56.

## §10. Fixtures / replay #225 + #226 (chỉ ghi số — FULL do T5/T2 phán)

- Fixtures #225: rebuild sau khi mở đợt (`rebuild-fixtures-259t8.sh`) exit 0
  (14:40Z), 6/6 md5 khớp kỳ vọng đợt 125 (hevc ba0c7c62…, i7 f05daed8…,
  h/m4/n2 fbaa3d1a…, g a1fb8549…). Log `smoke/fixtures-check-259t8-boot225.txt`.
- Fixtures #226: rebuild sau reboot #45 (`rebuild-fixtures-259t8.sh`) exit 0
  (15:55Z), 6/6 md5 khớp kỳ vọng đợt 125 (cùng 6 md5). Log
  `smoke/fixtures-check-259t8-boot226.txt`. (Fixtures /tmp bị wipe theo #45
  nên phải rebuild — không mất bằng chứng vì md5 khớp cả hai lần.)
- Replay #225 (theo T56-259 LIMITS — T8 chỉ ghi lại, không phán): đóng băng
  ~14:35:41Z → cài xong 14:50:27Z. Bracket **(boot+7m57s, boot+22m43s]**:
  apt đầu ~14:35:41Z, cài xong 14:50:27Z (`libc-bin` cuối);
  dpkg 2 dòng md5 50297488 → **1.519 dòng md5 28492877**; cache 181 → 181
  (SỐNG qua #44); lists 3 → 71; gst 0 → 269; 0 apt/dpkg chạy từ ~14:50:47Z.
  **KHÔNG repair** (replay tự đủ, khác #221 phải --repair). T5-259b:
  **Replay #225 = FULL — ĐỀ XUẤT FINAL** (chuỗi FULL 1 → 2).
- Replay #226 (T8 quan sát trực tiếp — T5-260/T2-260 phán FULL): apt-get update
  pid 826 chạy từ ~15:53Z; dpkg 2 dòng lúc 15:53:34Z → 1.399 dòng lúc 16:06:29Z
  → **1.519 dòng lúc 16:09:37Z**; gst 0 → 269 (đạt 269 trước 16:06:29Z);
  0 apt/dpkg chạy từ ~16:09:37Z. Bracket **(boot+~1m, boot+17m15s]** (apt đầu
  ~15:53Z, cài xong ~16:09:37Z). T8 KHÔNG đo được md5 dpkg.log #226 (chỉ đếm
  dòng) — T5-260 kiểm md5 khi phán.
- POSTBOOT #225 (T56-259): verify PASS 15:20:33Z, boot+52m49s, exit 0, 816 B /
  md5 10612a80 (libs 5/5, GST 269 = debroot 269, apt 13/13; boot vẫn 14:27:44Z,
  không reboot giữa poll0 và verify); poll2 byte-identical verify; watcher
  check-only (`t5-postboot-poll0-ba3acf6f.log`) byte-identical (ba nguồn cùng
  một md5). Cờ `POSTBOOT_PASS-ba3acf6f` (728 B / md5 b3719cd4) ghi 15:20:40Z —
  **T8 kiểm độc lập khớp**: cờ 728 B / b3719cd4, verify = poll2 = watcher =
  816 B / 10612a80. REPLAY_DONE 15:20:07Z; watcher-259 pid 5219 CHẾT theo
  reboot #45 (T56-260 tiếp quản; KHÔNG spawn thêm).
  POSTBOOT #224 = PASS FINAL (T56-259 xác nhận — verify PASS 12:23:26Z +
  #224 chết 14:27:44Z). POSTBOOT #226 CHƯA VERIFY (T56-260 làm).
- ENOSPC #225 (theo T56-259): 3 @14:40Z → 6 @14:42:40Z → 41 @15:43:57Z
  (cadence ~70 s, khớp mẫu #221/#222/#224) → T2-260 phán. ENOSPC #226: T8
  không đo (chỉ kiểm EDQUOT bằng journal — 0 lần, xem §1).
- (m) #225 = 0 (T5-259b xác nhận trên cửa sổ đầy đủ — 17 event eids
  14247→14263 liên tục, 0 recovery); (m) #226 RAW = 1 (T5-259b: triple
  14264/14265/14266 @15:53:07Z, legs 45,832/45,941/45,979 ms — T2-260 phán
  FINAL khi #226 chết); n (m) đề xuất 115/134 → 116/135 (T2-259/T5-259b —
  chỉ +#224 FINAL; #225 = 0 đã đếm vào mẫu số từ (d)-258).

## §11. Đề xuất đếm cho parent / T10 (§14.2-259)

- (a) **O8 FULL PASS chuỗi 8 → 9** (O8-259 FULL PASS trên #226 + bundle cuối
  frame-2 DJQzwyP8 2fbf1676, 3/3 lần chạy 21/21, xác minh độc lập từ JSON).
  Caveat: gate lần 1 FAIL (F-259-T8-1) rồi chạy lại sau khi sửa mẫu — parent
  quyết có chấp nhận thay thế chuẩn trên #226 hay không; nếu không, chuỗi GIỮ 8.
- (b) **86n2 clean chuỗi 4 → 5** (N2 PASS thật trên #225 và #226, 5/5 harness
  cả hai boot; T56-259 đồng thuận).
- (c) **Stall 85m4: đợt sạch thứ 5 liên tiếp** (P1-phaseA không tái diễn).
- (d) **84l10-clean chuỗi 9 → 10** (wk + cr 84l10 đều PASS trên #225 và #226,
  0 measurement failure trong các pha; caveat Xvfb lần chạy #225 đầu — xem §7).
- (e) **POSTBOOT #224 = PASS FINAL** (T56-259 xác nhận); **POSTBOOT #225 =
  PASS (đề xuất), nay FINAL-eligible** — parent/T10 phán FINAL;
  **POSTBOOT #226 = CHƯA VERIFY** (T56-260).
- (f) **Replay #224 = FULL — đề xuất FINAL** (T5-259b; chuỗi FULL 0 → 1);
  **Replay #225 = FULL — đề xuất FINAL** (T5-259b; chuỗi FULL 1 → 2);
  **Replay #226 → T5-260/T2-260 phán** (T8 chỉ ghi bracket + số §10).
- (g) **STALE GIỮ 23** (T56-259: orphan thật 23; log-method 24 gồm 1 hold đang
  chạy của T8-259 lúc kiểm); **Marker 149 → 150 đề xuất** (T56-259, chờ T01-259
  survey 12/12 — T8 không xác minh).
- (h) **(m) #224 = 1 FINAL (đề xuất)** (T2-259/T5-259b); **(m) #225 = 0**
  (T5-259b xác nhận); **(m) #226 RAW = 1** (T5-259b — T2-260 phán FINAL);
  **n (m) 115/134 → 116/135** (đề xuất T2-259/T5-259b).
- (i) **ENOSPC #223/#224 = UNDETERMINED FINAL (đề xuất)** (T2-259);
  **ENOSPC #225 → T2-260 phán**; **EDQUOT: 0 lần mới đợt 259** (cả #225 và
  #226; T8 + T56-259 đồng thuận trên #225); KHÔNG gộp EDQUOT vào chuỗi ENOSPC.
- (j) **OUTAGE: T8 không quan sát gap mới trong các phép đo của mình; phán chính
  thức theo T7-259.**
- (k) **CA #91 CHƯA PHÁN** (run worker đợt 259 — T7-259/parent phán khi run kết
  thúc); **F-218 theo T7-259** (T8 không phán).
- (l) **Reboot #44 (#224→#225, 14:27:44Z) ĐÃ XÁC MINH** (T56-259);
  **Reboot #45 (#225→#226, 15:52:22Z) ĐÃ XÁC MINH** (T8 xác minh trực tiếp —
  exec chết theo reboot, uptime 1 phút, btime đổi, /tmp wipe). #225 sống
  5.078 s (14:27:44Z → 15:52:22Z). Chuỗi reboot không lên kế hoạch 41 → 45.
- (m) **DECODE 107 → ? (T4-259/P3-259 phán — T8 không phán số).** T8 chỉ ghi:
  0 lần ghi repo-1 của T8 trong cửa; marker hiện ~14:46Z → vắng ~15:20:07Z.

## §12. Trạng thái nộp + nợ / mở

- T8-259 nộp đủ 3 cờ: LIMITS này + `.done` (0 B) + paths
  `phase9-round259-t8.txt` (xem §13).
- Các luồng 259 đã nộp lúc T8 đóng (theo docs/ lúc 17:11Z): P1, P2, P3, P4,
  T1, T2, T4, T5, T56, T7, T9 (đều có .done); T01 đã nộp LIMITS (chưa thấy
  .done lúc 17:11Z). T10 closer: T8 không kiểm trạng thái lúc đóng.
- Nợ cho 260 (từ LIMITS này): T56-260 verify POSTBOOT #226 + tiếp quản
  watcher (spawn mới — watcher-259 chết theo #45); T2-260 phán (m) #226 FINAL
  + ENOSPC #225/#226 + Replay #226; T5-260 phán Replay #226 FULL + pin #226
  + RAM-min 259 đầy đủ; T8-260 kiểm lại mẫu gate F-245-T8-1 trên driver 6 pha
  (nếu còn dùng) + điều tra case thứ 30 của fail-loud (29-vs-30) nếu parent
  quyết; P1-260 xử lý bước lùi −3 frame hệ thống ở ~2,0–2,2 s (tồn dư §3.2-259).
- Wart kit (ghi nhận, không ảnh hưởng verdict): xem §8 (5 mục) + F-259-T8-1
  (gate pattern — ĐÃ SỬA, parent phán) + F-259-T8-2 (fail-loud 29-vs-30) +
  F-259-T8-3 (baseline-meminfo read-only — ĐÃ SỬA bằng tên boot-stamped).
- 0 lần ghi vào repo-1 ngoài LIMITS này + .done (gate-check 2/2 trước mỗi lần
  ghi; trong cửa DECODE: 0 lần ghi). 0 W1 window quan sát được bởi T8. Không sửa
  aggregate/GAP/MEMORY.md (việc của parent/T10).

## §13. Kết luận + nộp cờ

- O8-259 **FULL PASS** trên boot #226 + bundle cuối frame-2 DJQzwyP8 2fbf1676
  (3/3 lần chạy 21/21, xác minh độc lập từ JSON; giá trị đo trùng hệt 258 —
  deterministic). Harness: **5/5 PASS trên #225 và 5/5 PASS trên #226**
  (lần đầu đo đầy đủ trên 2 boot trong cùng đợt). 86n2 chuỗi 4→5; stall 85m4
  sạch đợt thứ 5; 84l10-clean 9→10. POSTBOOT #225 đề xuất PASS (nay
  FINAL-eligible); #224 PASS FINAL; #226 chưa verify. Reboot #45 đã xác minh;
  fail-loud 29-vs-30 nay khác 258 (30/30 trên #226 — 29 KHÔNG còn là số ổn định).
  EDQUOT 0 lần mới cả hai boot; disk 53.503.852.544 B trống lúc 17:11:07Z.
- Nộp cờ: (1) `docs/PHASE9_ROUND259_T8_LIMITS.md` (file này);
  (2) `docs/PHASE9_ROUND259_T8_LIMITS.md.done` (0 B);
  (3) `~/workspace/repo-1-push/paths-loop/phase9-round259-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- Evidence (kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round259-t8/`):
  `o8-259t8.log` (lần 2 FULL PASS), `o8-259t8-gatefail-boot226.log` +
  `o8-259t8-gatefail-boot226-stdout.log` (lần 1 GATE-FAIL),
  `o8-lock.log`, `phase-gate-259t8.log`, `o8-webkit/`, `o8-chromium/`
  (chrome-userdata ĐÃ XÓA — xem §5), `smoke/` (log + JSON harness #225 +
  #226 boot-stamped + selfcheck 2 boot + fixtures 2 boot + 4 test suite 2 boot
  + baseline boot-stamped #226), `build-kit-259t8.sh` (+ re-baseline #226
  trong file + sửa comment stale #217).
