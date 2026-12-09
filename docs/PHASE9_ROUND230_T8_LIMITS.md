# PHASE9_ROUND230_T8_LIMITS.md — T8 đợt 230 (HARNESS 5/6 + O8 + POSTBOOT #178 GATE)

T8 đợt 230 — HARNESS 6/6 + 84l10 + O8 + POSTBOOT #178 GATE. Phase 9 VCut build loop, đợt thứ 40 theo hướng mới (Editing Core — Audio Mixer). Mở lượt cron 09:35 +07 04/12/2026 (= 02:35:51Z). Hạn cứng 05:35:51Z 04/12/2026. Boot #178 (btime 1796349273 = 01:54:33Z, boot_id `82de4239-39c8-4f07-a689-31c28de49855`).

## §1. Verdict — KHÔNG HOÀN THÀNH: harness 5/6 (WebKit 86n2-hb128 TIMEOUT 124, kẹt live ở P5); O8 ĐẠT 21/21 ×3

- **Harness 5/6 — KHÔNG ĐẠT.** WebKit: 84l10=0, 85m4=0, **86n2=124**; Chromium: 84l10=0, 85m4=0, 86n2=0. ALL DONE 04:28:26Z. `HARNESS-RC=0` là exit code của driver (nó chạy hết 6 pha rồi thoát 0) — KHÔNG phải verdict; verdict đọc từ exit code từng pha.
- **FULL PASS đợt 230: KHÔNG** (harness 5/6; chân yên #97 của T4 cũng 0/1 KHÔNG ĐẠT — xem §9).
- **Kẹt live mới (F-230-T8-2, đề xuất):** WebKit 86n2-hb128 P5-phaseB-long — playhead đóng băng ở **0.367** từ mẫu HB128 đầu tiên (04:07:17Z, elapsed=5 s) tới khi node bị giết 04:20:40Z (**~800 s đóng băng**). WATCHDOG-137 ×3 dòng; probe TIMEOUT 30 s ×1 (04:08:44Z, "kenh evaluate ket cung / page JS chet"); GST warning 0×; vite vẫn sống lúc kẹt (HTTP 200 lúc 04:09:22Z). 2 lần diag-stall trong lúc kẹt + 1 lần sau timeout. Đề xuất kẹt cộng dồn **36 → 37** — parent/T10 gán số chính thức.
- **O8 ĐẠT — 21/21 pass ×3** (WebKit attempt1 exit 0 04:29:42Z; attempt2 exit 0 04:30:36Z; Chromium exit 0 04:31:27Z; O8-RC=0).
- **Chuỗi (đề xuất, xem §8):** 6/6: 1 → 0 (ĐỨT); 84l10: 2 → 3; 86n2-P1: 46 → 0 (ĐỨT — pha WebKit không hoàn chỉnh; phương án Chromium ghi ở §8); E4: 17 → 18; #35: 12 → 13 (đầu vào 12 chưa được parent xác nhận rõ); O8: 4/4 → 5/5; B1/B2: 1 → 0 (ĐỨT — trigger live thật); V5 LIVE: GIỮ 15/15 (V5 không nổ live — kẹt do V2/V4 bắt; xem §8); #36 không-tái-diễn: 2 → 3; kẹt cộng dồn: 36 → 37 (đề xuất).

## §2. Timeline (giờ UTC, 04/12/2026)

| Thời gian | Sự kiện |
|---|---|
| 02:38–02:45Z | Baseline: aggregate-229 26.025 B / `c2adba96` (§14.2 TRỐNG); GAP 1.567.657 B / `21e7198c` / 2.934 dòng; boot #178 xác minh độc lập. |
| 02:45Z | Workspace round230-t8 dựng xong (copy script từ round229-t8, đổi tên + sửa EXPECT_BOOT về `82de4239-…`). |
| 02:47:06–02:50:12Z | Test suite lần 1: bootcheck-waiter 13/13, waiter-glob 18/18 (gồm W7 mới), fail-loud 29/29 — **nhưng DECODE mở giữa chừng** (F-230-T8-1, §3). |
| 02:48:52–~02:57:18Z | DECODE cửa #1 (marker mở 02:48:52Z; monitor báo CLEARED 02:57:18Z sau 12 poll; T4 ghi 02:49:09–02:57:28Z; P2 ghi tới trước 02:57:41Z). |
| 02:57:37–03:00:42Z | Chạy lại SẠCH sau khi DECODE vắng: bootcheck 13/13 (02:57:37Z), waiter-glob 18/18 (02:58:42Z), fail-loud 29/29 (03:00:42Z). Gate-check PASS 02:57:29Z; marker vắng 03:00:44Z. |
| 03:00:59Z | Fixture rebuild (gate PASS, rc=0): md5 khớp đợt 125 — hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy byte-identical của h-30s; blend `f1e277f0` / `f4c35a6a`. |
| 03:01:47Z | Selfcheck-postboot #178: lib 6/6; gst .so 269; inspect 1.624 plugin; dpkg.log 1.519 dòng; apt cache 175, lists 71; RAM avail 1.500 MB; balloon 5.068.216 kB; **gst-plugin-scanner VẮNG** (F-192-T8-3 vẫn mở); dmesg EPERM; journalctl -k không entry. Khớp số POSTBOOT #178 của T5. |
| 03:01:58–03:02:14Z | Pre-check replay (gate PASS 03:01:58Z): replay-1c C5.1 ĐẠT; replay-f-fix V2+V4 15/15 stall, FP 0 — ĐẠT; replay-wallclock V5 ĐẠT (77 log khớp); planb-b2-offline 8/8. Marker vắng ~03:02:14Z. Tất cả chạy với `PYTHONDONTWRITEBYTECODE=1`. |
| 03:02:27–03:59:28Z | Waiter chạy, deadline 04:30Z (epoch 1796358600). `t4=0 postboot230=1` suốt. **GATE-MET 03:59:28Z (poll 58), waiter RC=0.** POSTBOOT #178: `hidden_files/round230-t56/POSTBOOT_PASS`, 315 B / md5 `97df827d`, FLAG-WRITTEN 02:46:58Z, poll=0, replay-day-du; T5 poll0 + verify byte-identical (790 B, md5 `4468a9f2`). |
| ~03:33–03:36Z | DECODE cửa #2 (ngắn). T8 không ghi gì. |
| 03:36:30–03:47:09Z | DECODE cửa #3 (mở giữa 03:36:30–03:40:42Z, re-touch 03:42:30Z, vắng lúc 03:47:09Z). T8 chỉ chờ/poll, không ghi. |
| 03:20:39Z / 03:22:30Z | Nguồn thay đổi trong đợt (hợp lệ — parent đóng đợt 229): aggregate-229 26.025 B / `c2adba96` → **48.093 B / `753aaa89`** (parent viết §14.2-229, 19 bullet (a)–(s)); GAP 1.578.739 B / `529fe9e2` → **1.582.651 B / `94fcb746`** (parent append ghi chú đính chính §158). Cả hai đã đọc lại toàn văn. |
| 03:59:40Z | Gate kiểm tay: boot #178; T4 `.done` 0 B 03:58Z; POSTBOOT #178 PASS 02:46:58Z; marker vắng. |
| 04:01:20Z | Gate-check pre-harness PASS. |
| 04:01:28–04:28:26Z | **Harness 6/6 chạy** (xem §4–§5). |
| 04:09:17.919Z | **B1-TRIGGER-199 + FRESH-CONTENT-189** (poll 04:09:22Z): WebKit 86n2-hb128, TRIGGER elapsed=125 s span=120 s run_len=25 via=f, tag `sampleFor P5-phaseB-long`, playhead=0.367 ct=0.368. Diag-stall lần 1/2 (04:09:22Z), lần 2/2 (04:13:24Z). |
| 04:20:40Z | WebKit 86n2 bị giết (timeout 900 s, exit 124, kết thúc 04:20:47Z). Diag sau timeout. |
| 04:21:02–04:28:26Z | 3 pha Chromium chạy xong, exit 0 cả 3. |
| 04:28:43Z | Gate-check pre-O8 PASS. O8-GATE-PASS 04:28:46Z. |
| 04:28:46–04:31:27Z | **O8 DONE** — 21/21 ×3 (xem §6). |
| 04:36Z | Viết LIMITS này (gate-check PASS 04:36:36Z). |

## §3. F-230-T8-1 — ỨNG VIÊN VI PHẠM DECODE (tự báo, chờ parent/T10 phán)

Mẫu giống F-229-T8-2 (parent phán KHÔNG vi phạm theo §7.1(2) ở (j)-229): test suite phát lệnh lúc gate sạch 02:47:01Z, nhưng DECODE mở 02:48:52Z giữa lần chạy; suite không kiểm marker giữa chừng. T8 KHÔNG tự miễn — chờ phán.

**Cửa DECODE #1:** mở 02:48:52.968Z (mtime marker; chủ P3-230, smoke/long probe longA-300s, Chrome); vắng giữa 02:56:48Z và 02:57:18Z (monitor báo `DECODE-CLEARED 02:57:18Z` sau 12 poll). T4 ghi 02:49:09–02:57:28Z (~499 s, theo poll); P2 ghi 02:48:52–trước 02:57:41Z (≤ 8m48s).

**Các lần ghi rơi trong cửa (toàn bộ trong thư mục riêng của T8 hoặc /tmp fake — không chạm probe/vite/media/summary của luồng khác):**

- `bootcheck-waiter` xong 02:48:11Z, TRƯỚC khi marker mở — sạch.
- `/tmp/waiter-test-w4/*` 02:49:11–12Z (fake.done + fake W1-ACTIVE + fake POSTBOOT_PASS); w5 02:49:12Z (fake DECODE-MEASURING + .done + POSTBOOT_PASS); w6 02:49:12Z; w7 02:50:12Z. Toàn bộ là thư mục fake do chính test tạo.
- `fail-loud` (toàn bộ lần chạy trong cửa, bắt đầu 02:50:12Z): `smoke/check-fresh-{compile-err,smoke-empty,smoke-out}.log` 02:50:13Z; `__pycache__/check-fresh-230t8.cpython-312.pyc` 02:50:13Z; `/tmp/precheck-t8/sum.txt` + `sum2.txt` 02:50:13Z; `/tmp/fail-loud-t2.out` 02:50. Lần chạy driver T2 tạo rồi xóa summary FAIL-LOUD của chính nó (trước đó không có summary live nào).
- **Sơ suất của chính T8:** `python3 -m py_compile` kiểm cú pháp lúc ~02:56:47Z đã ghi đè 6 file `.pyc` trong `round230-t8/__pycache__/` trong lúc cửa còn mở. Bài học: khi marker có thể đang mở, dùng kiểm cú pháp không ghi (vd `ast.parse`) thay vì `py_compile`.
- **Bằng chứng cơ chế buffer của waiter hoạt động:** không có `wait-gate-230t8.log` nào được ghi vào các thư mục W fake trong cửa (buffer giữ lại, in ra stdout).

**Khắc phục đã làm:** cả 3 test chạy lại sạch sau khi DECODE vắng (bootcheck 13/13 02:57:37Z; waiter-glob 18/18 02:58:42Z; fail-loud 29/29 03:00:42Z; gate-check PASS 02:57:29Z; marker vắng 03:00:44Z). Lần chạy lại tuân thủ thủ tục: gate-check trước + kiểm lại marker sau, không marker trong lúc chạy.

**Quy tắc đứng mới từ (j)-229 (áp cho 231):** test suite phải kiểm marker trước MỖI khối ghi, không chỉ lúc bắt đầu. Suite 230 chưa có cơ chế này — nợ đợt 231 (xem §11).

## §4. Harness WebKit (boot #178, không reboot giữa đợt)

### 84l10 — exit=0 (04:02:48Z), live_diags=0 — KHÔNG FAIL
- W1-lần1 PASS 04:01:47Z (đồng bộ sau 0,9 s; playhead=1.067, ct=1.633); restartEndedVideo 0→1, sau khi gỡ playhead 1.567→2.2, ct=2.3, playing=true, errors=0.
- W1-lần2 PASS 04:01:52Z (đồng bộ 1,9 s; playhead=1.467, ct=1.433); restartEndedVideo 1→2; sau gỡ playhead 1.833→2.467, ct=2.533, playing=true, errors=0.
- W1b pause/resume: playing true→false→true (04:01:55Z).
- W1-lần3 PASS 04:01:58Z (đồng bộ 1,3 s; playhead=1.367, ct=1.467); restartEndedVideo 2→3; sau gỡ playhead 1.7→2.267, ct=2.367, playing=true, errors=0.
- **W2 PASS 04:02:30Z** — playhead cuối=30 (tới cuối=true), restart tự nhiên Δ=0, errors=0. (#36 không tái diễn — xem §8.)
- **E4 PASS 04:02:41Z** — tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=3 → sau 3 s=3, ct cuối=4, ended=true, errors=0.
- GST warning 0×; WATCHDOG-137 0×.

### 85m4 — exit=0 (04:05:25Z), live_diags=0 — KHÔNG FAIL
- P1 PASS 04:03:38Z (không restart dư, extraEvents=[]).
- P2 PASS 04:03:55Z (không restart dư; reset 04:03:40Z xong 696 ms).
- **P3 PASS 04:04:19Z** (0 restart — phát thường ổn định). (#35 không tái diễn — xem §8.)
- P4-lần1 PASS 04:04:25Z (đồng bộ 1,8 s; delta=+1; ct=2.733, playing=true); lần2 PASS 04:04:29Z (đồng bộ 1,3 s; ct=2.267); lần3 PASS 04:04:33Z (đồng bộ 1,9 s; ct=2.667).
- P5 PASS 04:05:14Z (không restart dư trong 40 s sau reset; seek kẹt dài nhất 1 mẫu ~0,2 s).
- GST warning 0×; WATCHDOG-137 0×.

### 86n2-hb128 — exit=124 TIMEOUT (04:20:47Z), live_diags=2 — CÓ FAIL (F-230-T8-2)
- P1 PASS 04:06:16Z (không restart dư, extraEvents=[]).
- P2 PASS 04:06:33Z (không restart dư; reset 04:06:17Z xong 618 ms).
- P3 PASS 04:06:57Z (0 restart — phát thường ổn định).
- P4-lần1 PASS 04:07:02Z (đồng bộ 1,7 s; delta=+1; ct=2.5); lần2 PASS 04:07:06Z (đồng bộ 1,9 s; ct=2.633); lần3 PASS 04:07:11Z (đồng bộ 2,3 s; ct=2.9).
- **P5-phaseB-long KẸT từ mẫu đầu:** `[HB128] sampleFor P5-phaseB-long elapsed=5s n=7/200 lastCt=0.368 lastPlayhead=0.367 seeking=false` (04:07:17.859Z). Mọi mẫu sau đều y hệt: n=7/200, lastCt=0.368, lastPlayhead=0.367, seeking=false. Mẫu cuối trước khi giết: elapsed=731 s (04:19:23.423Z). Playhead đóng băng **0.367** trong ~800 s (04:07:17Z → 04:20:40Z).
- WATCHDOG-137 ×3 dòng: 04:08:14.793Z "evaluate im lang >60s tai sampleFor-P5-phaseB-long — chup chan doan (khong doi verdict)"; 04:08:14.983Z "diag script xong"; 04:08:44.823Z "probe-1+1 TIMEOUT 30s (kenh evaluate ket cung / page JS chet)".
- Probe TIMEOUT 30 s ×1 (04:08:44Z — dòng WATCHDOG thứ 3; đây là lần TIMEOUT duy nhất trong pha).
- GST "External plugin loader failed": **0×**.
- 04:20:40.799Z: `HARNESS/FAIL: page.evaluate: Target page, context or browser has been closed`; node SIGKILL (`[pid=214653] <process did exit: exitCode=null, signal=SIGKILL>`); `KẾT QUẢ: CÓ FAIL` (04:20:40.802Z). Driver ghi `!!! webkit 86n2-hb128 TIMEOUT 124 — goi diag-stall (buoc 4)`.
- Diag-stall: `smoke/stall-freshcontent-webkit-86n2-hb128-1796357362/` (04:09:22Z, lần 1/2) và `smoke/stall-freshcontent-webkit-86n2-hb128-1796357604/` (04:13:24Z, lần 2/2); `smoke/stall-webkit-86n2-hb128-timeout124-1796358047/` (sau timeout, 04:20:47Z).
- RAM lúc kẹt (sampler 30 s/lần, `smoke/ram-230t8-webkit.log`): lúc kẹt bắt đầu 627 MB (04:07:25Z), rồi giảm dần 625 → 627 → 585 → 524 → 449 MB (04:09:55Z); min toàn harness **305 MB** (04:14:25Z, trong lúc kẹt). Balloon tăng cùng khoảng: 5.420.304 → 5.686.032 kB. Diag lần 1 (04:09:22Z): MemAvailable 489.664 kB, balloon 5.624.660 kB, **vite HTTP 200** (vite sống lúc kẹt). Diag sau timeout (04:20:47Z): MemAvailable 869.864 kB, balloon 5.883.744 kB, vite HTTP 000 (curl exit 7 — vite đã chết sau khi giết node).
- So sánh #36: #36 là 84l10-W2 setPlayhead(0), playhead 0.233, CÓ GST warning, avail 726 MB lúc bắt đầu. Kẹt 230 là 86n2-P5, playhead 0.367, KHÔNG GST warning, avail 627 MB lúc bắt đầu rồi rơi tiếp. Chữ ký khác nhau — đề xuất kẹt mới (xem §8). T8 không kết luận nguyên nhân (H1 RAM đã bị bác ở 229; số RAM ghi đây để T9/parent xem).

## §5. Harness Chromium (boot #178)

### 84l10 — exit=0 (04:22:03Z), live_diags=0 — KHÔNG FAIL
- W2 PASS 04:21:54Z (playhead cuối=30, tới cuối=true, restart tự nhiên Δ=0, errors=0).
- E4 PASS 04:22:02Z (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=6 → sau 3 s=6, ct cuối=4, ended=true, errors=0).
- GST warning 0×; WATCHDOG-137 0×.

### 85m4 — exit=0 (04:24:19Z), live_diags=0 — KHÔNG FAIL
- P1 PASS 04:22:50Z; P2 PASS 04:23:06Z (reset 04:22:50Z xong 508 ms); P3 PASS 04:23:28Z (0 restart); P5 PASS 04:24:17Z (không restart dư trong 40 s; seek kẹt dài nhất 0 mẫu ~0,0 s).
- GST warning 0×; WATCHDOG-137 0×.

### 86n2-hb128 — exit=0 (04:28:26Z), live_diags=0 — KHÔNG FAIL
- P1 PASS 04:25:06Z (không restart dư); P2 PASS 04:25:22Z (reset 04:25:06Z xong 509 ms); P3 PASS 04:25:43Z (0 restart); P5 PASS 04:26:32Z (không restart dư trong 40 s; seek kẹt dài nhất 0 mẫu).
- P6 KHÔNG-KẸT 04:28:15Z (element phát thường suốt 90 s chờ — 0 restart; P6-wait elapsed=90 s playhead=30 ct=30 paused=true; P6-after-landing n=49/50, landed=null, extraEvents=[]).
- GST warning 0×; WATCHDOG-137 0×.

**Tổng harness:** GST warning **0× cả 6 pha** (chuỗi sạch GST giữ — 14 pha WebKit sạch liên tiếp tới 229, nay thêm 3 pha WebKit + 3 pha Chromium sạch). WATCHDOG-137 chỉ ở WebKit 86n2 (3 dòng). Probe TIMEOUT 30 s ×1 (WebKit 86n2). RAM avail min toàn harness 305 MB (04:14:25Z).

## §6. O8 — ĐẠT 21/21 ×3 (boot #178)

- O8-GATE-PASS 04:28:46Z: postboot=`.../round230-t56/POSTBOOT_PASS`, gst_so=269, inspect=1624, dpkg=1519.
- WebKit attempt1: exit=0 04:29:42Z — `== KẾT QUẢ CLICK-TEST O8 WebKit: 21/21 pass, 0 fail, 0 note ==`. JSON riêng: `o8w-clicktest-report-attempt1.json` (10.359 B).
- WebKit attempt2 (xác nhận): exit=0 04:30:36Z — 21/21 pass. JSON riêng: `o8w-clicktest-report-attempt2.json` (10.359 B).
- Chromium (đối chứng): exit=0 04:31:27Z — 21/21 pass. JSON riêng: `o8-clicktest-report-chromium.json` (12.476 B).
- O8 DONE 04:31:27Z, webkit1=0 webkit2=0 chromium=0, **O8-RC=0**.
- GST warning trong log O8: 0×. S1 probe: PASS (tắt auto-proxy trước khi import, setup WebKit, checked=true → false, Playwright mouse click lần 2) — attempt1 PASS nên bỏ qua probe S1 theo luật.

## §7. F-229-T8-4 — ĐÃ TRIỂN KHAI (DONE)

Waiter lấy prefix boot mặc định từ boot hiện tại thay vì hard-code:

- `wait-gate-230t8.sh`: `BOOT_PREFIX` mặc định = `$(cut -c1-8 /proc/sys/kernel/random/boot_id)`; env override `T8_EXPECT_BOOT_PREFIX` vẫn giữ; deadline mặc định `01:30` → `04:30`; nhãn `postboot229` → `postboot230`.
- `test-waiter-glob-230t8.sh`: thêm W7 runtime test + W0 static check.
- `test-bootcheck-waiter-230t8.sh`: sửa comment cũ `#172` → `#178`.
- Kiểm chứng: bootcheck-waiter 13/13, waiter-glob 18/18 (gồm W7 mới), fail-loud 29/29 — lần chạy đầu 02:47–02:50Z (dính F-230-T8-1, §3) và chạy lại sạch 02:57:37–03:00:42Z sau khi DECODE vắng.
- Chờ gate thật: waiter chạy 03:02:27Z → GATE-MET 03:59:28Z (poll 58), RC=0, trên boot #178 thật — cơ chế default-prefix hoạt động đúng (không hard-code `82de4239`).

## §8. Chuỗi — đề xuất (không tự chốt khi cần parent phán)

Giá trị đầu vào là quyết parent §14.2-229, trừ chỗ ghi rõ.

| Chuỗi | Đầu vào | Đề xuất 230 | Lý do |
|---|---|---|---|
| Harness 6/6 | 1 (parent (l)-229) | **0 (ĐỨT)** | Harness 5/6 — WebKit 86n2 exit 124. |
| 84l10 | 2 (parent (l)-229) | **3** | WebKit 84l10 exit 0 (W2/E4 PASS) + Chromium 84l10 exit 0. |
| 86n2-P1 | 46 (parent (l)-229) | **0 (ĐỨT)** | Chuỗi này theo lệ đếm P1 PASS trong pha WebKit HOÀN CHỈNH (229: "P1 PASS trong pha HOÀN CHỈNH, không caveat"; tiền lệ 204: pha PASS tính chuỗi dù harness 5/6). WebKit P1 PASS 04:06:16Z nhưng pha chết ở P5 (exit 124) — pha không hoàn chỉnh. **Phương án thay thế cho T10/parent:** 46 → 47 nếu tính P1 PASS của Chromium 86n2 (04:25:06Z, pha hoàn chỉnh exit 0) — tên chuỗi "86n2-P1" không ghi rõ engine; T8 KHÔNG tự chọn phương án này vì mọi lần đếm trước đều theo pha WebKit. |
| E4 | 17 (parent (l)-229) | **18** | WebKit E4 PASS 04:02:41Z (ct cuối=4, ended=true); Chromium E4 PASS 04:22:02Z. |
| #35 (85m4-P3 không tái diễn) | 12 (đề xuất T8-229 — **(l)-229 KHÔNG nhắc rõ**, chờ parent xác nhận) | **13** | WebKit 85m4 P3 PASS 04:04:19Z (0 restart, phát thường ổn định). |
| O8 | 4/4 (parent (l)-229) | **5/5** | 21/21 ×3 (xem §6). |
| B1/B2 (chuỗi sạch-harness) | 1/1 (parent (l)-229) | **0/0 (ĐỨT)** | Live trigger thật: B1-TRIGGER-199 04:09:17.919Z + kẹt thật ~800 s — không phải false positive (V2/V4 bắt đúng kẹt, 0 FP). Chuỗi sạch-harness đứt. |
| V5 LIVE | 15/15 (parent (l)-229) | **GIỮ 15/15** | Pre-check replay-wallclock V5 ĐẠT (77 log khớp). Live: kẹt được V2/V4 (check-fresh, via=f) bắt — KHÔNG có chuỗi "V5" nào trong log pha WebKit 86n2; V5 không nổ live và cũng không chứng minh được là "miss" (V2/V4 đã bắt). Theo tiền lệ 227/228/229 (giữ khi không có miss chứng minh được), đề xuất GIỮ; T10/parent có thể phán khác nếu cho rằng V5 "đáng lẽ" bắt được kẹt wallclock này. |
| #36 không-tái-diễn | 2 (parent (l)-229) | **3** | WebKit 84l10-W2 PASS trên boot #178 sống (tới cuối=30, Δ=0, errors=0, GST 0×, WATCHDOG 0×). Kẹt P5 đợt này là chữ ký khác (xem §4), không phải #36 tái diễn. |
| Kẹt cộng dồn | 36 (parent (l)-229) | **37 (đề xuất)** | F-230-T8-2: kẹt P5-phaseB-long thật, chữ ký khác #36 (không GST; WATCHDOG-137 ×3; probe TIMEOUT 30 s; evaluate channel chết; playhead 0.367 đóng băng từ mẫu đầu; avail rơi 627→305 MB trong lúc kẹt). Parent/T10 gán số chính thức. |
| FULL PASS | — | **KHÔNG** | Harness 5/6 + yên #97 0/1. |


## §9. Cross-read (chỉ đọc, không sửa file luồng khác)

- **T01-230** (17.160 B, 02:49Z): GAP §158 append 02:47:05Z; survey boot #178 12/12 khớp; POSTBOOT #178 chưa có lúc survey; không reboot kể từ 01:54:33Z; không boot #179.
- **T56-230** (19.881 B / `2201a186`, 02:51Z): CHẤP NHẬN. POSTBOOT #178 PASS 02:46:58Z; watcher-230 pid 163651 còn sống lúc đóng; prune 101 xong (2 file, queue 60→58); STALE 14; **REDO VẪN HỎNG** (F-230-T56-1 — unit không tìm thấy, xác nhận lần 2 liên tiếp; fail-closed, parent quyết); F-230-T56-7: chuỗi boot ngắn (#174 10.934 s, #175 3.861 s, #176 7.905 s, #177 7.430 s); không sóng lật; (q): T10-230 269→270, điều phối-230 = 271, parent-230 271→272. **Mâu thuẫn ghi nhận (không phán):** T56 §6 nói 0 cửa DECODE tới lúc đóng, nhưng marker DECODE tồn tại 02:48:52Z–~02:57Z và LIMITS T56 mtime 02:51Z nằm TRONG cửa đó.
- **T5-230** (24.019 B / `943bf532`, 02:58Z): #177 REPLAY ĐẦY ĐỦ (sơ bộ, 172/172); #178 REPLAY ĐẦY ĐỦ (sơ bộ, 172/172, đo live); #175 đủ dữ kiện đóng REPLAY ĐẦY ĐỦ; #174 KHÔNG ĐỦ DỮ KIỆN; #176 vẫn sơ bộ (thiếu bằng chứng); pin-final #177 = KHÔNG GHIM (sơ bộ, kèm caveat); pin-final #178 UNDETERMINED; E-247 tái diễn trên #177 — parent quyết.
- **T2-230** (30.421 B / `e0bdf800`, 03:04Z): FINAL #175 U, #176 U (đề xuất, hai lần đọc), #177 = 0 STRONG; n 87/101 → 87/102; ENOSPC #176/#177 UNDETERMINED, chuỗi 79→80→81 (caveat đã được parent (f)-229 giải quyết: 77→78→79); #178 prefreeze 44 @02:50:24Z; token_usage check 6: không wipe #3. DECODE 230: 1 cửa quan sát (02:48:52Z, re-touch 02:51:52Z, vắng trước 02:57:58Z); W1 230: 0 cửa tới lúc đóng.
- **T7-230** (49.410 B / `0d5d7419`, 03:01Z): run 261 TIMEOUT, CA #61 TÍNH (cf-final 135 s), họ CA 50→51 = 27S/16T/8F; SUCCEEDED 4→0; run 262 đang chạy (verdict T7-231); OUTAGE 230: chỉ 1 gap trên ngưỡng cơ học, lại là HB→HB danh nghĩa (lần 2); ngưỡng 1.600 s TÁI KHẲNG ĐỊNH (lưu ý: parent (b)-229 đã NÂNG lên 1.900 s từ đợt 230).
- **P1-230** (27.437 B, 03:19Z): E19 ĐẠT (ducking × pan nửa).
- **P2-230** (52.151 B, 03:12Z): ĐẠT (đề xuất) — tone 0/56 SẠCH (chuỗi khôi phục 0→1), vid 0/32 SẠCH, ramp KHÔNG tái diễn (F-220-P2-2: bằng chứng ủng hộ KHÔNG mở lại — parent quyết); F-230-P2-1 tự báo DECODE (pan-b, chạy lại sạch); F-227-P2-2 GIỮ MỞ (media clock 0,54–1,00×).
- **T4-230** (58.694 B, 04:00Z + `.done` 0 B 03:58Z): **yên #97 0/1 lượt hợp lệ — KHÔNG ĐẠT** (dùng hết 3/3 attempt, 03:19–03:30Z). Att1 (W1a ~03:19–03:23Z): exit 0 + median 51,0 ms ≤ 60 nhưng **LOP B vi phạm → KHÔNG HỢP LỆ (fail-closed)**. Att2 (W1b ~03:24–03:27Z): exit 0 + median 50,0 ms, LOP B vi phạm → KHÔNG HỢP LỆ. Att3 (W1c 03:27:57–03:30:47Z): partial 16/20, exit 2, median partial 48,0 ms (n=445; p90 76,6; max 127; min 29) → KHÔNG HỢP LỆ. Chân yên của FULL PASS 230: KHÔNG ĐẠT. (Chuỗi 2 đợt hợp lệ #94/#95 đã đứt từ 229.)
- **P3-230** (33.071 B, 03:59Z): J live (xem §1 LIMITS P3); J15 0/608, biên 0,318 s KHÔNG ĐỔI (229: 0/579); D-sàn12 H3 thử nghiệm đợt 3: 0/608; N11b n 29→31, median 2,592→2,588 s (ĐỔI — chuỗi đổi = 3), ĐẠT 28/31; sampler v2 KHÔNG CHẠY (early-rate 0/16 = 0,0% ≤ 15%). P3 dùng §14.2-229 bản parent làm nguồn (đã đọc đầy đủ (a)–(s)), KHÔNG dùng §14.1 của T10 làm quyết.
- **P4-230** (54.020 B, 04:10Z): parity harness 55/56 ×3 (chỉ N2a); N2a lần 34 GIỮ CHƯA; sampler TẮT (chuỗi BẬT 1 ĐỨT → 0 — early-rate 0/16 = 0,0%); H3 thử nghiệm đợt 3: 0/608; J12 phân biệt thật GIỮ 16 (pool 348→349, +1 mới a #2: decode-trước 4,402 s → preload J12 = 14,206 s > 12 s); P4 §13: T4 TỰ BÁO 1 VI PHẠM DECODE + P4 TỰ BÁO 1 ỨNG VIÊN (xem LIMITS T4/P4).
- **T9-230:** KHÔNG có LIMITS trong `docs/` lúc T8 đóng (04:32Z) — không có luồng T9 đợt này hoặc chưa đóng.
- **(r)-229 / GAP §158 — MÂU THUẪN TÁC GIẢ, GHI LẠI, KHÔNG GIẢI QUYẾT:** (r) nói parent viết §158 trực tiếp trong lượt đóng (T01-230 chưa chạy khi parent đọc). Bằng chứng ngược: T01-230 ĐÃ viết §158 lúc 02:47:05Z (LIMITS 17.160 B, nói rõ); T56/T7/T2-230 xác minh độc lập sự có mặt/nội dung §158 lúc 02:47–02:59Z; chính ghi chú đính chính của parent (GAP dòng 2945) ghi "§158 do T01-230 viết tạm…" và CHẤP NHẬN với 11 đính chính, gồm (11) chấp nhận survey #178 của T01-230 (02:44–02:45Z) làm survey của record; parent viết §14.2 lúc ~03:20:39Z (mtime aggregate), ~33 phút SAU khi T01-230 đóng (~02:48Z). Nội dung §158 + đính chính KHÔNG tranh chấp; chỉ (r) về tác giả bị mâu thuẫn. Giữ cả hai bản ghi; T10-230/parent giải quyết. Lưu ý: (s)(11) vẫn ghi "survey #178" dưới T01-231 "theo lệ", hơi khác đính chính (11) của parent.

## §10. W1 + DECODE compliance (T8)

- **F-230-T8-1: ứng viên VI PHẠM DECODE (tự báo)** — xem §3. Chờ parent/T10 phán; T8 không tự miễn.
- Mọi lần ghi khác của T8 đều có gate-check PASS 2/2 trước (pre-test 02:47:01Z, pre-retest 02:57:29Z, pre-fixture 03:00:59Z, pre-selfcheck 03:01:41Z, pre-replay 03:01:58Z, pre-harness 04:01:20Z, pre-O8 04:28:43Z, pre-write-limits 04:36:36Z) và kiểm marker vắng sau khi hạ cánh.
- W1: T8 không ghi gì trong cửa W1 (không có cửa W1 nào trong đợt 230 theo T2-230).
- DECODE cửa #2 (~03:33–03:36Z) và #3 (03:36:30–03:47:09Z): T8 chỉ chờ/poll waiter, không ghi file nào.
- Test suite 230 chưa có kiểm marker trước mỗi khối ghi (quy tắc đứng mới từ (j)-229) — nợ đợt 231. Lần chạy lại 02:57:37–03:00:44Z tuân thủ theo thủ tục (gate-check trước + kiểm lại marker sau, không marker trong lúc chạy).

## §11. Nợ

- **F-226-T8-9 (REDO) VẪN MỞ, nặng thêm:** unit `t56-redo-after-reboot.service` KHÔNG TỒN TẠI (F-229-T56-1, F-230-T56-1 — xác nhận lần 2 liên tiếp); T56-230 đóng 02:51Z không cài lại (fail-closed); chỉ đạo parent (l)/(s)-229 (cài lại + verify md5 + systemctl status + live-test qua reboot thật) viết ~03:20Z, SAU khi T56-230 đóng — nợ T56-231/parent. POSTBOOT #178 tới qua watcher respawn + T5 làm tay, không phải REDO tự động.
- **F-192-T8-3 VẪN MỞ:** gst-plugin-scanner VẮNG trên #178 (selfcheck 03:01:47Z).
- **F-230-T8-1:** chờ parent/T10 phán (ứng viên vi phạm DECODE).
- **F-230-T8-2 (kẹt P5 mới):** chờ parent/T10 gán số + phán kẹt cộng dồn 36→37.
- **Per-block marker check trong test suite:** nợ đợt 231 (theo (j)-229).
- **Nợ đứng khác (không thuộc T8):** G1 / ci-security.yml 403 / TTS 39 chờ user; file oversize 6,4 MB `benchmarks/results/webkit-blob-flaky-96x3.json` chưa quyết số phận; OUTAGE #13 nguyên nhân UNDETERMINED; DR chết 0/3 (nợ T7-230 điều tra); E-247 tái diễn trên #177 — parent quyết.

## §12. Nguồn + md5 log

- **aggregate-229:** `docs/PHASE9_ROUND229_LIMITS.md` — lúc mở 26.025 B / md5 `c2adba96` (§14.2 TRỐNG); lúc đóng 48.093 B / md5 `753aaa89293ce53dc928342a50ecc8e2`, mtime 03:20:39Z (bản parent §14.2 (a)–(s), 19 bullet). Đã đọc đầy đủ (a)–(s); quyết parent dùng làm nguồn chuỗi (xem §8). Ổn định lúc kiểm cuối 04:36:26Z.
- **GAP:** `PHASE9_GAP_ANALYSIS.md` — lúc mở 1.567.657 B / md5 `21e7198c` / 2.934 dòng (sau §157); lúc đóng 1.582.651 B / md5 `94fcb746f292156958e6be02abb4cc64`, mtime 03:22:30Z (sau §158 của T01-230 02:47:05Z + ghi chú đính chính của parent, dòng 2945; §158 dòng 2936). Ổn định lúc kiểm cuối 04:36:26Z.
- **Boot #178:** btime 1796349273 = 01:54:33Z, boot_id `82de4239-39c8-4f07-a689-31c28de49855` — xác minh độc lập trên cell này (`/proc/stat` btime, boot_id, `/proc/1` start 01:54:51.75Z). Không reboot trong đợt.
- **POSTBOOT #178:** `hidden_files/round230-t56/POSTBOOT_PASS`, 315 B / md5 `97df827d`, FLAG-WRITTEN 02:46:58Z, poll=0, replay-day-du; T5 poll0 + verify byte-identical (790 B, md5 `4468a9f2`).
- **Fixture:** hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` (khớp đợt 125); m4/n2 copy byte-identical của h-30s; blend `f1e277f0` / `f4c35a6a`.
- **Pre-check:** replay-1c C5.1 ĐẠT; replay-f-fix V2+V4 15/15 stall, FP 0 — ĐẠT; replay-wallclock V5 ĐẠT (77 log khớp); planb-b2-offline 8/8.
- **Waiter:** start 03:02:27Z, deadline 04:30Z (epoch 1796358600), GATE-MET 03:59:28Z poll 58, RC=0; `t4=0 postboot230=1` suốt.
- **LIMITS luồng khác (lúc T8 đóng, chỉ đọc):** T01 17.160 B; T2 30.421 B / `e0bdf800`; T4 58.694 B; T5 24.019 B / `943bf532`; T56 19.881 B / `2201a186`; T7 49.410 B / `0d5d7419`; P1 27.437 B; P2 52.151 B; P3 33.071 B; P4 54.020 B. T9: không có file.
- **Tham chiếu đợt 229:** `docs/PHASE9_ROUND229_T8_LIMITS.md` 31.667 B / md5 `fa4f5cf5`.

## §13. Giao phẩm

- **LIMITS:** `docs/PHASE9_ROUND230_T8_LIMITS.md` (file này; size + md5 cuối cùng ghi trong báo cáo bàn giao cho parent — file tự tham chiếu sẽ đổi sau mỗi lần ghi).
- **.done:** `docs/PHASE9_ROUND230_T8_LIMITS.md.done` — 0 B (tạo sau khi LIMITS viết xong, gate-check trước khi tạo).
- **Paths:** `~/workspace/repo-1-push/paths-loop/phase9-round230-t8.txt` — NUL-delimited, **143 entry**, chỉ file text, KHÔNG binary — 239 file binary loại khỏi batch: 46 png/mp4 (screenshot + fixture O8) + 187 file trong `o8-chromium/chrome-userdata/` + 6 `.pyc` trong `__pycache__/`.
- **Script + test (trong `hidden_files/round230-t8/`):** `check-fresh-230t8.py`, `run-webkit-230t8.sh`, `run-chromium-230t8.sh` (cả hai FAIL LOUD + BOOT-CHECK #178), `o8-driver-230t8.sh` (BOOT-CHECK #178, ĐÃ CHẠY, O8-RC=0), `wait-gate-230t8.sh` (F-229-T8-4: prefix boot mặc định từ boot hiện tại), `gate-check-230t8.sh`, `replay-1c-230t8.py`, `replay-f-fix-230t8.py`, `replay-wallclock-230t8.py`, `planb-b2-offline-230t8.py`, `selfcheck-postboot-230t8.sh`, `diag-stall-230t8.sh`, `rebuild-fixtures-230t8.sh`, `o8-s1-probe-230t8.mjs`, `launch-test-webkit-230t8.mjs`, `extract-230t8.py`, `test-fail-loud-230t8.sh` (29/29 PASS), `test-bootcheck-waiter-230t8.sh` (13/13 PASS), `test-waiter-glob-230t8.sh` (18/18 PASS — gồm W7 mới + fix F-229-T8-4), log smoke + report JSON l10/m4/n2 (+ bản chromium) + log O8 (xem paths).
- **Bằng chứng kẹt P5 (F-230-T8-2):** `smoke/run-webkit-86n2-hb128.log` (HB128 đóng băng 0.367 từ 04:07:17Z; WATCHDOG-137 ×3; probe TIMEOUT 30 s 04:08:44Z), `smoke/run-webkit-summary.txt` (exit=124, 04:20:47Z), 3 thư mục diag `smoke/stall-freshcontent-webkit-86n2-hb128-1796357362/` (04:09:22Z), `...-1796357604/` (04:13:24Z), `smoke/stall-webkit-86n2-hb128-timeout124-1796358047/` (04:20:47Z), `smoke/ram-230t8-webkit.log` (avail min 305 MB, 04:14:25Z).
- **Bằng chứng harness 5/6 trên #178:** `smoke/run-webkit-summary.txt` (ALL DONE 04:28:26Z; webkit 84l10=0 85m4=0 86n2=124; chromium 0/0/0), `smoke/run-webkit-84l10.log` + `run-webkit-85m4.log` + `run-webkit-86n2-hb128.log` + `run-chromium-*.log`, `l10-scratch/l10-webkit-loop-w1-report.json`, `m4-scratch/m4-webkit-w7-report.json`, `n2-hb128-scratch/n2-webkit-w7-report.json` (+ bản chromium).
- **Stage (luật đứng):** sau khi copy LIMITS + `.done`, chạy `md5sum` TRÊN ĐƯỜNG repo-1 — kết quả trong báo cáo bàn giao cho parent (không tự ghi md5 của chính file này vào §13).

— T8-230, đóng cờ 04:44Z 04/12/2026.
