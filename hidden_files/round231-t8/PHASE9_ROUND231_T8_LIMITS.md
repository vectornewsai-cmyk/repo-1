# PHASE9_ROUND231_T8_LIMITS.md — T8 đợt 231 (harness 6/6 + 84l10 + O8 + POSTBOOT #179 GATE + kẹt live + marker per-block)

T8 đợt 231 — luồng HARNESS. Editing Core — Audio Mixer tiếp, đợt thứ 41 theo hướng mới.
Đợt 231 mở lượt cron 12:35 +07 04/12/2026 (run 263). Hạn cứng 08:35:51Z 04/12/2026.
**Boot #179** (btime 1796361145 = 05:12:25Z, boot_id `2da672dd-e1ee-4706-8509-ea6879672d10` —
parent xác minh trực tiếp ở (b)/(h)-230) **CHẾT 07:21:37Z giữa đợt** (xem §4 — reboot không
lên kế hoạch sang boot #180). Mọi pha harness dưới đây chạy trên #179; LIMITS này viết
trên #180 sau reboot (gate-check §5).

## §1. Verdict — HARNESS KHÔNG HOÀN THÀNH (1/6) + O8 KHÔNG CHẠY (reboot) + 2 KẸT LIVE MỚI + REBOOT GIỮA ĐỢT

- **Harness 1/6: CHỈ webkit 85m4 PASS (exit 0).** webkit 84l10 **TIMEOUT 124** (kẹt live,
  playhead đóng băng từ mẫu đầu tiên). webkit 86n2-hb128 **KHÔNG HOÀN THÀNH — driver bị
  giết cùng VM khi reboot 07:21:37Z** (elapsed 590 s, kẹt live, playhead đóng băng từ mẫu
  đầu tiên — bằng chứng kẹt đầy đủ, chỉ thiếu rc). Chromium 84l10/85m4/86n2 **CHƯA CHẠY**
  (reboot xảy ra trước khi tới lượt).
- **O8 KHÔNG CHẠY đợt này** (reboot; chạy O8 trên #180 sẽ trộn boot với harness trên #179 —
  không so sánh được; FULL PASS đã KHÔNG từ pha 84l10 nên O8 không đổi được verdict đợt).
  Chuỗi O8 **GIỮ 5/5** (không đo, không đứt — theo lệ V5 LIVE GIỮ 15/15 ở (k)-230).
- **FULL PASS đợt 231: KHÔNG** (harness 1/6; chân yên ĐẠT theo T4-231 — yên #98 1/1).
- **2 sự kiện kẹt live mới trong đợt** (xem §3): (A) webkit 84l10, playhead 0.733; (B)
  webkit 86n2-hb128, playhead 0.233. Cả hai đều đóng băng từ **mẫu đầu tiên** và đều được
  V2/V4 bắt đúng (B1-TRIGGER-199 + FRESH-CONTENT-189 diag ×2 mỗi sự kiện, 0 FP). Đề xuất
  cộng dồn kẹt **37 → 39** (mỗi sự kiện +1 theo lệ 230) — **parent gán số**, T8 KHÔNG tự
  gán. Chữ ký khác #37 (F-230-T8-2: 86n2 P5-phaseB-long, 0.367, ~800 s): (A) pha 84l10,
  0.733; (B) 86n2 P4-lần1 waitForPlaySync, 0.233.
- **Reboot không lên kế hoạch #179 → #180 lúc 07:21:21Z (btime) / 07:21:37Z (systemd)**
  (xem §4). Boot #179 sống 7.772 s. Đây là lần đầu tiên trong vòng lặp một reboot xảy ra
  giữa lúc harness đang chạy và giết driver giữa pha.
- **Marker per-block: ĐÃ TRIỂN KHAI trong test suite + sửa root cause trong driver** (xem
  §6). Test suite chạy sạch sau DECODE #1 đóng: bootcheck 15/15 (gồm M1a/M1b mới),
  waiter-glob 18/18, fail-loud 29/29; 0 SKIP; không `__pycache__`.
- **F-231-T8-1 (tự báo, xem §7):** 2 lần ghi của T8 rơi trong DECODE #1
  (05:50:57–05:59:20Z) + 1 lần ghi không xác định được thời điểm (mtime bị ghi đè).
  Parent/T10 phán — T8 KHÔNG tự miễn.

## §2. Harness 6/6 — chỉ 1/6 hoàn thành (trên boot #179)

Driver `run-webkit-231t8.sh` (pid 471494), bắt đầu 06:52:45Z sau GATE MET 06:51:49Z
(poll 48: t4=1 postboot231=1) + gate-check tay PASS 06:52:41Z. Driver chết cùng VM lúc
reboot 07:21:37Z (pid 471494 không còn; Xvfb :199, vite, node probe đều chết; log cuối
07:21:51Z). Summary `smoke/run-webkit-summary.txt` 14.704 B (mtime 07:18:10Z — lần ghi
cuối là diag 86n2 lần 2; driver chết trước khi ghi exit 86n2).

| Pha | Bắt đầu (Z) | Kết thúc (Z) | rc | live_diags | Kết quả |
|---|---|---|---|---|---|
| webkit 84l10 | 06:52:48 | 07:07:54 | **124** | 2 | **TIMEOUT** — kẹt live (A), xem §3 |
| webkit 85m4 | 07:08:09 | 07:10:31 | **0** | 0 | **PASS** (142 s) |
| webkit 86n2-hb128 | 07:10:46 | — (chết 07:21:37Z) | — | 2 | **KHÔNG HOÀN THÀNH** — kẹt live (B), driver chết cùng reboot, xem §3/§4 |
| chromium 84l10 | — | — | — | — | **CHƯA CHẠY** (reboot trước lượt) |
| chromium 85m4 | — | — | — | — | **CHƯA CHẠY** |
| chromium 86n2-hb128 | — | — | — | — | **CHƯA CHẠY** |

- **webkit 84l10 (rc=124):** probe `clicktest-84l10-webkit-loop-w1.mjs`, timeout 900 s.
  Vite :5390, ticket `1-1796367168337571194-471564-t8-round231`. Probe tự verdict **FAIL**
  (`ok=False`, `l10-scratch/l10-webkit-loop-w1-report.json` 36.203 B, startedAt
  06:52:49.160Z, finishedAt 07:07:48.544Z): lỗi `page.evaluate: Target page, context or
  browser has been closed`; browser log có `GStreamer-WARNING` (MiniBrowser pid 471668 —
  xem report json đầy đủ; T8 ghi nhận, KHÔNG kết luận nhân quả).
- **webkit 85m4 (rc=0):** 142 s, 0 diag, 0 WATCHDOG-137. Pha duy nhất PASS.
- **webkit 86n2-hb128 (không rc):** vite :5490, ticket
  `1-1796368246242747317-477050-t8-round231`. Probe chết lúc elapsed 590 s (mẫu cuối
  07:21:51.965Z); reboot 07:21:37Z giết toàn bộ cây tiến trình trước khi probe chạm
  timeout 900 s (~07:25:46Z). Không có `exit=` trong summary (driver chết trước khi ghi).
- **RAM (ram-231t8-webkit.log, n=59 mẫu, 30 s/mẫu):** avail **min 371 MB @07:05:45Z**
  (trong kẹt 84l10; mem_used 7.562 MB, balloon 5.800.008 kB), max 1.257 MB; đầu harness
  936 MB @06:52:45Z; cuối 403 MB @07:21:46Z (mẫu cuối trước reboot). Balloon 5.574.352 kB
  (đầu) → 5.844.784 kB (07:21:46Z). RAM rơi trong cả hai kẹt (cùng mẫu F-230-T8-2:
  627 → 305 MB).
- **GST warning trong harness: 0×** (dòng duy nhất nhắc GST trong summary là `ls` thư mục
  lib gstreamer lúc selfcheck 06:03Z — không phải warning lúc chạy; khác với
  GStreamer-WARNING trong browser log của probe 84l10, xem trên).
- **WATCHDOG-137 (dòng log):** 84l10 ×3, 86n2 ×3, 85m4 ×0. 84l10: 1 sự kiện kênh
  evaluate (06:54:54.495Z `evaluate im lang >60s tai runEngine:508 — chup chan doan`;
  06:54:54.606Z `diag script xong`; 06:55:24.506Z `probe runEngine:508: probe-1+1 TIMEOUT
  30s (kenh evaluate ket cung / page JS chet)`). 86n2: 3 dòng (lần 1 lúc 07:13:46Z
  `probe waitForPlaySync-P4-lần1: probe-1+1 TIMEOUT 30s`).

## §3. Kẹt live — 2 SỰ KIỆN MỚI (bằng chứng đầy đủ, parent gán số)

Cả hai sự kiện đều: playhead đóng băng từ **mẫu đầu tiên** (không di chuyển lần nào trong
cả pha), `playing=true` trong khi playhead đứng yên, V2/V4 bắt đúng (B1-TRIGGER-199 +
FRESH-CONTENT-189 diag-stall ×2), RAM avail rơi. **Số hiệu B1-TRIGGER-199 /
FRESH-CONTENT-189 GIỐNG NHAU ở cả hai sự kiện** (không tăng giữa hai lần trigger —
ghi đúng như trên đĩa; T8 không giải thích cơ chế đếm, T10/parent xem xét).

### Sự kiện (A) — webkit 84l10, playhead 0.733 (06:52:48–07:07:54Z)

- Mẫu đầu 06:53:57.202Z (elapsed 5 s, n=8): `sampleFor E4 ... lastPlayhead=0.733
  lastCt=0.736 paused=false seeking=false playing=true` — đã đóng băng ngay mẫu đầu.
  Mọi mẫu sau đều 0.733/0.736 (n=8, mỗi 5 s) tới khi chết.
- **B1-TRIGGER-199** 06:55:57.258Z (poll 06:55:59Z): `TRIGGER elapsed=125s span=120s
  run_len=25 via=f run=5s..125s tag=sampleFor E4 playhead=0.733 ct=0.736`.
- **FRESH-CONTENT-189** diag-stall: lần 1/2 @06:55:59Z (dir
  `stall-freshcontent-webkit-84l10-1796367359`), lần 2/2 @07:00:01Z (dir
  `stall-freshcontent-webkit-84l10-1796367601`). Mỗi dir: README.txt, dmesg(-tail100).txt,
  free.txt, journalctl-k-tail200.txt, loadavg.txt, meminfo.txt, ps(-top-rss).txt,
  vite-http.txt.
- WATCHDOG-137 ×3 dòng (1 sự kiện evaluate, 06:54:54–06:55:24Z — xem §2).
- Chết bởi timeout 900 s: `webkit 84l10 exit=124 end 07:07:54Z live_diags=2`, diag-stall
  bước 4 (dir `stall-webkit-84l10-timeout124-1796368074`). **Thời gian đóng băng: từ mẫu
  đầu 06:53:57Z tới kill 07:07:54Z ≈ 837 s; từ lúc trigger (elapsed 125 s) tới kill =
  717 s.** (So sánh F-230-T8-2: ~800 s.)
- RAM trong kẹt: 936 MB (đầu) → **371 MB @07:05:45Z** → ~560–787 MB.

### Sự kiện (B) — webkit 86n2-hb128, playhead 0.233 (07:10:46–07:21:37Z)

- Mẫu đầu 07:12:06.521Z (elapsed 5 s): `waitForPlaySync P4-lần1 ... playhead=0.233
  ct=0.233 paused=true seeking=true playing=true` — đã đóng băng ngay mẫu đầu (probe
  kẹt ở bước chờ đồng bộ phát, seeking+paused, không bao giờ vào phát).
  Mọi mẫu sau đều 0.233/0.233 (resets=0) tới mẫu cuối 07:21:51.965Z (elapsed 590 s).
- **B1-TRIGGER-199** 07:14:06.581Z (poll 07:14:08Z): `TRIGGER elapsed=125s span=120s
  run_len=25 via=wd run=5s..125s tag=waitForPlaySync P4-lần1 playhead=0.233 ct=0.233`.
- **FRESH-CONTENT-189** diag-stall: lần 1/2 @07:14:08Z (dir
  `stall-freshcontent-webkit-86n2-hb128-1796368448`), lần 2/2 @07:18:10Z (dir
  `stall-freshcontent-webkit-86n2-hb128-1796368690`).
- WATCHDOG-137 ×3 dòng (lần 1 @07:13:46Z `probe waitForPlaySync-P4-lần1: probe-1+1
  TIMEOUT 30s (kenh evaluate ket cung / page JS chet)`).
- **Chết bởi reboot 07:21:37Z (không phải probe timeout):** mẫu cuối elapsed 590 s
  @07:21:51.965Z — LƯU Ý: mẫu log 07:21:51Z muộn hơn giờ reboot 07:21:37Z (systemd) vì
  log ghi theo giờ probe (hoặc clock skew 14 s giữa các nguồn — T8 ghi đúng hai mốc như
  trên đĩa, T10/parent đối chiếu). **Thời gian đóng băng: từ mẫu đầu 07:12:06Z tới mẫu
  cuối 07:21:51Z ≈ 585 s mẫu (elapsed 5→590 s).**
- RAM trong kẹt: ~440–679 MB (min 437 MB @07:15:45Z–07:20:46Z).

### So sánh chữ ký với F-230-T8-2 (#37) + đề xuất cộng dồn

| | F-230-T8-2 (#37, đợt 230) | (A) 84l10 (231) | (B) 86n2 (231) |
|---|---|---|---|
| Pha | webkit 86n2-hb128 P5-phaseB-long | webkit 84l10 | webkit 86n2-hb128 P4-lần1 waitForPlaySync |
| Playhead | 0.367 | 0.733 | 0.233 |
| Đóng băng từ | mẫu HB128 đầu | mẫu đầu (elapsed 5 s) | mẫu đầu (elapsed 5 s) |
| Thời gian đóng băng | ~800 s | ~837 s (tới kill 900 s) | ~585 s (tới reboot giết) |
| Trigger | V2/V4, 0 FP | B1-199 via=f + diag ×2 | B1-199 via=wd + diag ×2 |
| WATCHDOG-137 | ×3 | ×3 dòng (1 sự kiện) | ×3 dòng |
| RAM avail | 627 → 305 MB | 936 → 371 MB | ~440–679 MB |
| Kết cục pha | 124 TIMEOUT | 124 TIMEOUT | driver chết cùng reboot (không rc) |

- **(A) là pha MỚI bị kẹt** (84l10 chưa từng kẹt ở 230 — 84l10 webkit 230 = 0 PASS).
  **(B) là 86n2 kẹt LẠI** nhưng chữ ký khác #37 (P4-lần1 waitForPlaySync thay vì
  P5-phaseB-long; 0.233 thay vì 0.367; via=wd thay vì via=f ở (A) — #37 ghi via=f
  theo (k)-230). Cùng nguyên nhân gốc hay không: **không kết luận được từ bằng chứng
  hiện có** (cả hai trên #179, đều WebKit, đều RAM rơi; nhưng pha/cơ chế/playhead khác
  nhau). Parent phán.
- **Đề xuất cộng dồn: 37 → 39** (hai sự kiện kẹt live mới, mỗi sự kiện +1 theo lệ 230 —
  230: 1 sự kiện → 36→37). Nếu parent phán (A)+(B) là cùng một kẹt tái diễn thì 37→38;
  nếu parent chỉ tính một trong hai thì 37→38 với sự kiện còn lại ghi nhận riêng.
  **Parent gán số hiệu (#38/#39) — T8 KHÔNG tự gán.**

## §4. Reboot #179 → #180 — giết harness giữa pha 86n2 (07:21:21Z/07:21:37Z)

- **Boot #179 CHẾT 07:21:21Z (btime /proc/stat) — systemd mới khởi động 07:21:37Z
  (/proc/1 mtime 1796368897; PID 1 STARTED Fri Dec 4 07:21:37 2026).** Hai mốc chênh
  16 s (kernel boot vs systemd start — ghi cả hai như trên đĩa). Boot #179 sống
  05:12:25Z → 07:21:21Z = **7.772 s** (~2h10m).
- **Boot mới #180 (ĐỀ XUẤT — parent xác nhận số hiệu):** btime **1796368881** =
  07:21:21Z, boot_id **`e94fd474-314d-43da-a9bd-3eefc461e91c`**. `journalctl --list-boots`
  chỉ còn 1 boot (e94fd474…, first entry 07:21:38Z) — journal không giữ #179 (volatile).
  `dmesg: read kernel buffer failed: Operation not permitted` (EPERM container — như
  selfcheck #179; F-192-T8-3 vẫn mở về gst-plugin-scanner).
- **Reboot KHÔNG lên kế hoạch:** brief đợt 231 không có reboot; không luồng nào báo
  reboot trong đợt (T56-231 đã đóng từ 06:07Z; T01-231 survey #179 18/18 khớp lúc
  ~06:00Z). Nguyên nhân reboot: **CHƯA XÁC ĐỊNH** (host-side? cell restart? — T7-232/
  T2-232 điều tra qua muse.db/scheduler events; T8 chỉ ghi nhận thời điểm + hệ quả).
- **Hệ quả trực tiếp:** driver harness (pid 471494) + Xvfb :199 + vite :5390/:5490 +
  node probe 86n2 + RAM sampler đều chết; summary/.out đóng băng ở mtime 07:18Z;
  probe log 86n2 đóng băng ở 07:21:51Z. Chromium ×3 chưa chạy. **T9-231 daemon
  (`sampler-autotrigger.py --dry-run`) KHỞI ĐỘNG LẠI sau reboot lúc 07:23:00Z
  (pid 1944, STARTED Fri Dec 4 07:23:00Z)** — T9 vẫn đang chạy sau reboot (chưa đóng
  lúc T8 viết LIMITS — xem §9).
- **Trạng thái đĩa sau reboot: NGUYÊN VẸN** (mọi log/summary/script/l10-report đọc được
  đầy đủ; không mất file T8). T8 KHÔNG chạy lại pha nào trên #180 (brief: mọi pha trên
  #179; POSTBOOT #180 chưa có — thuộc T56-232 nếu parent giao; chạy lại trên #180 sẽ
  trộn boot và phá tính so sánh).
- **Hệ quả cho (m)/ENOSPC:** FINAL #179 nay xác định được (boot đã chết 07:21:21Z) —
  thuộc **T2-232** (số thô parent-đo (b)-230: 44.590/44.684/44.750 ms, eid 13215–13217).
  Prefreeze #179 + ENOSPC FINAL #179 thuộc **T9-231/T2-232** (T9 đo; xem §9).

## §5. POSTBOOT #179 GATE — PASS (trên #179; #180 chưa có POSTBOOT)

- **POSTBOOT #179: PASS.** Cờ `hidden_files/round231-t56/POSTBOOT_PASS` 325 B / md5
  `b91e32a7`, ghi 06:07:01Z, poll=1, mode `repair-som-quyet-h` (T56-231): boot
  2da672dd, btime 05:12:25Z, dpkg 1727 dòng, cache 173 .deb, lists 68; postboot PASS
  poll1 độc lập exit 0 lúc 06:06:53Z. Cờ cũ #178 giữ nguyên `POSTBOOT_PASS-82de4239`
  (315 B / `97df827d`). Poll0 FAIL 05:46:08Z (thiếu libEGL.so.1, gstreamer1.0-plugins-bad
  + gstreamer1.0-gl, GST hệ thống 119/269); repair 05:46:51Z–~06:03Z (apt-get update
  ~16 phút, mirror chậm, 1 dòng Err backports nhưng hoàn tất; cài 6 gói).
- **Waiter T8:** pid 450566, bắt đầu 06:04:48Z, deadline 07:30Z, epoch 1796369400.
  **GATE MET 06:51:49Z (poll 48: t4=1 postboot231=1)** — T4-231 đóng cờ 06:51Z
  (LIMITS 39.767 B + .done 0 B, `docs/PHASE9_ROUND231_T4_LIMITS.md`).
- **Gate-check tay trước harness: PASS 06:52:41Z** (2/2 W1+DECODE vắng; boot 2da672dd,
  btime 1796361145). Harness bắt đầu 06:52:45Z trên #179.
- **Gate-check tay trước khi viết LIMITS này: PASS 07:26:29Z** (2/2 W1+DECODE vắng;
  boot hiện tại e94fd474 #180, btime 1796368881 — script chỉ báo boot hiện tại, không
  assert EXPECT_BOOT; marker vắng là điều kiện tuân thủ cho lần ghi này; LIMITS này
  ghi lại đo đạc trên #179, viết trên #180 sau reboot — ghi rõ để parent/T10 đối
  chiếu).
- **POSTBOOT #180: CHƯA CÓ** (không thuộc đợt 231 — T56-231 đã đóng trước reboot;
  nếu parent cần thì thuộc T56-232). T8 không tự làm postboot cho #180.

## §6. Marker per-block trong test suite — ĐÃ TRIỂN KHAI (nợ §13 agg-230) + đề xuất

### Hiện trạng (đợt 231 — đã làm)

- **Test suite 230 KHÔNG có kiểm marker per-block** (chỉ gate-check lúc bắt đầu —
  nguyên nhân F-230-T8-1). Đợt 231 T8 **ĐÃ TRIỂN KHAI**:
  - Script mới `marker-gate-231t8.sh` (kiểm 1 lần, không sleep, không ghi file, chỉ
    stdout; hỗ trợ `$T8_MARKER_EXTRA` cho test).
  - Tích hợp guard vào cả 3 test script: `test-bootcheck-waiter` (guard W0/W1/W2/W3/
    C1/C2/G1–G5/H1 + log-truncate + fake-setup với cờ SETUP_OK), `test-fail-loud`
    (guard T2/T3/T4/T5), `test-waiter-glob` (guard W1–W7). Khối bị hold → SKIP (không
    PASS/FAIL); exit 2 = chưa đủ dữ kiện (chạy lại sau khi marker vắng).
  - Thêm test **M1a/M1b** (marker_gate tự kiểm với extra giả) vào bootcheck → tổng
    **15 check**.
  - Sửa bug: 5/5 G-blocks ban đầu thiếu nhánh else-skip (đã sửa bằng script python).
- **Kiểm chứng sau DECODE #1 đóng (gate-check PASS 05:59:57Z):** bootcheck **15/15**
  (gồm M1a/M1b mới), waiter-glob **18/18**, fail-loud **29/29**; **0 SKIP**;
  **không có `__pycache__`** (ast.parse không ghi).
- **Sửa root cause F-230-T8-1 trong driver:** đổi `python3 -m py_compile` →
  `PYTHONDONTWRITEBYTECODE=1 python3 -c "import ast,sys; ast.parse(...)"` trong
  pre-check của cả `run-webkit-231t8.sh` và `run-chromium-231t8.sh` (py_compile ghi
  .pyc — chính là cơ chế gây F-230-T8-1). T3 của test-fail-loud trích khối thật nên
  kiểm lại khối mới (29/29 PASS).

### Chưa làm — ĐỀ XUẤT (không tự ý sửa đợt này)

- **Kiểm marker trước mỗi pha trong driver harness** (`run-webkit`/`run-chromium`):
  trước mỗi lần launch pha, kiểm 1 lần; nếu marker hiện thì log MARKER-HOLD và chờ
  thay vì ghi log pha. Lý do chưa làm: thay đổi hành vi harness giữa đợt sẽ phá tính
  so sánh được với 230; chờ parent/T10 quyết. (P4-231 đã sửa gate wrapper theo hướng
  tương tự — kiểm gate TRƯỚC khi tạo file log, quy tắc đứng từ (j)-230.)
- Nợ này (kiểm marker trước MỖI khối ghi) nay đã thực hiện ở tầng test suite + pre-check
  driver; tầng run-one của harness là phần còn lại — đề xuất T8-232 triển khai sau khi
  parent quyết.

## §7. F-231-T8-1 — ỨNG VIÊN VI PHẠM DECODE (tự báo; parent/T10 phán; KHÔNG tự miễn)

- **DECODE #1 đợt 231: 05:50:57Z → 05:59:20Z** (marker của P3-231, smoke+long; xem §8).
  Cửa mở giữa lúc T8 đang chạy test suite / sửa script.
- **Các lần ghi của T8 TRONG cửa (chắc chắn theo mtime):**
  1. `/tmp/transform-231.py` — sửa **05:52:34Z** (2 lần muse.edit: sửa T5 + làm
     re-runnable).
  2. Toàn bộ **20 file trong `round231-t8/`** (*.sh/*.py/*.mjs) — ghi lại **05:53:18Z**
     bởi `sed -i 's/230T8/231T8/g; s/230t8/231t8/g'` (chỉ đổi nhãn chuỗi, không đổi
     hành vi).
- **Thời điểm KHÔNG xác định được** (mtime bị sed 05:53:18Z ghi đè): lần chạy lại
  transform + sửa G-fix cho 3 test script (có thể trước hoặc sau 05:50:57Z — không
  chứng minh được từ đĩa).
- Tất cả chỉ chạm thư mục riêng của T8 + /tmp script của chính T8; không chạm
  probe/vite/media/summary của luồng khác; không chia sẻ trạng thái với probe P3.
- **Nguyên nhân gốc:** chạy exec ghi file mà không gate-check mới (gate PASS cuối là
  05:47:49Z, ~3 phút trước khi DECODE mở). Bài học/quy trình sửa: gate-check (hoặc ls
  marker) ngay trước MỌI exec ghi file, không chỉ trước test-suite — đã áp dụng từ sau
  sự kiện (mọi lần ghi hậu kỳ của T8 đều kiểm marker trong cùng exec ngay trước khi
  ghi, kể cả lần ghi LIMITS này — gate-check PASS 07:26:29Z).
- **Gate-check 05:53:02Z FAIL đúng luật** (DECODE hiện) nên test suite không chạy lúc
  đó; chạy lại sạch sau khi cửa đóng (15/15 + 18/18 + 29/29, xem §6).
- **Phán xét thuộc parent/T10** (theo (j)-230: mỗi vi phạm +1; tiền lệ F-230-T8-1 được
  phán KHÔNG vi phạm theo §7.1(2) — nhưng F-231-T8-1 là sự kiện mới, có 2 lần ghi
  chắc chắn trong cửa với mtime rõ ràng, T8 KHÔNG viện tiền lệ đó để tự miễn).

## §8. Các cửa DECODE/W1 đợt 231 (quan sát + đối chiếu)

### Cửa DECODE (theo marker của chính P3-231, §8 — 5 cửa)

| # | Pass P3 | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|---|
| #1 | smoke+long | 05:50:57 | 05:59:20 | smoke và long chung một cửa liên tục (long launch ngay sau smoke gỡ cờ 5 s) |
| #2 | a (longA-normal-a) | 06:14:51 | 06:18:46 | T4 poller-logged 06:14:55–06:19:27Z (sai số poll 45 s — khớp) |
| #3 | b | 06:23:43 | 06:27:37 | T4 kiểm HIỆN 06:26:11Z |
| #4 | c | 06:28:39 | 06:34:04 | T4 kiểm HIỆN 06:32:33Z |
| #5 | d | 06:34:37 | 06:39:01 | T4 kiểm HIỆN 06:38:41Z, VẮNG 06:44:50Z |

- T4 poller-logged #1: 05:51:28–05:59:48Z (11 poll có cờ, #5–#15); #2: 06:14:55–
  06:19:27Z (6 poll, #36–#41) — khớp cửa P3 trong sai số poll.
- T2-231 §8.3 quan sát: hiện 06:14:51Z (đóng trước 06:21:13Z); hiện 06:23:43Z (đóng
  trước 06:29:23Z); hiện ~06:33Z (đóng trước ~06:34:54Z); hiện ~06:37Z (đóng trước
  06:39:38Z) — khớp #2/#3/#4/#5 của P3 (độ chi tiết kiểm tay).
- **T8 tự kiểm:** DECODE hiện lúc poll của T8 05:59:34Z là **VẮNG** (cửa #1 đã đóng
  05:59:20Z theo P3); HIỆN không còn sau 06:39:01Z (T8 kiểm vắng 06:55:00Z trước khi
  chạy harness và 07:25:02Z sau reboot). Trong lúc harness chạy (06:52:45–07:21:52Z)
  không có cửa DECODE nào (P3 đã đóng 06:48Z; không luồng nào mở probe decode sau
  06:39:01Z).

### Cửa W1

- **W1a: mở 06:19:27Z, đóng trước 06:22:59Z** (T4 attempt1; T2 quan sát hiện 06:19:27Z,
  đóng trước 06:24:57Z). T4 quét mtime 360.128 file: **0 file trong W1a** (xem T4-231
  §7). T8 không ghi gì trong W1a (harness bắt đầu 06:52:45Z, sau khi W1a đóng).
- **Parent viết §14.2-230 lúc 05:59:54Z: rơi vào KHE SẠCH** giữa DECODE #1 (đóng
  05:59:20Z) và #2 (mở 06:14:51Z), và TRƯỚC khi W1a mở 06:19:27Z — **không trong cửa
  DECODE nào và không trong cửa W1 nào** (P3-231 §5 + T4-231 §8 cùng kết luận độc lập;
  T8 đối chiếu: poll của T8 VẮNG 05:59:34Z; P1 quan sát HIỆN 05:58:02Z / VẮNG 05:59:55Z
  — khớp với mốc gỡ marker 05:59:20Z của P3 trong sai số poll; mốc ghi của parent
  05:59:54.27Z muộn hơn mốc gỡ ~34 s). Phán xét thuộc T10/parent theo quy tắc mới
  (i)-230.

## §9. Đối chiếu các luồng khác (chỉ đọc — T8 không phán thay)

- **T01-231** (đóng ~06:00Z): survey #179 18/18 khớp; GAP §159 append 05:59:39Z (PRE
  1.582.651 B / `94fcb746` → POST 1.593.552 B / `ba4da3b6`, 2.957 dòng); lần append đầu
  ABORT 05:52:25Z đúng luật (DECODE mở); 0 vi phạm. GAP hiện tại **1.597.120 B /
  `2969c2a3`** (parent đính chính §159 lúc 06:11:27Z, dòng 2959 — ghi hợp pháp, không
  phải sóng lật). MEMORY.md `daf84397` không đổi.
- **T5-231** (đóng 05:59Z): replay #178 REPLAY ĐẦY ĐỦ (CHÍNH THỨC); #177 REPLAY ĐẦY ĐỦ
  (CHÍNH THỨC, verify 26/26); pin #177 KHÔNG GHIM (CHÍNH THỨC); pin #178 KHÔNG XÁC
  ĐỊNH ĐƯỢC (FINAL — đuôi mù 1.376 s); fold lần 19 GIỮ #16; repair chain GIỮ 10;
  verify v1 88/88 PASS. E-247 ghim #178 xác nhận lần 3. Phân loại #179 thuộc T5-232.
- **T56-231** (đóng ~06:07Z): POSTBOOT #179 PASS 06:07:01Z (xem §5); REDO cài lại
  05:49:07Z (unit md5 `c4b21575`, enabled; marker `115e8405`; dry-run REDO-SAME-BOOT
  05:49:20Z); **thử live CHƯA CÓ** (F-226-T8-9 VẪN MỞ — không reboot trong đợt trước
  07:21:37Z; reboot 07:21:37Z không phải reboot thử REDO có kế hoạch); prune 102: 0
  xóa, queue 59→59, tồn đọng 21 file; STALE 14; ENOSPC #179 thô prefreeze 39 dòng
  @06:07:46Z (38 home-assistant + 1 hatch-ca-trust.path @05:49:08Z — T2-231 quyết
  FINAL); lists 37→71 ĐÃ GIẢI THÍCH (ảnh chụp giữa chừng apt-get update) — ĐÓNG ở mức
  cơ chế; F-231-T56-1 tự báo (7 lần ghi đầu chỉ kiểm 3 đường gate); F-231-T56-2 (pgrep
  tự khớp, dương tính giả); F-231-T56-3 lệch đồng hồ reboot mẫu thứ 4 (28 s);
  watcher-231 pid 248680, START 05:46:08Z; khoảng không-watcher 230→231 = 33m15s.
- **T7-231** (đóng ~06:01Z): CA #62 KHÔNG TÍNH (run 262 SUCCEEDED, cf-cuối 5 s; verdict
  NHẠY theo viết-lại — đầu tiên kể từ #60; F-218-T7-1 trường hợp thứ 15, chuỗi nhạy
  0→1); họ CA 51→51 = 27S/16T/8F; SUCCEEDED 0→1. Run 263 ĐANG CHẠY (rid `70303ecd`,
  sched 05:35:51Z, dispatch +0,051 s, boot #179) — verdict thuộc T7-232 (run 263 chạy
  qua reboot 07:21:37Z — T7-232 xem xét). OUTAGE 0 gap vượt 1.900 s; DR CHẾT — NGUYÊN
  NHÂN UNDETERMINED.
- **T2-231** (đóng 06:44:01Z; LIMITS 26.289 B / `b29e5305` pre-§13): (m) FINAL #178 = 1
  (đề xuất, robust STRONG), n 87/102 → 88/103 (đề xuất); ENOSPC FINAL #178 =
  UNDETERMINED (fail-closed, đuôi 23m20s), chuỗi 81 → 82 (đề xuất); prefreeze #178 =
  149 @04:49:05Z; Blind #72 (merged 24.972 marks; R 1.344 s MỞ, S 3.235 s MỞ, T 627 s
  ĐÓNG, U max gap 43.248 s MỚI — không thêm hole mới, ứng viên T2-232; jump witness
  FALSE — `proc_cade6b00631e.log`); EPERM #148: sóng TẮT lần thứ 12 liên tiếp;
  hole-recheck #28: ALL 37 hole NEW=0; evidence-check 0/41 + 0/349 present, NEW missing
  0; (m) #56 attempt 72: TỔNG GIỮ 222, STILL CONDITIONAL, +0 (lần thứ 11 liên tiếp
  +0); token_usage check #7: 0 rows. T2 tự kiểm 0 vi phạm W1/DECODE (phần T2); 2 lần
  thử bị chặn đúng luật (ABORT, 0 byte ghi).
- **T4-231** (đóng 06:51Z; LIMITS 39.767 B): yên #98 **1/1 lượt hợp lệ** (att1, median
  50,0, LOP B 5/5, 0 spike ≥3,0) — chuỗi 0-valid **2 → 0**; P3' 62 → 63; sổ đề xuất
  169/172 distinct, occ 246/260 (CHƯA thăng cấp); median n=57 → 58, mean 47,9737 →
  48,0086; labellag (b) 0 occ GIỮ 0; lag5 0 event, chuỗi 0 → 1; W1 0 ứng viên vi phạm
  (quét 360.128 file, 0 mtime trong W1a); DECODE 0 vi phạm từ phía chính T4.
- **P1-231** (đóng ~06:12Z): E20 ĐẠT (duck × pan −1 đối xứng +1 trong 0,00 dB, độ sâu
  0,66/0,66 dB). B2 20× KHÔNG tái hiện (12/20 vs OP 11/20, Fisher p=1,0) — đầu mối 2/10
  đợt 230 là nhiễu cỡ mẫu nhỏ; BC 5/10 trung tính. Đệm nhánh nhạc đã duck LOẠI TRỪ HOÀN
  TOÀN (B1/B2/B3/BC 4/4 + two-pass đều không triệt artefact đuôi); **F-230-P1-1 ĐÓNG**
  với kết luận BÁC BỎ; không sửa code ship. Solo 59/59 PASS. W1 0 vi phạm → chuỗi 0
  vi phạm 2 → 3; DECODE 0 vi phạm (1 lần hoãn).
- **P2-231** (đóng 06:10Z): ĐẠT. Tone 0/56 sạch (max 0,046532 dB) — chuỗi 1 → 2; vid
  0/28 sạch (max 0,047944 dB) — **F-220-P2-2 ĐỦ ĐIỀU KIỆN ĐÓNG** (đợt sạch thứ 2 liên
  tiếp — đề xuất parent đóng). F-231-P2-1 tự báo DECODE (pan-c, chạy lại sạch).
  F-227-P2-2 GIỮ MỞ.
- **P3-231** (đóng ~06:48Z; LIMITS 43.804 B): J live **30/30** rebuild pha 1, 0 trượt;
  J15 offline 0/638, biên 0,318 s KHÔNG ĐỔI; D-sàn12 2/638; H3 thử nghiệm đợt 4 (CUỐI)
  **0/638**, nâng preload thật 203/638 (31,8%), TB 15,83 s; H2 0/638; N11b **n 31→33,
  median 2,588→2,475 s (ĐỔI, chuỗi 4)**, mean 3,177→3,107 s, ĐẠT 30/33 (P4 khớp từng
  số — mâu thuẫn F-230-P3-8 ĐÃ NGÃ NGŨ theo (l)-230); sampler v2 **CHẠY cho b/c/d**
  (early-rate 23,5% > 15%) — chuỗi TẮT (1) ĐỨT → BẬT; playFalse pha 1: 1 (pass d) —
  chuỗi sạch pha 1 (8 đợt, 223–230) **ĐỨT → 0**; pha 2: 1 (pass c) — chuỗi sạch pha 2
  (4 đợt) **ĐỨT → 0** (cùng 1 sự kiện tại ph 270,5 — playhead đóng băng 270,5, âm
  thanh vẫn chạy; theo hòa giải điều phối); re-decode 3/5, cộng dồn 51/75; drift 82 cụm; PFR 0/171; tsc 0
  lỗi, suite 139/139; smoke PASS (decode đầu 5,521 ms). P3 tự báo 0 vi phạm W1/DECODE
  (F-231-P3-12). P3 là chủ marker DECODE — các cửa §8 lấy theo P3 §8.
- **P4-231** (đóng ~06:50Z; LIMITS 51.184 B): harness 55/56 ×3 (chỉ N2a, lần 35,
  bit-identical); gate wrapper ĐÃ SỬA (kiểm gate TRƯỚC khi tạo file log; F-231-P4-9);
  sampler v2 BẬT (early-rate 23,5%); H3 đợt 4 CUỐI 0/638 miss; live = J15 (xác nhận
  lần 2); N11b n=33 (khớp P3); J12 GIỮ 16; W1 0 vi phạm (tự kiểm).
- **T9-231: CHƯA ĐÓNG lúc T8 viết LIMITS (~07:30Z).** Daemon sampler-autotrigger khởi
  động lại sau reboot lúc 07:23:00Z (pid 1944) — T9 vẫn chạy sau reboot. B2 #42 /
  live-check #50 / birefnet lần 80 / ENOSPC #179 prefreeze / pin #179 xem LIMITS
  T9-231 khi đóng. T4-231 §5 ghi lúc T4 đóng (~06:50Z): `b2-spikes.log` 163 entry
  SPIKE, đang cập nhật; 0 spike trong W1a 06:19:27–06:22:59Z; spike cuối trước cửa
  06:18:03Z (3,38) + 06:18:08Z (3,11) — trong cửa DECODE #2, không phải cửa đo.

### ỨNG VIÊN VI PHẠM DECODE đợt 231 (parent/T10 phán — T8 tổng hợp, không phán thay)

| # | Ứng viên | Bằng chứng | T8 ghi nhận |
|---|---|---|---|
| 1 | **F-231-P4-8** (P4 TỰ BÁO) | 7 lần ghi setup trong DECODE #1 (05:51:29–05:55:40Z: 2 script repo-1 + 4 script scratch + 1 `__pycache__`), vì setup không kiểm gate | P4 tự báo; parent/T10 phán có tính vi phạm hay không (xem P4-231 §7, P3-231 §8, T4-231 §7/§8) |
| 2 | **F-231-T2-?** (T2 CHƯA tự báo — T8 phát hiện khi đối chiếu) | `m56-231.log` mtime **06:34:54.703794808Z** (51.433 B — T8 stat trực tiếp trên đường goals-tree `hidden_files/round231-t2/m56-231.log`) rơi **17,7 s BÊN TRONG** cửa DECODE #5 của P3 (**06:34:37–06:39:01Z**, pass d). T2 §7.1/§10 dòng 5 ghi wrapper giữ output trong bộ nhớ, DECODE mở lúc kết thúc run, "chờ 60 s rồi ghi", "sạch sau 1 wait"; T2 tự kiểm 0 vi phạm (phần T2). T2 §8.3 tự quan sát "hiện ~06:33Z (đóng trước ~06:34:54Z)" (khớp #4 đóng 06:34:04Z) và "hiện ~06:37Z" (khớp #5) — T2 biết #5 mở quanh 06:37Z (lần thử append ADDENDUM 72 ~06:37Z bị ABORT vì DECODE HIỆN). | Hai cách đọc: (i) gate-check của wrapper diễn ra trong khe 33 s (06:34:04–06:34:37Z, sạch) nhưng lần ghi rơi 06:34:54Z sau khi #5 mở — check-then-write race (check sạch nhưng stale); (ii) giờ mở #5 của P3 lệch >17 s (yếu hơn — P3 §8 ghi marker 06:34:37Z; mốc 06:35:07Z trong P3 §5 là log probe "sampler v2 BAT", không phải marker). Giây chính xác của lần kiểm không ghi trong LIMITS T2. **T10/parent xác minh bằng log wrapper + marker.** T8 KHÔNG gán số F, KHÔNG phán. |
| 3 | **F-231-T8-1** (T8 TỰ BÁO, xem §7) | 2 lần ghi chắc chắn trong DECODE #1 (05:52:34Z, 05:53:18Z) + 1 lần không xác định thời điểm | Parent/T10 phán |

- **W1 đợt 231: 0 ứng viên vi phạm** (T4 quét 360.128 file, 0 mtime trong W1a;
  P1/P3/P4/T2 tự báo 0 vi phạm W1; T8: 0 lần ghi trong W1a; T9/T56 W1 chờ tự báo —
  T56/T01/T5/T7 không có file nào trong cửa W1 theo quét T4).
- **Chuỗi DECODE (mốc 13 theo (j)-230) — parent quyết:** 13 (0 vi phạm) / 14 (1 trong 3
  ứng viên tính) / 15 (2 tính) / 16 (cả 3 tính). T8 KHÔNG tự chọn.

## §10. Chuỗi (đầu vào parent (k)-230; đề xuất — parent phán)

| Chuỗi | 230 → 231 | Ghi chú |
|---|---|---|
| 6/6 harness | 0 GIỮ 0 | Đã 0 từ 230; harness 1/6 đợt này |
| 84l10 | 3 → **0 (ĐỨT)** | webkit 84l10 TIMEOUT 124 (chuỗi đếm pass liên tiếp) |
| 86n2-P1 | 0 GIỮ 0 | Đã 0 từ 230; pha 86n2 không hoàn chỉnh (theo lệ "P1 PASS trong pha HOÀN CHỈNH"; phương án Chromium đã bị parent BÁC ở (k)-230 nên chỉ ghi 0) |
| E4 | 18 → **20 (ĐỀ XUẤT)** | Hai sự kiện kẹt được V2/V4 bắt (§3); tiền lệ 230: 1 sự kiện → +1 |
| #35 | ? | **KHÔNG ĐỦ DỮ KIỆN — parent phán** (230: 12→13; T8 không có định nghĩa chính xác của #35 trong hồ sơ đọc được — không đoán) |
| O8 | 5/5 GIỮ | Không đo đợt này (reboot) — không đứt |
| B1/B2 | 0 GIỮ 0 | Đã đứt từ 230; trigger nổ 2 lần trên kẹt thật đợt này |
| V5 LIVE | 15/15 GIỮ | Không đo; kẹt do V2/V4 bắt, V5 không nổ và không chứng minh được là miss (như (k)-230; parent có thể phán khác) |
| #36 không-tái-diễn | 3 → ? | **Parent phán** (86n2 kẹt lại nhưng chữ ký khác #37; 84l10 kẹt lần đầu) |
| Kẹt cộng dồn | 37 → **39 (ĐỀ XUẤT)** | Hai sự kiện mới (§3); parent gán số #38/#39 |
| W1 | 0 → **1 (ĐỀ XUẤT)** | Nếu 0 vi phạm W1 đợt 231 (tiền lệ đợt 179: đợt sạch đầu tiên sau khi đứt thì chuỗi tính lại từ 1); chờ T9/T56 tự báo + parent tự kiểm quy trình đóng sổ của chính parent theo (i)-230 |
| DECODE | 13 → 13/14/15/16 | Tùy phán 3 ứng viên §9 (mỗi vi phạm +1 theo (j)-230) |
| Yên (0-valid) | 2 → **0** | Yên #98 1/1 (T4-231) |
| P3' | 62 → 63 | T4-231 (sổ đề xuất 169/172 distinct, occ 246/260 — CHƯA thăng cấp) |
| Median yên | n=57 → 58, mean 47,9737 → 48,0086 | T4-231 |
| N11b | n=31 → 33, median 2,588 → 2,475 s (ĐỔI, chuỗi 4), ĐẠT 30/33 | P3/P4 khớp từng số |
| H3 | Thử nghiệm ĐÓNG sau 231 | Đợt 4 cuối: 0/638 miss; live GIỮ J15 ở 15 s |
| Sampler v2 | TẮT (1) → **BẬT** | Early-rate 23,5% > 15% |
| playFalse pha 1 / pha 2 | Chuỗi sạch 8 đợt / 4 đợt → **0 / 0 (ĐỨT)** | Mỗi pha 1 sự kiện (P3-231) |
| POSTBOOT | #179 CÓ (06:07:01Z) | #180 CHƯA CÓ |
| Boot | #179 (05:12:25Z–07:21:21Z, sống 7.772 s) | #180 (ĐỀ XUẤT; btime 1796368881 = 07:21:21Z) |

## §11. Tự kiểm (mọi lần ghi của T8-231 + gate lúc ghi)

| # | Thời gian (Z) | Ghi | Gate lúc ghi | Kết quả |
|---|---|---|---|---|
| 1 | 05:52:34 | `/tmp/transform-231.py` (2 lần muse.edit) | **DECODE #1 HIỆN** | **TRONG CỬA — F-231-T8-1 (§7)** |
| 2 | 05:53:18 | 20 file `round231-t8/` (sed đổi nhãn 230→231) | **DECODE #1 HIỆN** | **TRONG CỬA — F-231-T8-1 (§7)** |
| 3 | ? (mtime bị sed ghi đè) | Chạy lại transform + sửa G-fix 3 test script | Không xác định | **F-231-T8-1, phần không chứng minh được (§7)** |
| 4 | ~05:59–06:04 | Test suite (15/15 + 18/18 + 29/29), fixture rebuild, selfcheck-postboot | Sạch (gate PASS 05:59:57Z; DECODE #1 đóng 05:59:20Z) | OK |
| 5 | 06:04:48 | Waiter start (`smoke/wait-gate-231t8.log` + `.out`) | Sạch (khe giữa #1 đóng và #2 mở 06:14:51Z) | OK |
| 6 | 06:04:12–06:04:38 | Pre-check replay (4/4 ĐẠT) | Sạch | OK |
| 7 | 06:52:45–07:21:52 | Harness driver + phase logs (smoke/) | Sạch (gate PASS 06:52:41Z; không cửa DECODE/W1 nào trong lúc chạy — P3 đóng 06:48Z, W1a đóng 06:22:59Z; T8 kiểm vắng 06:55:00Z) | OK |
| 8 | 07:26:29+ | LIMITS này | Sạch (gate-check PASS 07:26:29Z, markers vắng; viết trên #180 sau reboot) | OK |
| 9 | sau LIMITS | `.done` + paths | Kiểm marker lại ngay trước khi ghi (theo (i)-230) | Xem §13 |

- **W1: 0 lần ghi của T8 trong W1a** (06:19:27–06:22:59Z) — 0 vi phạm W1 từ phía T8.
- **DECODE: 2 lần ghi chắc chắn trong cửa #1 + 1 lần không xác định** — F-231-T8-1 (§7).
- Log daemon (ram-sampler của chính driver harness) ghi trong lúc chạy — log thực thi
  của chính driver, miễn theo (p2) như T4 §7.

## §12. Nguồn quyết + (q) + cờ đã nộp

- **Nguồn quyết:** aggregate-230 **BẢN PARENT 75.937 B / md5 `0cfd825b`** (§14.2-230,
  parent viết 05:59:54Z, 19 bullet (a)–(s) — T8 đọc toàn văn trực tiếp). Khi T8 mở
  lượt (~05:45Z) aggregate-230 vẫn là bản T10 51.546 B / `55da3b3e` (§14.2 TRỐNG —
  khớp brief điều phối; parent viết §14.2-230 trong lúc đợt 231 đang chạy, rơi vào khe
  sạch — xem §8). GAP **1.597.120 B / `2969c2a3`** (sau đính chính §159 của parent
  06:11:27Z). MEMORY.md `daf84397` không đổi lúc T8 kiểm.
- **Hai lỗi trong chính aggregate-230** (P2-231 phát hiện, điều phối xác minh dòng 13,
  giữ nguyên làm bằng chứng): dòng 13 ghi "(§14.2 do parent viết 03:20:39Z, 19 bullet
  (a)–(s), đợt sạch thứ 21)" — (1) "03:20:39Z" SAI (giờ viết thật 05:59:54Z; 03:20:39Z
  là mtime aggregate-229); (2) "đợt sạch thứ 21" MÂU THUẪN bullet (a) "ĐỢT SẠCH THỨ
  22". T10 ghi nhận để parent đính chính lúc đóng 231.
- **(q) chain — neo ĐÚNG theo hòa giải của điều phối (build-loop-log, mục P3+P4+T4
  ~06:55Z; neo parent-xác-nhận theo (q)-230, T7 + P4 đều trích): T10-231 trước 274 →
  sau 275; điều phối-231 = 276; parent-231 trước 276 → sau 277.** T8 lúc viết bản
  đầu đã dùng bản T4-231 §8(j) (272→273/274/274→275) — **bản T4 SAI −2** theo hòa
  giải trên (điều phối xác minh: T4 ghi sai dòng 460 LIMITS T4); đã đính chính tại
  đây trước khi nộp cờ.
- **Biến thể (q) còn lại (1-off, parent xác nhận):** T2-231 §0 và T7-231 §0 cùng ghi
  T10-231 274→275; điều phối-231 = 276; nhưng parent-231 **trước 275 → sau 276**
  (thấp hơn neo hòa giải 1 ở bước parent). Neo hòa giải (276→277) là bản tuần tự
  (parent bắt đầu từ 276 nơi điều phối dừng); T8 dùng neo hòa giải làm chính.
- **Nợ đứng liên quan T8:** F-226-T8-9 (REDO) **VẪN MỞ** — unit đã cài lại ở 231
  (T56-231) nhưng thử live CHƯA CÓ (reboot 07:21:37Z không phải reboot thử REDO có kế
  hoạch); F-192-T8-3 **VẪN MỞ** — gst-plugin-scanner VẮNG trên #179 (selfcheck
  06:03:48Z) và dmesg EPERM vẫn còn trên #180; F-231-T8-1 chờ parent/T10 phán (§7);
  kẹt #37 (F-230-T8-2) + 2 sự kiện mới §3 chờ parent gán số.
- **Nợ đứng khác (không thuộc T8):** G1 / ci-security.yml 403 / TTS 39 chờ user; file
  oversize 6,4 MB chưa quyết; OUTAGE #13 nguyên nhân UNDETERMINED; E-247 VẪN ĐÓNG;
  F-220-P2-2 đủ điều kiện đóng (đề xuất parent — P2-231); sổ đề xuất 169/172 CHƯA
  thăng cấp (parent quyết riêng); GAP §159 thuộc T01-231 (parent xem xét/đính chính
  lúc đóng 231); run 263 verdict thuộc T7-232 (chạy qua reboot).
- **Cờ đã nộp (T8-231):** LIMITS này (`docs/PHASE9_ROUND231_T8_LIMITS.md`); `.done`
  (`docs/PHASE9_ROUND231_T8_LIMITS.md.done`, 0 B — theo lệ T8-230 trên đĩa: .done nằm
  ở docs/, KHÔNG ở goals-tree; xem §13) + bản sao LIMITS/.done trong
  `hidden_files/round231-t8/`; paths
  (`~/workspace/repo-1-push/paths-loop/phase9-round231-t8.txt`, NUL-delimited, có \0
  cuối — xem §13). **KHÔNG PUSH.**

## §13. Phụ lục — fixture / selfcheck / pre-check replay (trên boot #179, trước harness)

- **Fixture rebuild (rc=0, khớp đợt 125):** hevc `ba0c7c62`, i7 `f05daed8`, h-30s
  `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy byte-identical h-30s; blend `f1e277f0` /
  `f4c35a6a`.
- **Selfcheck-postboot #179 (06:03:48Z):** lib 6/6 CO; gst-inspect 1624; plugin.so 269;
  dpkg.log 1727 dòng (tăng từ 1519 — apt replay); apt cache 173, lists 68; RAM avail
  2064 MB; balloon 4.432.100 kB; **gst-plugin-scanner VẮNG** (F-192-T8-3 vẫn mở);
  dmesg EPERM; journalctl -k không entry.
- **Pre-check replay đủ 4/4 ĐẠT** (06:04:12–06:04:38Z): replay-1c C5.1 ĐẠT (kẹt-164
  TRIGGER @125s, 0 FP); replay-f-fix V2+V4 15/15 stall, FP 0 — ĐẠT; replay-wallclock V5
  ĐẠT (77 log khớp); planb-b2-offline 8/8 (5 TRIGGER + 3 OK).
- **Test suite (sau DECODE #1 đóng, gate PASS 05:59:57Z):** bootcheck 15/15 (gồm
  M1a/M1b), waiter-glob 18/18, fail-loud 29/29; 0 SKIP; không `__pycache__`.

## §14. Kiểm chứng sau ghi (điền sau khi ghi .done + paths)

- LIMITS (nội dung trước khi điền §13–§14): **38.526 B / md5
  `ed198ea0ee1657f4bbfaa1a474da079a`** / mtime 07:34:48Z (đường repo-1; ghi trong khe
  sạch, marker vẫn vắng khi kiểm lại 07:35:41Z). Bản cuối sau khi điền §13–§14:
  size/md5 đo sau lần sửa cuối — xem báo cáo điều phối (file không tự trích md5 của
  chính nó để tránh hồi quy).
- .done: **0 B / md5 `d41d8cd98f00b204e9800998ecf8427e`** / mtime 07:34:48Z
  (`docs/PHASE9_ROUND231_T8_LIMITS.md.done`).
- paths: **8.401 B / md5 `b8f0c63daf27c2c26aadf9a7106a44f2`** / mtime 07:34:48Z —
  NUL-delimited (có \0 cuối), **126 entry** (đã kiểm bằng od -c ở 230 + đếm bằng
  python). Chỉ file text (loại png/mp4/chrome-userdata/.pyc/`__pycache__`).
- Bằng chứng kẹt (md5 trên đường repo-1): summary
  `9471ab049445bd6f2bb29a1bed6b3465`; harness .out
  `715799f06d23ec1a3e4563626df4b060`; ram log
  `58b3a1135d9e44e64f8ee08f7c094149`; 84l10 log
  `923da37d80876bc228b5d4bc494d4ab9`; 86n2 log
  `7af90a825375d8884476ed3cd5260541`; l10 report json
  `e1ebbc9ff49ab1e0b7ed16a798a3872b`.
- Bản sao LIMITS/.done trong `hidden_files/round231-t8/` được copy lại SAU khi điền
  §13–§14 (khớp bản docs/).
- Kiểm marker sau khi hạ cờ: vắng cả 5 path lúc 07:35:41Z. T8-231 đóng cờ 07:34:48Z,
  trong hạn cờ (~08:00Z) và hạn cứng (08:35:51Z).
