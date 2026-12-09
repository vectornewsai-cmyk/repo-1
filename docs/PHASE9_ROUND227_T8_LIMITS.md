# PHASE9_ROUND227_T8_LIMITS.md — T8 đợt 227 (harness 5/6 + kẹt #36 + O8 3/3 trên boot #173)

T8-227 — Editing Core — Audio Mixer, đợt thứ 37 theo hướng mới.
Đợt 227 mở lượt cron 15:35:51 +07 01/12/2026 (= 08:35:51Z, run 240) trên boot #172.
Hạn cờ ~11:00Z, hạn cứng 11:35:51Z 01/12/2026. T8 đóng cờ 10:29Z (trong hạn cứng).

## §0. Verdict — HARNESS 5/6 KHÔNG ĐẠT (kẹt #36 WebKit 84l10) + O8 3/3

- **Harness 6/6: 5/6 — KHÔNG ĐẠT.** WebKit 84l10 exit=124 TIMEOUT (kẹt #36, xem §5–§6);
  WebKit 85m4 ✓ + WebKit 86n2-hb128 ✓ + Chromium 3/3 ✓, toàn exit=0, live_diags=0.
  Chạy 09:54:37–10:24:09Z trên boot **#173** (sau reboot 09:25:45Z — xem §1).
- **O8: 3/3 — ĐẠT.** WebKit attempt1 21/21 + attempt2 21/21 + Chromium 21/21 (xem §7).
- **E4: PASS (đề xuất) 14/14 → 15/15** — W1-lần1 WebKit đồng bộ sau 0,1 s (<2 s), có log 09:54:59Z;
  caveat: driver không chạy được dòng E4 PASS vì pha timeout ở W2 (xem §8).
- **86n2-P1: PASS — chuỗi 43 → 44 (đề xuất).** P1 PASS WebKit 10:13:14Z (Chromium cũng PASS).
- **B1 (harness live): 1 trigger (kẹt #36) — chuỗi 17 → 0 (đề xuất). B2 (harness live): 1 trigger — chuỗi 18 → 0 (đề xuất).**
- **Kẹt mới #36 — cộng dồn 35 → 36 (đề xuất). Kẹt #35 KHÔNG TÁI HIỆN lần thứ 10 liên tiếp** (WebKit 85m4 P3 PASS 10:11:18Z).
- **FULL PASS đợt 227: KHÔNG** (chân harness 5/6 ✗; chân yên ĐẠT — xem §9).
- Hai nhiệm vụ nợ F-226-T8-8 (waiter 3 đường .done) + F-226-T8-10 (BOOT-CHECK) **ĐÃ HOÀN THÀNH + test 13/13 PASS** (xem §2).
  Thêm mới: helper gate-check 2 lần (luật W1/DECODE hợp nhất) + BOOT-CHECK cho O8 driver (xem §3).

## §1. Timeline đợt 227 (giờ Z 01/12/2026)

| Thời điểm | Sự kiện |
|---|---|
| 08:35:51Z | Đợt mở (run 240) trên boot #172 (btime 07:25:36Z, boot_id `11d65114`) |
| 08:37:39Z | T8 kiểm boot #172 (btime/boot_id/uptime -s khớp brief) + kiểm nguồn lần 1 — KHỚP hết |
| 08:39:11Z | POSTBOOT #172 CÓ (T56-227, poll0, replay-day-du) |
| 08:39:41Z | GAP §154 append HỢP PHÁP (T01-227) — GAP mới 1.541.235 B / `79c8fa63` (xác minh byte-exact 08:41:05Z) |
| 08:39:51Z | Waiter T8 (phiên 1) bắt đầu poll (t4 + postboot172), deadline 10:50Z |
| 08:39–08:41Z | Pre-checks trên #172: replay-1c C5.1 ĐẠT; replay-f-fix 15/15; wallclock V5 ĐẠT; planb-b2 8/8; selfcheck lib 6/6, GST 269 .so, gst-inspect CÓ; chrome probe exit 0 (cần `--no-sandbox`) |
| 09:12–09:20Z | T4-227 attempt1 + attempt2 trên #172 (att2 HỢP LỆ → poller thoát sớm) |
| 09:25:45Z | **REBOOT #172 → #173** (VM reboot; #172 sống 7.209 s) — waiter + watcher + poller T4 chết theo |
| 09:26:10Z | Waiter phiên 1 bị SIGTERM (poll cuối 47, `t4=0 postboot172=1`) |
| 09:28Z | T4-227 đóng cờ (.done chỉ ở `docs/`, 0 B — xem F-226-T8-8) |
| 09:27–09:28Z | T8 kiểm nguồn lần 3 — KHỚP hết; cập nhật driver + waiter sang boot #173; test lại 13/13 PASS; viết note nhờ T56-227 REDO làm POSTBOOT #173 |
| 09:28:48Z | Waiter T8 (phiên 2) bắt đầu poll (t4 + postboot173), deadline 10:50Z |
| 09:53:47Z | POSTBOOT #173 CÓ (T56-227 REDO, poll=1, repair-som-quyet-h) |
| 09:53:48Z | **GATE-MET** (waiter phiên 2: t4=1 postboot173=1) |
| 09:53:54Z | T8 xác minh tay gate (boot #173 + T4 .done + POSTBOOT #173 + nguồn lần 4 + gate-check) — đủ |
| 09:54:19Z | Fixture rebuild xong trên #173, md5 khớp đợt 125 cả 4 file |
| 09:54:37–10:24:09Z | **HARNESS 6/6 trên #173: 5/6** (WebKit 84l10 kẹt #36 exit=124; còn lại exit=0) |
| 10:25:33–10:28:12Z | **O8: 3/3** (21/21 ×3, toàn exit=0) |
| 10:29:26Z | Kiểm nguồn lần cuối — KHỚP hết; đóng cờ |

## §2. Nợ F-226-T8-8 + F-226-T8-10 — ĐÃ XONG, test 13/13 PASS

### F-226-T8-8 — waiter kiểm cả 3 đường .done của T4 (mới, đợt 227)

- **Nguyên nhân gốc:** T4-226 đổi tên .done thành `PHASE9_ROUND226_T4_LIMITS.md.done`
  nên waiter kiểm đúng tên `.done` MISS suốt (t4=0 dù T4 đã đóng 07:14Z).
- **Sửa (`wait-gate-227t8.sh`):** chấp nhận cả 3 đường: `$G/round227-t4/.done`,
  `$G/round227-t4/PHASE9_ROUND227_T4_LIMITS.md.done`,
  `docs/PHASE9_ROUND227_T4_LIMITS.md.done`.
- **BẰNG CHỨNG SỬA NÀY CẦN THIẾT:** T4-227 đóng cờ mà .done **chỉ tồn tại ở đường thứ 3**
  (`docs/PHASE9_ROUND227_T4_LIMITS.md.done`, 0 B, 09:28Z) — hai đường đầu KHÔNG có file.
  Waiter cũ (chỉ 2 đường trong round227-t4) đã MISS; waiter mới GATE-MET 09:53:48Z.
- **Đề xuất luật tên .done thống nhất (cho parent/T10):** giữ tên `.done` trong thư mục luồng
  NHƯ mọi đợt trước (T4-225 trở về trước) — hoặc, nếu T4 đổi tên, waiter kiểm `*.done` + `.done`
  ở cả hai nơi (thư mục luồng + `docs/`). T8-227 đã làm vế thứ hai trong waiter của mình.
- **Test `test-bootcheck-waiter-227t8.sh`: G1/G2/G3 PASS** (3 đường .done đều GATE-MET exit 0),
  G4 PASS (thiếu POSTBOOT → GATE-NOT-MET exit 1), G5 PASS (W1 hiện → KHÔNG ghi file, buffer ra stdout).

### F-226-T8-10 — BOOT-CHECK trước khi chạy lại driver sau gián đoạn (mới, đợt 227)

- **Nguyên nhân gốc:** đợt 226 lần 2, T8 chạy lại driver TRƯỚC khi kiểm boot (chạy mù trên boot lạnh #172).
- **Sửa (cả 3 driver: `run-webkit-227t8.sh`, `run-chromium-227t8.sh`, `o8-driver-227t8.sh`):**
  khối `# BOOT-CHECK-START/END` ngay sau FAIL-LOUD-PRECHECK (O8: ngay sau `: > "$LOG"`,
  trước mọi cp/lock): so sánh boot_id + btime hiện tại với kỳ vọng (env `T8_EXPECT_BOOT` /
  `T8_EXPECT_BTIME`, mặc định theo brief); mismatch → ghi `BOOT-MISMATCH` vào summary/log + exit 1,
  KHÔNG chạy pha nào, KHÔNG khởi động Xvfb, KHÔNG lấy lock.
- **Checklist chạy driver (đứng từ đợt 227):** (1) kiểm boot_id/btime hiện tại;
  (2) kiểm gate W1/DECODE 2 lần (xem §3); (3) kiểm fixture md5; (4) mới chạy driver.
  Bước (1) nay nằm TRONG driver (fail nhanh), không chỉ trong checklist tay.
- **Test: W1/W2/W3 + C1/C2 PASS** (sai boot → exit 1 + BOOT-MISMATCH; sai btime → exit 1;
  đúng boot #173 → exit 0 + BOOT-CHECK-OK — cả 2 driver harness); O8 test riêng PASS
  (sai boot → exit 1 + BOOT-MISMATCH, chưa copy media nào — `o8-227t8.log` làm chứng).
- **Bằng chứng BOOT-CHECK hoạt động trên đĩa thật:** harness đợt này in `BOOT-CHECK-OK:
  boot ea6a7aec... btime 1796117145` lúc 09:54:37Z trước mọi pha (xem §5).

### Test cũ `test-waiter-glob-227t8.sh` — LỖI THỜI, KHÔNG DÙNG (ghi rõ, không giấu)

- Chạy lại sau khi đổi boot: **8/14 PASS, 6 FAIL** — cả 6 FAIL đều do test này hard-code
  boot #171 (`5a83b732`, POSTBOOT #171) trong khi waiter 227 chờ #173.
  Đây là lỗi của BẢN TEST (stale sau reboot), không phải lỗi waiter.
- `test-bootcheck-waiter-227t8.sh` (13/13 PASS) là bộ test hiện hành, phủ toàn bộ hành vi
  của test cũ trên boot đúng + thêm đường .done thứ 3. Test cũ GIỮ NGUYÊN làm bằng chứng
  (không sửa cho khớp boot mới — tránh hai bộ test trùng nhau), ghi rõ trạng thái này.

## §3. Helper gate-check 2 lần (luật W1/DECODE hợp nhất T2-226 §7, hiệu lực từ đợt 227)

- `gate-check-227t8.sh [label]`: kiểm cả 3 đường W1 + 2 đường DECODE, 2 lần cách nhau 5 s;
  exit 0 chỉ khi cả 2 lần đều sạch; exit 1 + in tên marker nếu bất kỳ lần nào có marker.
- Dùng TRƯỚC MỌI lần chạy driver (harness-run1 09:54:36Z PASS, o8-run1 10:25:33Z PASS),
  trước pre-check chrome probe (08:40:40Z PASS), trước selfcheck #173 (10:29:15Z PASS),
  và trước khi viết LIMITS này (write-limits 10:29:26Z PASS).
- Test H1 trong `test-bootcheck-waiter-227t8.sh`: PASS (marker vắng → exit 0 PASS 2/2).

## §4. Pre-checks — TẤT CẢ PASS (trên #172, trừ selfcheck #173 lúc 10:29Z)

| Pre-check | Kết quả |
|---|---|
| `replay-1c-227t8.py` | C5.1 ĐẠT (RUNSPAN trigger @125 s, 0 FP trên log sạch) |
| `replay-f-fix-227t8.py` | V2 10/10 + V4 5/5 = **15/15 stall, FP 0** |
| `replay-wallclock-227t8.py` | **V5 ĐẠT** (5/5 blind stall, 0 FP trên 44 clean log duy nhất); hồi quy check-fresh vs 197t8.py **77/77 MATCH** |
| `planb-b2-offline-227t8.py` | **8/8 như thiết kế** (5 TRIGGER @125 s + 3 OK) |
| `selfcheck-postboot-227t8.sh` (#172, 08:40Z) | lib 6/6 CÓ, GST plugin dir 269 .so, libgst\* 79, gst-inspect CÓ (1.624 plugin), dpkg.log 1.519 dòng, apt cache 175, lists 30 |
| `selfcheck-postboot-227t8.sh` (#173, 10:29Z) | lib 6/6 CÓ, GST plugin dir 269 .so, libgst\* 79, **gst-inspect-1.0 VANG** (mẫu repair — xem §9, T5-227: gst-inspect vắng ở mọi repair) |
| Chrome headless probe | exit 0, `<html><head></head><body></body></html>` — CẦN `--no-sandbox` khi chạy root (lần đầu không cờ → exit 1, lỗi zygote) |
| Fixture rebuild (sau gate, #173) | md5 khớp đợt 125 cả 4 file: hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` |

## §5. Harness 6/6 — 5/6 KHÔNG ĐẠT (trên boot #173, 09:54:37–10:24:09Z)

`ALL DONE 10:24:09Z ec webkit: 84l10=124 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0`

| Pha | Exit | Kết quả |
|---|---|---|
| WebKit 84l10 (09:54:40–10:09:46Z) | **124 TIMEOUT** | **KẸT #36 — CÓ FAIL** (xem §6) |
| WebKit 85m4 (10:10:01–10:12:23Z) | 0 | KHÔNG FAIL — P1/P2/P3/P4×3/P5 PASS |
| WebKit 86n2-hb128 (10:12:38–10:16:40Z) | 0 | KHÔNG FAIL — **P1 PASS 10:13:14Z**, P2/P3/P4×3/P5 PASS, P6-wait đủ 90 s |
| Chromium 84l10 (10:16:55–10:17:56Z) | 0 | KHÔNG FAIL — W1×3 PASS, W2 PASS, E4 PASS |
| Chromium 85m4 (10:18:11–10:20:12Z) | 0 | KHÔNG FAIL — P1/P2/P3/P4×3/P5 PASS |
| Chromium 86n2-hb128 (10:20:27–10:24:09Z) | 0 | KHÔNG FAIL — P1 PASS 10:20:58Z, P3/P4×3/P5 PASS, P6-wait đủ 90 s |

- W1-lần1 WebKit đồng bộ sau **0,1 s** (09:54:59Z, delta=+1, errors=0); W1-lần2/3 PASS (delta=+1);
  report `l10-scratch/l10-webkit-loop-w1-report.json`: W1 rounds 3/3 ok=true, top ok=false (do W2).
- Chromium 84l10 W1-lần1/3 delta=+2 (artifact ghi đè ended còn bật — F-225-T8-4, đã biết);
  Chromium E4 PASS (tới cuối=true, restart 6→6, ct cuối=4, ended=true — KHÁC đợt 225 ended=false).
- GST trên #173 là symlink → debroot (mẫu repair); driver dùng DEBROOT cho pha WebKit như thiết kế (F-197-T8-1).
- Lock vite `t8-round227` sạch suốt lượt (TRỐNG trước harness; acquire/release đủ 6 pha, không kẹt).

## §6. Kẹt #36 — WebKit 84l10 W2 sampleFor đóng băng (H3 — WebKitGTK treo)

- **Diễn biến:** setup W1 xong 09:54:54Z; W1-lần1/2/3 PASS; W2 sampleFor đóng băng **từ mẫu đầu**
  (elapsed=5 s đã playhead=0,233 ct=0,234; không nhúc nhích suốt 177 dòng HB128, elapsed 5→866 s).
  **V2 TRIGGER @125 s** (span 120 s, run_len=25, via=f, ts 09:57:16.227Z, poll 09:57:21Z) +
  diag-stall live ×2 (09:57:21Z, 10:01:23Z). Timeout 900 s → exit=124 10:09:46Z,
  `HARNESS/FAIL: page.evaluate: Target page, context or browser has been closed` 10:09:40Z.
  KẾT QUẢ: CÓ FAIL.
- **Chẩn đoán (3 thư mục `smoke/stall-*`):**
  - Live 09:57:21Z: vite HTTP **200** (0,0045 s); MiniBrowser + WebKitWebProcess CÒN SỐNG
    (RSS ~275 MB / ~204 MB); load 0,36/1,09/1,46; MemAvailable 652.132 kB.
  - Live 10:01:23Z: vite HTTP **200** (0,08 s); WebKitWebProcess RSS ~212 MB; MemAvailable 588.064 kB.
  - Timeout 10:09:46Z: vite HTTP **000** (curl exit 7 — vite đã chết theo timeout, đúng thiết kế);
    browser/WebKit process đã biến khỏi ps-top; MemAvailable 805.844 kB.
  - → Renderer sống, media đóng băng, kênh evaluate sống tới lúc timeout: **chữ ký H3 WebKitGTK treo**.
- **Phán MỚI / TÁI DIỄN (đề xuất): #36 là kẹt MỚI, KHÔNG tái diễn #28.**
  Cùng họ H3, cùng nhóm call-site W2 với #28 (đợt 192, 84l10 W2-setup), NHƯNG khác lớp phát hiện:
  #28 là V4/mù (**0 dòng HB128** — kênh evaluate chết), #36 là V2 (HB128 chảy đều 5 s/lần,
  playhead đóng băng — evaluate sống, media chết). Tiền lệ #33/#179 (đợt 204, T8-204 §D):
  cùng call-site resetPlayhead0 nhưng khác lớp (V2 vs V4) → tính kẹt mới (32 → 33).
  Áp đúng tiền lệ đó: **cộng dồn 35 → 36**.
- **RAM trong lúc kẹt:** sampler avail min **241 MB lúc 10:08:37Z — ĐANG KẸT**
  (balloon 6.167.612 kB, mem_used 7.693 MB cùng lúc). Pattern giống kẹt #28 (avail min 273 MB
  đang kẹt, đợt 192) và #33 (300 MB đang kẹt, đợt 204) — ghi nhận tương quan, KHÔNG kết luận
  áp lực RAM là nguyên nhân (lúc đóng băng bắt đầu 09:55Z, avail còn ~726–968 MB).
- **Loại trừ nhiễu:** không luồng nào sửa code lúc harness chạy; T4 đã đóng 09:28Z (poller thoát
  09:20:22Z); không cửa W1/DECODE nào trong lúc harness (gate-check PASS trước mỗi pha);
  fixture md5 khớp trước khi chạy. Kẹt là thật, không phải flake setup.
- **Kẹt #35 KHÔNG TÁI HIỆN lần thứ 10:** WebKit 85m4 P3 PASS 10:11:18Z (0 restart).

## §7. O8 — 3/3 ĐẠT

- Driver `o8-driver-227t8.sh`: BOOT-CHECK-OK #173; lock `t8-round227` port 5560;
  O8-GATE poll=1 PASS ngay (POSTBOOT #173 `round227-t56/POSTBOOT_PASS`, gst_so=269,
  inspect=0 — gst-inspect chỉ chẩn đoán, F-218-T8-2; dpkg=786).
- WebKit attempt1 exit=0 10:26:32Z — **21/21 pass**; attempt2 exit=0 10:27:22Z — **21/21 pass**
  (S1 PASS cả hai lần — không cần probe S1); Chromium control exit=0 10:28:12Z — **21/21 pass**.
- O8 DONE 10:28:12Z webkit1=0 webkit2=0 chromium=0. O8 **3/3 (GIỮ)** — 21/21 mỗi lần.
- JSON riêng: `o8-webkit/o8w-clicktest-report-attempt1.json` (10.359 B),
  `o8-webkit/o8w-clicktest-report-attempt2.json` (10.356 B),
  `o8-chromium/o8-clicktest-report-chromium.json` (12.473 B).

## §8. Chuỗi + B1/B2/V5/E4 — ĐỀ XUẤT (chờ T10/parent phán)

| Chuỗi | Vào đợt 227 | Sau đợt 227 | Ghi chú |
|---|---|---|---|
| Harness 6/6 | 15 | **0 (đề xuất)** | 5/6 — đứt chuỗi 6/6 liên tiếp (tiền lệ 192/203: fail → 0) |
| 84l10 | 18 | **0 (đề xuất)** | FAIL kẹt #36 (tiền lệ 192: 10 → 0; 203: 1 → 0) |
| 86n2-P1 | 43 | **44 (đề xuất)** | P1 PASS WebKit 10:13:14Z |
| B1 (harness live) | 17 | **0 (đề xuất)** | 1 trigger (kẹt #36) — đợt KHÔNG sạch (tiền lệ 203: 1 → 0) |
| B2 (harness live) | 18 | **0 (đề xuất)** | 1 trigger (kẹt #36) — (tiền lệ 203: 16 → 0) |
| E4 (WebKit 84l10 W1-lần1 sync) | 14/14 | **15/15 (đề xuất)** | Sync 0,1 s <2 s, có log 09:54:59Z — caveat: không có dòng E4 PASS của driver vì pha timeout ở W2 |
| O8 | 3/3 | **3/3 (GIỮ)** | 21/21 ×3 |
| V5 LIVE | 15/15 | **15/15 (GIỮ)** | Pre-check wallclock V5 ĐẠT (5/5 blind stall, 0 FP / 44 log); kẹt #36 do V2 bắt (đúng lớp), V5 không cần bắt |
| Kẹt mới cumulative | 35 | **36 (đề xuất)** | Kẹt #36 mới (xem §6) |
| Kẹt #35 không tái hiện | 9 lần | **10 lần (đề xuất)** | WebKit 85m4 P3 PASS |
| RAM min (chính thức, T9) | 837.464 kB (đợt 225) | **Không có số mới** | T9-227 CHƯA ĐÓNG lúc T8 đóng cờ (10:29Z); kỷ lục 169.860 kB đợt 210 vẫn CHƯA QUYẾT. Sampler của T8: avail min 241 MB lúc 10:08:37Z (đang kẹt #36) — chỉ quan sát |

## §9. Cross-read: các luồng khác đợt 227 (chỉ từ LIMITS đã đóng — không dùng làm nguồn quyết cho số của T8)

| Luồng | LIMITS (size / md5) | Verdict chính |
|---|---|---|
| T4 | 42.090 B / `106d3a9f` | **ĐẠT — yên #94 1/1 (attempt2).** Chuỗi 0 lượt hợp lệ ĐỨT ở 10 (#84–#93). att1 median 52,0 ms (LOP B VI PHẠM B2); att2 median 53,0 ms (LOP B ĐẠT 5/5). P3' 60 → 61; median chain n 55 → 56, mean 47,8818 → 47,9732; lag5 1 event att2 (max +7f). Đo HOÀN TOÀN trên #172 (09:12–09:20Z, trước reboot). .done chỉ ở `docs/` (0 B, 09:28Z). |
| T2 | 32.299 B / (xem LIMITS) | (m) FINAL #171 + ENOSPC + luật hợp nhất. Chuỗi đếm đúng: T10-227 263→264; điều phối-227 = 265; parent-227 265→266. W1 2→0; DECODE GIỮ 5. Ghi nhận: MEMORY.md đổi trên đĩa ~08:49Z (1 dòng bị gỡ — bullet "Đợt 225"); T8 KHÔNG sửa MEMORY.md, chỉ ghi nhận theo T2. |
| T7 | 34.955 B / (xem LIMITS) | Run 239 SUCCEEDED; CA #57 KHÔNG TÍNH (luật cf-cuối). OUTAGE gap max 1.579,378 s (l2f); ngưỡng 1.600 s TÁI KHẲNG ĐỊNH. Appendix 0 FAILS. |
| T5 | 14.241 B / (xem LIMITS) | **Replay #171 = REPLAY (chính thức)** — đủ marker (171 gói, GST thật, gst-inspect CÓ, poll0). #172 quan sát REPLAY đầy đủ 172/172 (verdict chính thức thuộc T5-228). Verify 71/71 PASS. |
| T01 | 9.758 B / (xem LIMITS) | Survey #172 11/12 nguồn khớp; GAP §154 append 08:39:40Z. Xác nhận cách đếm dòng: 2.903 splitlines = 2.904 split("\n") — giải thích chênh 1 dòng trong brief của T8 (xem §12). |
| P1 | 18.574 B / `1727a305` | E16 ĐẠT (sidechain = SAU keyframe); solo render 59/59 PASS; stretch solo 4 track 4/4 PASS. |
| P2 | 55.178 B / `f510d29f` | CHẤP NHẬN CÓ ĐIỀU KIỆN — tone SẠCH 0/56 (max 0,047978 dB), chuỗi mới = 1; vid ≤0,080865 dB (ĐẠT ≤0,12 dB); warm-up TRIỆT ramp vid cửa sổ đầu; F-227-P2-1 VI PHẠM gate của chính P2, pass c chạy lại sạch. |
| P3 | 24.259 B / `d6c412fc` | J live 29/29; J15 offline 0/512, biên 0,318 s KHÔNG ĐỔI; boot split #172/#173 (c/d trên #173); tsc exit 0; suite 139/139 PASS. LƯU Ý: P3 ghi "POSTBOOT #173 chưa tồn tại — nợ T56-228" lúc đóng 09:52Z — ĐÃ LỖI THỜI: POSTBOOT #173 CÓ từ 09:53:47Z (T8 xác minh trực tiếp). |
| P4 | 36.838 B / `2233e961` | CHẤP NHẬN CÓ ĐIỀU KIỆN — harness 55/56 ×3 (chỉ N2a lần 31, bit-identical); N11b n 22 → 24, median 2,625 s GIỮ (chuỗi đổi DỪNG ở 4), ĐẠT 22/24; sampler v2 TẮT; drift 79 cụm; playFalse 0 mọi pass; D-sàn12 2/512 (0 miss mới); DECODE/W1 0 vi phạm. |
| T56 | CHƯA ĐÓNG lúc T8 đóng cờ | POSTBOOT #173 CÓ 09:53:47Z (poll=1, repair-som-quyet-h; dpkg 786, cache 109, lists 68 — xem LIMITS T56-227 khi có). |
| T9 | CHƯA ĐÓNG lúc T8 đóng cờ | B2 #38 / live-check #46 / E-247 / RAM min chính thức — xem LIMITS T9-227 khi có. |

**FULL PASS đợt 227: KHÔNG** (chân harness T8 5/6 ✗; chân yên ĐẠT ✓; chân P4 55/56 chỉ N2a ✗).

## §10. Tuân thủ luật W1 / DECODE (tự báo đầy đủ)

- T8 KHÔNG vi phạm W1/DECODE trong đợt này (theo hiểu của T8; chờ parent/T10 phán các điểm dưới).
- Mọi lần ghi file của T8 đều khi marker vắng, kiểm gate 2 lần trước MỌI lần chạy driver
  (gate-check log: harness-run1 09:54:36Z, o8-run1 10:25:33Z, chrome-probe 08:40:40Z,
  selfcheck-173 10:29:15Z, write-limits 10:29:26Z — toàn PASS 2/2).
- Waiter phiên 1 + 2 giữ buffer đúng luật (chỉ flush ra file khi cả 3 đường W1 VÀ cả 2 đường
  DECODE đều vắng); log waiter đủ 47 poll phiên 1 + poll phiên 2 tới GATE-MET, không mất dòng.
- Trong cửa W1a/W1b của T4 (09:12–09:20Z, trên #172), T8 KHÔNG ghi file nào (đang chờ waiter),
  không chạy driver nào.
- Không ghi nào của T8 chạm vào probe/vite/media của luồng khác trong cửa đo của họ.
- Ghi chú: lần chạy test-bootcheck đầu tiên bị treo (fake POSTBOOT còn mang boot #171,
  waiter poll tới deadline 23:59) — T8 kill qua process.kill; test chỉ ghi vào thư mục
  smoke/fake-* của chính T8, không chạm nguồn hay luồng khác.

## §11. Nợ sang đợt 228 (cho T8-228 / T56-228 / parent)

- **F-227-T8-1 (mới): kẹt #36 — WebKit 84l10 W2 sampleFor đóng băng từ mẫu đầu (H3).**
  Cần điều tra sâu: media kẹt ở playhead 0,233 s ngay từ đầu W2 trong khi evaluate sống
  (khác #28 mù hoàn toàn). Gợi ý: đối chiếu log WebKitGTK/GST lúc 09:54:54–09:57:16Z;
  kiểm xem clip h-30s có frame đầu lỗi không (fixture md5 khớp — loại trừ file hỏng);
  theo dõi W2-sampleFor ở đợt 228 (tái diễn cùng lớp V2 + cùng call-site W2-sampleFor
  thì chuỗi không-tái-diễn của #36 bắt đầu tính).
- **F-227-T8-2 (mới): test-waiter-glob stale sau reboot** — test hard-code boot cũ (#171)
  nên 6/14 FAIL khi boot đổi. Đề xuất: test waiter lấy boot kỳ vọng từ env/biến duy nhất
  (như `T8_EXPECT_BOOT` của driver) thay vì hard-code từng boot; hoặc ghi rõ test này
  thuộc bộ test của đợt tạo ra nó và bộ test hiện hành là `test-bootcheck-waiter-*`.
- **F-226-T8-9: ĐÃ TRẢ MỘT PHẦN** — POSTBOOT #173 CÓ (09:53:47Z, nhờ note T8→T56 + T56 REDO);
  nhưng watcher-227 chết theo reboot và không có cơ chế spawn T56 REDO tự động — vẫn là nợ
  quy trình cho parent (như đợt 226).
- **F-226-T8-8 / F-226-T8-10: ĐÃ TRẢ** (xem §2). F-225-T8-1 / F-225-T8-6 / F-225-T8-7: ĐÃ TRẢ (đợt 226).
- **POSTBOOT #173:** T56-227 REDO đã làm (poll=1, repair). T01-228 survey #173 + FINAL #172
  thuộc T2-228 (T2-227 §11 đã giao). Boot #173 CHƯA XÁC NHẬN chính thức (thuộc T01-228).
- Chuỗi sang đợt 228 (đề xuất, chờ T10/parent phán): harness 6/6 0; 84l10 0; 86n2-P1 44;
  B1 0; B2 0; E4 15/15; O8 3/3; V5 LIVE 15/15; kẹt cộng dồn 36; #35 không tái hiện 10 lần.

## §12. Nguồn + nhật ký kiểm md5 (kiểm trước MỌI lần ghi — luật đứng sau sóng lật)

| Nguồn | Kỳ vọng (brief + cập nhật §154) | Kiểm 08:37Z | Kiểm 08:40Z | Kiểm 09:27Z | Kiểm 09:54Z | Kiểm cuối 10:28Z |
|---|---|---|---|---|---|---|
| aggregate-220 (BẢN PARENT) | `708fef18` | KHỚP | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-221 (BẢN PARENT) | `0258e7a2` | KHỚP | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-222 (BẢN PARENT) | `7044a2ed` | KHỚP | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-223 (BẢN PARENT) | `82964e95` | KHỚP | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-224 (BẢN PARENT) | `306a214b` | KHỚP | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-225 (BẢN PARENT) | `bc290ee2` | KHỚP | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-226 (BẢN PARENT) | `0af70ac3` | KHỚP | KHỚP | KHỚP | KHỚP | **KHỚP** |
| GAP (§154 append hợp pháp) | 1.541.235 B / `79c8fa63` / 2.911 dòng | `46838cd5` §153 (trước append) | KHỚP | KHỚP | KHỚP | **KHỚP** |

- GAP §154 là append HỢP PHÁP của T01-227 (08:39:41Z): xác minh byte-exact 08:41:05Z
  (GAP kết thúc đúng bằng `section154.md`; section bắt đầu ở byte 1.534.004 = size cũ + 1
  ký tự newline; không sửa nội dung cũ). Điều phối xác nhận 08:40Z; T8 kiểm lại độc lập
  08:41:31Z — khớp md5 điều phối báo.
- Chênh dòng GAP: brief ghi "2.904 dòng" cho GAP pre-§154, nhưng `wc -l` + `readlines()` đều
  = 2.903. T01-227 §1 giải thích: 2.903 theo `splitlines()` = 2.904 theo `split("\n")` của parent
  (dòng cuối không có newline kết thúc). md5 + size là chuẩn quyết — KHỚP, không phải lật.
- (q) kỳ vọng GIỮ NGUYÊN như brief: T10-227 trước 263 → sau 264; điều phối-227 = 265;
  parent-227 trước 265 → sau 266. (T8 không viết §14.2 — số này để parent/T10 xác nhận.)
- Boot #172: btime 1796109936 = 07:25:36Z, boot_id `11d65114-e662-4d31-9e15-8bab439d8480` —
  ĐÃ XÁC NHẬN chính thức từ đợt 226 (marker 111 → 112); chết ~09:25:45Z, sống 7.209 s.
  Boot #173: btime 1796117145 = 09:25:45Z, boot_id `ea6a7aec-fac7-4d03-92ff-4103eed5ade4` —
  CHƯA XÁC NHẬN chính thức (thuộc T01-228). #171 sống 7.295 s; #170 sống 7.451 s;
  #169 KHÔNG BAO GIỜ xác nhận chính thức (chết ~03:19:50Z, sống 7.271 s).
- Dị thường đồng hồ: log watcher + waiter đều có 1 poll lúc 09:25:52–53Z ghi boot cũ,
  sau btime mới 7–8 s — nhiều khả năng đồng hồ VM cũ lệch ~7 s so với host, không phải reboot lần 2.

## §13. Giao phẩm + xác minh

- LIMITS này: `docs/PHASE9_ROUND227_T8_LIMITS.md` (+ `.done` 0 B cạnh LIMITS, bản sao trong
  `hidden_files/round227-t8/` + `goals/.../hidden_files/round227-t8/`).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round227-t8.txt` (NUL-delimited, chỉ file text, **75 entry**).
- Script + test (trong `hidden_files/round227-t8/`): `check-fresh-227t8.py`,
  `run-webkit-227t8.sh`, `run-chromium-227t8.sh` (cả hai FAIL LOUD + BOOT-CHECK),
  `o8-driver-227t8.sh` (BOOT-CHECK), `wait-gate-227t8.sh` (3 đường .done),
  `gate-check-227t8.sh` (mới), `replay-1c-227t8.py`, `replay-f-fix-227t8.py`,
  `replay-wallclock-227t8.py`, `planb-b2-offline-227t8.py`, `selfcheck-postboot-227t8.sh`,
  `diag-stall-227t8.sh`, `rebuild-fixtures-227t8.sh`, `o8-s1-probe-227t8.mjs`,
  `launch-test-webkit-227t8.mjs`, `extract-227t8.py`, `test-fail-loud-227t8.sh` (28/28 PASS),
  `test-bootcheck-waiter-227t8.sh` (13/13 PASS), `test-waiter-glob-227t8.sh` (LỖI THỜI — xem §2),
  log smoke + 3 thư mục diag kẹt #36 + report JSON l10/m4/n2 (xem paths).
- Note điều phối: `goals/capcut-clone-video-editor/hidden_files/round227-t8-note-to-t56.md`
  (2.144 B — ngoài repo-1, không nằm trong paths).
- KHÔNG sửa aggregate-220/221/222/223/224/225/226, KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-227.
  KHÔNG push GitHub, KHÔNG release/tag.

— T8-227, đóng cờ 10:29Z 01/12/2026.
