# PHASE9_ROUND226_T8_LIMITS.md — T8 đợt 226 (harness 6/6 + driver FAIL LOUD + sửa waiter glob)

T8-226 — Editing Core — Audio Mixer, đợt thứ 36 theo hướng mới.
Đợt 226 mở lượt cron 12:35:51 +07 01/12/2026 (= 05:35:51Z, run 239) trên boot #171.
Hạn cờ ~08:00Z, hạn cứng 08:35:51Z 01/12/2026. T8 đóng cờ 08:08Z (trong hạn cứng).

## §0. Verdict — 0/6 KHÔNG CHẠY (gate không đủ — reboot giữa đợt, không có POSTBOOT #172)

- **Harness 6/6: 0/6 KHÔNG CHẠY.** Không có lượt đo nào được tính. Lý do: boot #171 chết 07:25:36Z, boot #172 mới lên (btime 1796109936, boot_id `11d65114-e662-4d31-9e15-8bab439d8480`); POSTBOOT #172 KHÔNG TỒN TẠI (T56-226 đã đóng cờ 07:18Z TRƯỚC reboot; watcher chết theo reboot; không có T56 REDO nào được spawn tới 08:07:16Z). Theo brief: gate không đủ tới hạn cờ → báo rõ 0/6 KHÔNG CHẠY + lý do, **KHÔNG PHẠT CHUỖI**.
- **O8: KHÔNG CHẠY** (cùng lý do — gate không đủ).
- **V5 / E4 / B1 / B2: GIỮ NGUYÊN** (không có lượt đo mới để thăng cấp hay hạ cấp — xem §7).
- **FULL PASS đợt 226: KHÔNG** (chân yên đã KHÔNG ĐẠT — yên #93 0/1; xem §8).
- Hai nhiệm vụ nợ F-225-T8-1 (driver FAIL LOUD) và F-225-T8-6 (waiter glob) **ĐÃ HOÀN THÀNH + test PASS** (xem §2–§3) — đây là phần giao phẩm chính của đợt này.

## §1. Timeline đợt 226 (giờ Z 01/12/2026)

| Thời điểm | Sự kiện |
|---|---|
| 05:35:51Z | Đợt mở (run 239) trên boot #171 (btime 05:24:01Z, boot_id `5a83b732`) |
| 05:47:51Z | T8 kiểm nguồn lần 1 — KHỚP brief (225 `2daf2cdb`, 224 `b9a1833b`, GAP `da0ecc2e` §152) |
| 05:48–05:50Z / 05:54–06:02Z | Sóng lật 6 + 7 lật cả 7 nguồn; parent khôi phục 06:05:04Z |
| 05:59:17Z | Waiter T8 bắt đầu poll (t4 + postboot171), deadline 08:00Z |
| 06:05:52Z | POSTBOOT #171 PASS (T56-226, replay-day-du, poll0) |
| 06:13Z | GAP §153 append HỢP PHÁP (T01-226 REDO); GAP mới 1.553.516 B / `d15a231d` |
| 06:24:18Z | T8 kiểm nguồn lần 2 — KHỚP hết (GAP `d15a231d`) |
| 06:33:54–06:37:46Z | T4 attempt1 (W1a): 20/20, LOP B 5/5, tickCost không đọc được → retry fail-closed |
| 06:37:47–06:41:52Z | T4 attempt2 (W1b): 20/20, LOP B VI PHẠM (B5 RAM min 477 MB) → retry |
| 06:51:43–06:55:28Z | T4 attempt3 (W1c): 20/20, LOP B VI PHẠM (B2 load1 max 4,23) → hết ngân sách 3/3 |
| 06:56:01Z | Poller T4 thoát (exit 11 — hết ngân sách, 0 lượt hợp lệ) |
| 07:11–07:14Z | T4 viết LIMITS (43.364 B / `39a8d755`) + đóng cờ 07:14Z |
| 07:15:05Z | T4 .done `PHASE9_ROUND226_T4_LIMITS.md.done` 4.759 B (tên KHÁC đợt 225 — xem F-226-T8-8) |
| 07:22:04Z | T8 kiểm nguồn lần 3 — KHỚP hết; W1/DECODE vắng; gate T4+POSTBOOT#171 đủ (xác minh tay) |
| 07:23:07Z | Fixture rebuild xong, md5 khớp đợt 125 (hevc `ba0c7c62`, i7 `f05daed8`, h `fbaa3d1a`, g `a1fb8549`) |
| 07:23:12Z | **Harness lần 1 bắt đầu** (trên #171): CHECK-FRESH-OK; webkit 84l10 exit=0 (07:24:36Z) |
| 07:25:36Z | **REBOOT #171 → #172** (VM reboot — runtime restart; #171 sống 7.291 s) |
| ~07:26Z | Harness lần 1 chết giữa webkit 85m4 (lock vite t8-round226 kẹt port 5490) |
| 07:26:53Z | T8 nhả tay lock kẹt (giữ 121 s); nguồn kiểm lại — KHỚP |
| 07:27:02Z | **Harness lần 2 (T8 chạy lại TRƯỚC khi biết đã reboot — lỗi của T8)**: 84l10 exit=2 sau 10 s — "không thấy clip /tmp/l10/clips/h_h264_320x180_30s.mp4" (/tmp bị xóa theo reboot) |
| ~07:27:3xZ | T8 KILL lần 2 ngay khi phát hiện boot mới (85m4 đang chờ cooldown lock); lock nhả, không process nào sống |
| 07:28Z | Note T8→T56 (`round226-t8-note-to-t56.md`): nhờ POSTBOOT #172 gấp |
| 07:29:10Z | Waiter sửa lại (F-226-T8-8): chấp nhận cả 2 tên .done, chờ POSTBOOT #172, deadline 08:08Z; test W6 PASS |
| 07:29–08:07Z | Chờ POSTBOOT #172: 39 poll, t4=1 postboot172=0 suốt; T56 im từ 07:26Z; không có T56 REDO |
| 08:08:10Z | Kiểm nguồn lần cuối — KHỚP hết; W1/DECODE vắng; đóng cờ 0/6 KHÔNG CHẠY |

## §2. Driver FAIL LOUD khi thiếu check-fresh (nợ F-225-T8-1) — ĐÃ XONG, test 28/28 PASS

- **Nguyên nhân gốc:** `run-webkit-225t8.sh:134` và `run-chromium-225t8.sh:126` có `fc_out=$(python3 "$T8/check-fresh-225t8.py" "$log" 2>/dev/null || echo "OK maxspan=?")`. `check-fresh` không có `sys.exit` (exit 0 khi OK/TRIGGER, nonzero chỉ khi exception/thiếu file) nên fallback che mất lỗi thiếu file — watchdog live vô hiệu 5/6 pha đợt 225.
- **Sửa (cả 2 driver, `run-webkit-226t8.sh` + `run-chromium-226t8.sh`):**
  - Pre-check lúc khởi động (trước Xvfb, giữa marker `# FAIL-LOUD-PRECHECK-START/END`): file phải tồn tại, `python3 -m py_compile` phải PASS, smoke run trên log rỗng phải exit 0 — nếu không, ghi `FAIL-LOUD-CHECK-FRESH-MISSING/BROKEN/SMOKE` vào summary + exit 1, không pha nào chạy, không Xvfb.
  - Trong vòng lặp (giữa marker `# FAIL-LOUD-LOOP-START/END`): bắt `fc_rc`; nếu nonzero, ghi `FAIL-LOUD-CHECK-FRESH` + traceback vào summary, kill node pid, đặt `FC_FAIL=1`, break; sau `wait`, nếu `FC_FAIL=1`, nhả vite lock, snapshot log, `exit 1` (driver dừng ngay, trap cleanup chạy).
- **Cùng sửa:** `replay-wallclock-226t8.py` (kiểm tồn tại replay-f-fix, NEW_CF, OLD_CF trước khi load — sửa F-225-T8-7, cùng nguyên nhân gốc) và `planb-b2-offline-226t8.py` (kiểm CF tồn tại, exit 2).
- `run-webkit-226t8.sh` chạy cả 6 pha (3 WebKit + 3 Chromium); `run-chromium-226t8.sh` là backup legacy (WebKit đã comment) — cả hai sửa giống nhau. `bash -n` OK mọi script; `python3 -m py_compile` OK mọi file .py.
- **Test `test-fail-loud-226t8.sh`: 28/28 PASS** (`smoke/test-fail-loud-226t8.log`). Trong đó: T2 driver thật với check-fresh dời đi → exit 1 trong 0 s, summary có FAIL-LOUD-CHECK-FRESH-MISSING, không ALL DONE, không Xvfb:199, file khôi phục byte-identical (md5 `65a4721b`); T3 code pre-check trích đúng từ driver thật PASS khi file có / exit nonzero + FAIL LOUD khi thiếu; T4 code trong vòng lặp trích đúng giết fake node + FC_FAIL=1 khi thiếu check-fresh, node sống + FC_FAIL=0 khi log rỗng OK; T5 replay-wallclock exit FAIL LOUD khi thiếu check-fresh.
- **Bằng chứng FAIL LOUD hoạt động trên đĩa thật:** harness lần 2 đợt này — 84l10 exit=2 sau 10 s vì thiếu fixture (`/tmp/.../h_h264_320x180_30s.mp4`), driver dừng pha ngay thay vì chạy mù (xem §5). (Lỗi lần 2 là thiếu fixture chứ không phải thiếu check-fresh, nhưng cùng cơ chế dừng-sớm.)

## §3. Sửa waiter glob khớp dotfile .done (nợ F-225-T8-6) — ĐÃ XONG, test 14/14 PASS

- **Viết lại `wait-gate-226t8.sh`:** `.done` kiểm bằng `[ -f "$G/round226-t4/.done" ]` (glob `*` không bao giờ khớp dotfile); POSTBOOT #171 qua grep `5a83b732` trong `round226-t56/POSTBOOT_PASS*`; deadline 08:00Z (ban đầu); G/W/DEADLINE ghi đè qua env `T8_WAIT_G/T8_WAIT_W/T8_WAIT_DEADLINE` cho test.
- **Ghi log an toàn theo luật W1 siết (g)-225:** waiter đệm poll lines trong bộ nhớ (`BUF`), chỉ flush ra file khi cả 3 đường W1 VÀ cả 2 đường DECODE đều vắng; nếu có marker lúc thoát, buffer in ra stdout (session buffer, không phải file) — không ghi file trong cửa. Đường W1: `~/workspace/repo-1/W1-ACTIVE`, `goals/.../hidden_files/W1-ACTIVE`, `goals/.../hidden_files/round226-t4/W1-ACTIVE`. Đường DECODE: `goals/.../hidden_files/DECODE-MEASURING`, `~/workspace/repo-1/DECODE-MEASURING`, `$G/DECODE-MEASURING`.
- **Test `test-waiter-glob-226t8.sh`: 14/14 PASS** (`smoke/test-waiter-glob-226t8.log`). Trong đó: glob cũ chứng minh FAIL trên dotfile `.done`, `[ -f ]` khớp; waiter thật GATE-MET exit 0 với fake .done + POSTBOOT #171; GATE-NOT-MET exit 1 khi thiếu .done + deadline qua; KHÔNG ghi file khi W1 hoặc DECODE hiện (buffer in stdout dạng GATE-MET-HELD-BUFFER). Lần chạy đầu 13/14 vì DECODE-MEASURING thật đang bật 05:56:40Z (waiter giữ buffer đúng luật); chạy lại sau khi DECODE gỡ → 14/14.
- **Waiter lần 1 (thật, 05:59:17–07:22:19Z):** 84 poll, `t4=0 postboot171=1` suốt (T4 chưa đóng .done tên cũ); giữ buffer đúng luật trong các cửa W1a/W1b/W1c (06:33:54–06:41:52Z) và các cửa DECODE (05:56:40Z–~06:02Z, 06:31–06:33Z, 06:46Z...); bị T8 kill 07:22:19Z khi gate đã xác minh tay (xem §4).

## §4. Pre-checks trên boot #171 — TẤT CẢ PASS (log trong `round226-t8/smoke/`)

Các pre-check chạy 05:47–06:06Z trên #171, TRƯỚC reboot; kết quả đứng về mặt kỹ thuật (chứng minh công cụ sẵn sàng) nhưng KHÔNG dùng làm verdict harness vì harness không chạy:

- `replay-1c-226t8.py`: C5.1 ĐẠT (trigger ở elapsed≈125 s, 0 FP trên clean log).
- `replay-f-fix-226t8.py`: V2 10/10 + V4 5/5 = **15/15 stall, FP 0**.
- `replay-wallclock-226t8.py`: **V5 ĐẠT** (5/5 blind stall, 0 FP trên 44 clean log duy nhất); regression check-fresh-226t8.py vs 197t8.py **77/77 MATCH**. V5 giữ LIVE.
- `planb-b2-offline-226t8.py`: **8/8 như thiết kế** (5 TRIGGER @125 s + 3 OK).
- `selfcheck-postboot-226t8.sh` (06:06:35Z): lib 6/6 CÓ, GST plugin dir 269 .so, libgst* 79, gst-inspect CÓ, dpkg.log 1506 dòng, apt cache 174, lists 28. Boot ấm (T56 repair xong).
- Chrome headless probe 06:01:37Z: exit 0, `<html><head></head><body></body></html>` (binary `~/.cache/ms-playwright/chromium-1254/chrome-linux64/chrome`; đường tương đối `chromium-1254/...` từ repo-1 KHÔNG tồn tại — chạy từ home hoặc đường tuyệt đối).
- Debroot GST: 269 .so (`~/workspace/tmp-q6r3-debroot/usr/lib/x86_64-linux-gnu/gstreamer-1.0/`).
- Fixture /tmp lúc đó đã bị xóa do reboot #170→#171 — đã rebuild sau gate (07:23:07Z, md5 khớp đợt 125), rồi lại bị xóa do reboot #171→#172 (xem §5).

## §5. Harness 6/6 — 0/6 KHÔNG CHẠY (hai lần chạy đều HỦY, không số nào được tính)

### Lần 1 — trên boot #171, bị reboot giết (07:23:12–~07:26Z)
- Gate lúc chạy: T4 .done (tên mới, xác minh tay 07:22:04Z) + POSTBOOT #171 (06:05:52Z) + W1/DECODE vắng + nguồn KHỚP + fixture md5 khớp. Chạy hợp lệ.
- CHECK-FRESH-OK (smoke: OK maxspan=0s wd=0 maxgap=0s). WebKit 84l10 exit=0 end 07:24:36Z, live_diags=0.
- WebKit 85m4 bắt đầu 07:24:52Z (lock t8-round226 port 5490); VM reboot 07:25:36Z giết toàn bộ (driver, Xvfb :199, node, sampler). Không có log 85m4 hoàn chỉnh; 84l10 exit=0 trên #171 **KHÔNG được tính** (đợt không hoàn tất, boot đã chết — không ghép kết quả nửa vời).
- Dọn dẹp: lock vite kẹt (t8-round226, pid 79795, port 5490, tuổi 111 s) — T8 nhả tay 07:26:53Z (giữ 121 s); port 5490/5390 = 000; không process harness nào sống.

### Lần 2 — trên boot #172 lạnh, T8 kill ngay (07:27:02–~07:27:3xZ)
- **Lỗi của T8:** chạy lại driver TRƯỚC khi kiểm tra boot — lúc đó chưa biết VM đã reboot. Driver khởi động 07:27:02Z và tự ghi `boot 11d65114... btime 07:25:36Z` vào summary — T8 đọc được và kill ngay.
- WebKit 84l10 exit=2 end 07:27:18Z (chỉ 10 s): "HARNESS LỖI: không thấy clip /tmp/l10/clips/h_h264_320x180_30s.mp4" — /tmp bị xóa theo reboot, fixture chưa rebuild trên #172. Driver dừng pha ngay (FAIL LOUD hoạt động).
- T8 kill toàn bộ cây process (process.kill, SIGTERM) lúc 85m4 đang chờ cooldown lock (15 s); lock đã nhả, port 5390 = 000, không process nào sống. Lần 2 **HỦY HOÀN TOÀN**.
- Bài học (nợ T8-227): kiểm boot_id/btime NGAY TRƯỚC khi chạy lại driver sau bất kỳ gián đoạn nào — không chạy lại mù. (F-226-T8-10.)

### Sau đó — chờ POSTBOOT #172 (07:29–08:08Z)
- Note T8→T56 viết 07:28Z (`goals/.../hidden_files/round226-t8-note-to-t56.md`): nhờ respawn watcher + early-repair + POSTBOOT #172 gấp (harness cần ~17 phút + O8 ~3 phút sau POSTBOOT).
- Waiter sửa lại 07:29:10Z (F-226-T8-8): chờ POSTBOOT #172, deadline 08:08Z. Test W6 PASS (fake G: renamed .done + POSTBOOT 11d65114 → GATE-MET exit 0).
- Kết quả: 39 poll (07:29–08:07:16Z), `t4=1 postboot172=0` suốt. Thư mục T56 im từ 07:26Z (replay-watch-226.log dừng 07:26:07Z). T56-226 đã đóng cờ 07:18Z (TRƯỚC reboot) nên không tự làm POSTBOOT #172; không có T56 REDO nào được spawn tới 08:07:16Z. `subagent.list` 07:29Z: chỉ còn T8 đang chạy.
- Tính toán hạn: dù T56 REDO spawn lúc 07:57Z và repair nhanh như #171 (~16 phút), POSTBOOT #172 cũng chỉ có ~08:13Z; harness 17 phút → 08:30Z, O8 3 phút → 08:33Z, đóng cờ ~08:37Z — VƯỢT hạn cứng 08:35:51Z. Gate thực tế đã không còn kịp từ ~07:50Z. T8 đóng cờ 0/6 lúc 08:08Z theo đúng brief.

## §6. O8 — KHÔNG CHẠY

- `o8-driver-226t8.sh` (WebKit attempt1 + attempt2 + Chromium control; kỳ vọng 21/21 mỗi lần, S1 PASS) đã sẵn sàng nhưng KHÔNG chạy — gate POSTBOOT không đủ. O8 đợt 225 là 3/3; chuỗi O8 GIỮ 3/3 (không thay đổi).
- Driver O8 gate đã kiểm bằng đọc code: kiểm POSTBOOT_PASS chứa full boot_id hiện tại trong round226-t56 trước; lock `t8-round226` port 5560. (Gate này cũng sẽ chặn O8 trên #172 lạnh — đúng luật.)

## §7. Chuỗi + B1/B2/V5/E4 — GIỮ NGUYÊN (không lượt đo mới)

| Chuỗi | Vào đợt 226 | Sau đợt 226 | Ghi chú |
|---|---|---|---|
| Harness 6/6 | 15 | **15 (GIỮ)** | 0/6 không chạy — không phạt chuỗi (brief) |
| 84l10 | 18 | **18 (GIỮ)** | 84l10 lần 1 exit=0 trên #171 KHÔNG tính (đợt hủy) |
| 86n2-P1 | 43 | **43 (GIỮ)** | |
| B1 | 17 | **17 (GIỮ)** | |
| B2 (harness live) | 18 | **18 (GIỮ)** | |
| E4 (WebKit 84l10 W1-lần1 sync) | 14/14 | **14/14 (GIỮ)** | Không có bằng chứng E4 mới |
| O8 | 3/3 | **3/3 (GIỮ)** | O8 không chạy |
| V5 LIVE | 15/15 | **15/15 (GIỮ)** | Pre-check wallclock V5 ĐẠT trên #171 (5/5 blind stall, 0 FP / 44 log); không phải lượt harness |
| Kẹt mới cumulative | 35 | **35 (GIỮ)** | Không có lượt đo → không đếm tái diễn/không tái diễn (chuỗi 9 lần không tái diễn đứng yên) |
| Kẹt #35 | — | — | Không đo |
| RAM min | 837.464 kB (đợt 225) | **Không có số mới** | Kỷ lục 169.860 kB đợt 210 vẫn CHƯA QUYẾT |

## §8. Cross-read: T4-226 — yên #93 0/1 (chân yên FULL PASS KHÔNG ĐẠT)

- T4-226 LIMITS: `docs/PHASE9_ROUND226_T4_LIMITS.md` — 43.364 B / md5 `39a8d7550fab8abbdcbd9d2c7403e703`; .done `PHASE9_ROUND226_T4_LIMITS.md.done` 4.759 B (07:15:05Z); paths 7 entry. Đóng cờ 07:14Z.
- **Verdict: KHÔNG ĐẠT — yên #93 0/1 lượt hợp lệ (hết ngân sách 3/3).** Chuỗi 0 lượt hợp lệ LẶP LẠI LẦN THỨ 10 (#84→#93). Lần hợp lệ gần nhất: #83 (đợt 215, attempt3, median 53,0 ms).
- Att1 (#171): 20/20 exit 0, median **80,0 ms** — median sạch-tải CAO NHẤT từng ghi (trước đây 70,0 đợt 225), LOP B ĐẠT 5/5 — không hợp lệ vì median >60. (Median khôi phục hậu kiểm sau lỗi analyzer F-226-T4-2; poller retry fail-closed là đúng hướng.)
- Att2 (#171): 20/20, median 76,5 ms, LOP B VI PHẠM (B5 RAM min 477 MB, 5 mẫu <500 MB).
- Att3 (#171): 20/20, median 70,0 ms, LOP B VI PHẠM (B2 load1 max 4,23 — 11 mẫu >4 trong cửa đo).
- P3' GIỮ 60 lượt; chuỗi median GIỮ n=55, mean 47,8818; labellag (b) 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 3 attempt — chuỗi 4 đợt có event ĐỨT (F-226-T4-6).
- Spike ngưỡng 3,0: att1 39 (29 trong cửa đo, 0 vượt 4); att2 0; att3 46 (40 trong cửa đo, 11 vượt 4).
- **Chân yên của FULL PASS đợt 226: KHÔNG ĐẠT (0/1).**
- T4 tự báo F-226-T4-15: ghi LIMITS 07:11:38Z khi cờ DECODE xuất hiện lại 07:09:24Z (không kiểm marker trước); T4 đã dừng, chờ cờ gỡ ~07:13Z rồi mới ghi .done/paths; đề xuất KHÔNG phải vi phạm (cùng mẫu (d)-225) — chờ parent/T10 phán.
- F-226-T4-1: P4 ghi 3 file scratch ~596 KB trong W1a (cửa đo att1) — ứng viên vi phạm theo luật siết (g)-225, chờ parent/T10 phán; chuỗi 0 vi phạm W1 2 → 0 nếu tính, 2 → 3 nếu không.

## §9. Cross-read: các luồng khác đợt 226 (chỉ từ LIMITS đã đóng — không dùng làm nguồn quyết cho số của T8)

| Luồng | LIMITS (size / md5) | Verdict chính |
|---|---|---|
| T4 | 43.364 B / `39a8d755` | KHÔNG ĐẠT — yên #93 0/1 (xem §8) |
| T9 | 42.530 B / `f8beec74` | Đóng cờ ~07:27Z (E-247 / B2 / live-check — xem LIMITS T9) |
| P4 | 29.853 B / `a430b034` | CHẤP NHẬN CÓ ĐIỀU KIỆN (harness/parity + N2a lần 30 + gate kill process group) |
| P1 | 16.461 B / `1c4cc1e4` | CHẤP NHẬN — solo 59/59 render + dry-run 63/63 (E15 mới 4+4, PASS ngay lần đầu) |
| P2 | 56.027 B / `c5d8e990` | CHẤP NHẬN CÓ ĐIỀU KIỆN — tone VƯỢT 1 ô 0,0008 dB; first-window pass a TÁI DIỄN + pass d −0,352 dB; F-226-P2-1 cờ DECODE mở giữa pan-b |
| P3 | 20.748 B / `c978b94b` | J live + J15 offline + N11b + sampler v2 |
| T5 | 14.661 B / `fe953d3b` | **Replay #170 = REPAIR (chính thức)** — journal #170 không có (volatile, chỉ liệt kê #171) |
| T56 | 14.751 B / `aa1ccb20` | CHẤP NHẬN — POSTBOOT #171 đã ghi, watcher-226 đang chạy, prune 97 phần 2 xong (trước reboot) |
| T7 (REDO) | 38.163 B / `d8e8f4a8` | Đóng cờ 06:19:56Z (run 238 TIMEOUT + CA — xem LIMITS T7) |
| T2 (REDO) | 35.660 B / `5898b790` | Đóng cờ 06:27Z ((m) FINAL + ENOSPC + hợp nhất luật W1/DECODE) |
| T01 (REDO) | 11.812 B / `ec209a92` | GAP §153 append hợp pháp (06:13Z) |
| T8 (luồng này) | — | 0/6 KHÔNG CHẠY (xem §0) |

**FULL PASS đợt 226: KHÔNG** (yên #93 0/1 đã chặn; T8 0/6 không chạy; P4 CHẤP NHẬN CÓ ĐIỀU KIỆN).

## §10. Tuân thủ luật W1 / DECODE (tự báo đầy đủ)

- T8 KHÔNG vi phạm W1/DECODE trong đợt này (theo hiểu của T8; chờ parent/T10 phán các điểm dưới).
- Mọi lần ghi file của T8 đều khi marker vắng, trừ 2 điểm sau (ghi thật):
  1. **Sửa script nhỏ trong work-dir ~05:56–05:57Z** (lúc DECODE đang bật 05:56:40Z–~06:02Z): vài edit script làm việc (không phải deliverable đo, không chạm probe/vite/media, không gây tải đo được) — cùng lớp với phán (d)-225 cho F-225-T4-14 (bookkeeping của chính tiến trình, KHÔNG phải vi phạm DECODE). T8 đã dừng ghi ngay khi phát hiện DECODE và chỉ làm việc chỉ-đọc (replay với stdout capture, chrome probe) cho tới khi cờ gỡ.
  2. **Waiter giữ buffer đúng luật** trong các cửa W1a/W1b/W1c + các cửa DECODE — không ghi file trong cửa; buffer flush sau khi cờ gỡ (poll 43–44 có đủ trong log, không mất dòng).
- T4 F-226-T4-15 (ghi LIMITS trong cửa DECODE 07:09:24Z) và F-226-T4-1 (P4 scratch trong W1a): T8 chỉ ghi nhận từ LIMITS/.done của T4 — quyền phán thuộc parent/T10.
- Không ghi nào của T8 chạm vào probe/vite/media của luồng khác trong cửa đo của họ.

## §11. Nợ sang đợt 227 (cho T8-227 / T56-227 / parent)

- **F-226-T8-8 (mới):** T4-226 đổi tên .done thành `PHASE9_ROUND226_T4_LIMITS.md.done` — waiter kiểm đúng tên `.done` MISS suốt (t4=0 dù T4 đã đóng 07:14Z). ĐÃ SỬA 07:29Z: waiter chấp nhận cả hai tên; test W6 PASS (fake G). Nợ T8-227: test đầy đủ lại + đề xuất luật tên .done thống nhất (khuyến nghị: giữ `.done` như mọi đợt trước, hoặc waiter kiểm `*.done` + `.done`).
- **F-226-T8-9 (mới):** T56-226 đã đóng cờ 07:18Z TRƯỚC reboot 07:25:36Z nên không ai làm POSTBOOT #172; không có cơ chế spawn T56 REDO tự động khi watcher chết giữa đợt. Đề xuất parent: T56-227 (hoặc REDO) survey #172 + respawn watcher + POSTBOOT #172 ngay đầu đợt 227; T8-227 chạy lại harness 6/6 trên #172 sau POSTBOOT.
- **F-226-T8-10 (mới — lỗi của T8):** chạy lại driver sau gián đoạn mà không kiểm boot_id/btime trước (lần 2, 07:27:02Z, trên boot lạnh #172). Đã kill ngay khi phát hiện; không số nào được tính. Nợ T8-227: thêm bước kiểm boot vào checklist chạy driver (so sánh boot_id hiện tại với boot trong summary lần chạy trước).
- **F-225-T8-1 / F-225-T8-6 / F-225-T8-7: ĐÃ TRẢ** (xem §2–§3). F-225-T8-7 (replay-wallclock FAIL LOUD) trả cùng §2.
- **POSTBOOT #172 chưa làm** — thuộc T56-227 (xem F-226-T8-9). Fixture /tmp đã mất theo reboot — T8-227 rebuild lại sau POSTBOOT #172 (script `rebuild-fixtures-226t8.sh` sẵn, md5 kỳ vọng đợt 125).
- Chuỗi harness 6/6 GIỮ 15; 84l10 GIỮ 18; 86n2-P1 GIỮ 43; B1 GIỮ 17; B2 GIỮ 18; E4 GIỮ 14/14; O8 GIỮ 3/3; V5 GIỮ LIVE 15/15 — T8-227 chạy lại từ các số này (không trừ, không cộng).

## §12. Nguồn + nhật ký kiểm md5 (kiểm trước MỌI lần ghi — luật đứng sau sóng lật)

| Nguồn | Kỳ vọng (brief + cập nhật 06:05Z/06:13Z) | Kiểm 05:47:51Z | Kiểm 06:24:18Z | Kiểm 07:22:04Z | Kiểm cuối 08:08:10Z |
|---|---|---|---|---|---|
| aggregate-225 (BẢN PARENT) | 43.837 B / `2daf2cdb` | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-224 | 59.224 B / `b9a1833b` | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-223 | 58.614 B / `33caa827` | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-222 | 47.705 B / `1f78e6ba` | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-221 | 49.381 B / `4e2d74e6` | KHỚP | KHỚP | KHỚP | **KHỚP** |
| aggregate-220 | 40.370 B / `82e10b4b` | KHỚP | KHỚP | KHỚP | **KHỚP** |
| GAP (§153 append hợp pháp) | 1.553.516 B / `d15a231d` / 2.920 dòng | `da0ecc2e` §152 (trước append) | KHỚP | KHỚP | **KHỚP** |

- Sóng lật 6 (05:48–05:50Z) + sóng 7 (05:54–06:02Z) lật cả 7 nguồn; parent khôi phục 06:05:04Z. T8 KHÔNG dùng bản giả nào: aggregate-225 46.629 B / `bc290ee2` (§14.2 "điền sẵn lần 31"), GAP 1.527.825 B / `b7d2bed1`, `hidden_files/round225-parent-verify/` (giả, tạo 05:59Z), mục log giả build-loop-log ~06:0xZ, MEMORY.md viết lại 06:01:18Z. T8 KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-226.
- Tranh chấp tác giả VẪN CHƯA NGÃ NGŨ (theo §14.2-225 bản parent): tổng điền sẵn 28 hay 29; tổng viết-lại-sau-đóng 5 hay 7. T8 trích §14.2-225 bản parent làm nguồn quyết.
- (q) kỳ vọng GIỮ NGUYÊN như brief: T10-226 257→258; điều phối-226 = 259; parent-226 259→260. (T8 không viết §14.2 — số này để parent/T10 xác nhận.)
- Boot #171: btime 1796102641 = 05:24:01Z, boot_id `5a83b732-d6c2-4dcd-ad9c-4773b29eff57` — ĐÃ XÁC NHẬN chính thức (survey T01-226). Boot #172: btime 1796109936 = 07:25:36Z, boot_id `11d65114-e662-4d31-9e15-8bab439d8480` — CHƯA XÁC NHẬN (thuộc T01-227/T56-227). #171 sống 7.291 s; #169 KHÔNG BAO GIỜ xác nhận chính thức (chết ~03:19:50Z, sống 7.271 s); #170 chết ~05:24:01Z, sống 7.451 s.

## §13. Giao phẩm + xác minh

- LIMITS này: `docs/PHASE9_ROUND226_T8_LIMITS.md` (+ `.done` cạnh LIMITS và bản sao trong `hidden_files/round226-t8/` + `goals/.../hidden_files/round226-t8/`).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round226-t8.txt` (NUL-delimited, chỉ file text).
- Script + test (trong `hidden_files/round226-t8/`): `check-fresh-226t8.py` (md5 `65a4721b`), `run-webkit-226t8.sh`, `run-chromium-226t8.sh` (cả hai FAIL LOUD), `wait-gate-226t8.sh` (đã sửa F-226-T8-8), `replay-1c-226t8.py`, `replay-f-fix-226t8.py`, `replay-wallclock-226t8.py`, `planb-b2-offline-226t8.py`, `selfcheck-postboot-226t8.sh`, `diag-stall-226t8.sh`, `rebuild-fixtures-226t8.sh`, `o8-driver-226t8.sh`, `o8-s1-probe-226t8.mjs`, `launch-test-webkit-226t8.mjs`, `extract-226t8.py`, `test-fail-loud-226t8.sh` (28/28 PASS), `test-waiter-glob-226t8.sh` (14/14 PASS), log smoke (xem paths).
- Note điều phối: `goals/capcut-clone-video-editor/hidden_files/round226-t8-note-to-t56.md` (2.487 B — ngoài repo-1, không nằm trong paths).
- KHÔNG sửa aggregate-220/221/222/223/224/225, KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-226. KHÔNG push GitHub, KHÔNG release/tag.

— T8-226, đóng cờ 08:08Z 01/12/2026.
