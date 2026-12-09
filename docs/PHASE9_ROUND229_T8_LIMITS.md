# PHASE9_ROUND229_T8_LIMITS.md — T8 đợt 229 (harness 6/6 HOÀN THÀNH + O8 21/21 ×3 + chạy lại 86n2 XONG trên boot #177 đề xuất sau reboot #176→#177; #36 KHÔNG tái diễn lần 2)

T8-229 — Editing Core — Audio Mixer, đợt thứ 39 theo hướng mới.
Đợt 229 mở lượt cron 06:35:51 +07 04/12/2026 (= 23:35:51Z 03/12, run 261)
trên boot #176 đề xuất (btime 1796333938 = 21:38:58Z, boot_id `ff7da2af-…`).
Hạn cờ ~02:00Z, hạn cứng 02:35:51Z 04/12/2026. T8 đóng cờ 01:27Z (trong hạn).

## §0. Verdict — HARNESS 6/6 HOÀN THÀNH + O8 ĐẠT + 86n2 CHẠY LẠI XONG + #36 KHÔNG TÁI DIỄN LẦN 2

- **Harness 6/6: HOÀN THÀNH — ĐẠT 6/6 (exit 0 cả 6 pha, HARNESS-RC=0).**
  Trên boot #177 đề xuất (btime 1796341843, boot_id `e67a2f23-…`), 01:00:53–
  01:17:43Z: WebKit 84l10 + 85m4 + 86n2-hb128 exit=0; Chromium 84l10 + 85m4 +
  86n2-hb128 exit=0; `ALL DONE 01:17:43Z`, live_diags=0 mọi pha. Đây là đợt
  harness 6/6 hoàn thành đầu tiên kể từ khi chuỗi về 0 (đợt 228 dở dang do
  reboot; đợt 227 chỉ 5/6 do kẹt #36). **Chuỗi 6/6: 0 → 1 (đề xuất).**
- **86n2 chạy lại: XONG — P1 PASS 01:06:07Z trong pha HOÀN CHỈNH, không caveat.**
  Đợt 228 pha 86n2 dở ở P6-wait (reboot giết driver); đợt này pha chạy trọn
  (P1/P2/P3/P4×3/P5 PASS + P6-wait 90 s đủ + P6-after-landing n=49/50),
  exit=0 01:09:42Z. **86n2-P1: 45 → 46 (đề xuất, KHÔNG caveat — pha hoàn tất).**
  Tiền lệ đợt 204 (pha PASS tính chuỗi dù harness 5/6) không còn cần tới:
  pha này hoàn chỉnh.
- **O8: ĐẠT — 21/21 pass, 0 fail, 0 note, cả 3 lần chạy.**
  O8-GATE-PASS 01:19:23Z (postboot e67a2f23, gst_so=269, inspect=1624,
  dpkg=1519); WebKit attempt1 exit=0 01:20:25Z 21/21; attempt2 (xác nhận)
  exit=0 01:21:26Z 21/21; Chromium exit=0 01:22:22Z 21/21; O8 DONE 01:22:22Z,
  O8-RC=0. **O8: 3/3 → 4/4 (đề xuất).**
- **Kẹt #36: KHÔNG TÁI DIỄN — lần 2 (đề xuất, trên boot sống).**
  84l10-W2 trên #177 PASS: playhead 4,267 → 29,067 trong 30 s (n=15→88),
  tới cuối=30, restart Δ=0, errors=0 — không đóng băng ở `setPlayhead(0)`.
  Lần 1 (đợt 228) có caveat boot đã chết; lần này quan sát trên boot sống
  #177, pha hoàn chỉnh. **Chuỗi không-tái-diễn #36: 1 → 2 (đề xuất).**
- **E4: PASS — chuỗi 16 → 17 (đề xuất).** E4 PASS trong log 84l10 #177
  (tới cuối=true, ended=true, ct cuối=4, errors=0; CÓ dòng E4 PASS của driver).
- **84l10: PASS (pha hoàn chỉnh, exit 0) — chuỗi 1 → 2 (đề xuất).**
- **Kẹt #35 không tái hiện: 85m4 P3 PASS 01:04:09Z — 11 → 12 lần (đề xuất).**
- **B1/B2: 0 → 1 (ĐỀ XUẤT, chờ parent/T10 phán — xem §9).** Harness 6/6
  hoàn thành, 0 trigger trong cả 6 pha (V2/V5 im lặng trên boot sống).
  Caveat: đợt 229 KHÔNG sạch toàn diện (yên #96 KHÔNG ĐẠT, P2 KHÔNG ĐẠT) —
  nếu B1/B2 đòi đợt sạch toàn diện thì GIỮ 0; nếu chỉ đòi harness sạch thì
  0 → 1. T8 không tự quyết — trình cả hai đọc.
- **V5 LIVE: GIỮ 15/15 (đề xuất).** Pre-check wallclock V5 ĐẠT; không có kẹt
  live nào cần V5 bắt trong các pha hoàn tất (giữ theo tiền lệ 227/228).
- **Kẹt cộng dồn: GIỮ 36** (không có kẹt mới đợt này).
- **FULL PASS đợt 229: KHÔNG** (chân yên T4 KHÔNG ĐẠT — yên #96 0/1 hợp lệ;
  P2 KHÔNG ĐẠT; dù chân harness ĐẠT 6/6).
- Nợ mới: **F-229-T8-1 (waiter deadline epoch + đường .done 229) ĐÃ SỬA,
  test 13/13 + 16/16** (xem §2); **F-229-T8-2 (test-bootcheck ghi trong cửa
  DECODE) — ỨNG VIÊN VI PHẠM TỰ BÁO, chờ parent/T10 phán** (xem §3);
  **F-229-T8-3 (reboot #176→#177 giữa đợt) — ĐÃ XỬ LÝ** (đổi boot, xin
  POSTBOOT mới, chạy lại từ đầu; xem §1, §4); **F-229-T8-4 (đề xuất, chưa
  làm): waiter lấy prefix boot mặc định từ boot hiện tại thay vì hard-code**
  (xem §12).
- **F-226-T8-9: VẪN MỞ, nặng thêm** — REDO sau reboot PHÁT HIỆN HỎNG
  (T56-229 §7: unit mất); POSTBOOT #177 có (00:01:46Z) nhưng nhờ watcher
  respawn tay + T5, không phải cơ chế REDO tự động (xem §4, §12).

## §1. Timeline đợt 229 (giờ Z 03–04/12/2026)

| Thời điểm | Sự kiện |
|---|---|
| 23:35:51Z 03/12 | Đợt mở (run 261) trên boot #176 đề xuất (btime 1796333938, boot_id `ff7da2af-…`) |
| 23:41–23:44Z | T8 kiểm boot #176 + kiểm nguồn lần 1 — KHỚP hết (aggregate-228 `7d049c85`, GAP `6eb7fcdf`); T01-229 survey #176 12/12 khớp |
| 23:43:01Z | POSTBOOT #176 CÓ (T56-229, poll=0, replay-day-du) |
| 23:43–23:47Z | Dựng workspace 229 từ script 228; gate-check PASS 23:44:41Z + 23:47:12Z; pre-checks replay ĐẠT |
| 23:48:29Z | **DECODE-MEASURING xuất hiện (T2-229)** — T8 đang chạy test-bootcheck-waiter lần 2 (xem F-229-T8-2, §3) |
| 23:50:43Z | **REBOOT #176 → #177** (btime 1796341843, boot_id `e67a2f23-…`; #176 sống 7.905 s) — giết lần chạy test thứ 2 của T8 (SIGTERM); T4 poller chết sau 3 poll; T2 exec-service chết giữa lúc chờ cửa DECODE |
| 23:51:07Z | Watcher-229 poll cuối trên #176 (`boot=ff7da2af`) — sau đó watcher chết/respawn |
| 23:53:00Z | T8 khởi động waiter phiên 1 (prefix ff7da2af — SAI sau reboot, đã kill 23:54Z) |
| 23:53:19Z | Parent append đính chính §157 vào GAP (1.565.034 → 1.567.657 B) |
| 23:53:58Z | **Parent viết §14.2-228** (aggregate 46.426 → 70.124 B / `3bac7015`, 19 bullet (a)–(s)) — ĐỢT SẠCH THỨ 20, tổng điền sẵn GIỮ 32, parent-228 = 270 |
| 00:01:46Z 04/12 | **POSTBOOT #177 CÓ** (poll=0, replay-day-du; cờ cũ ff7da2af lưu `POSTBOOT_PASS-ff7da2af`) |
| 00:00:09–00:01:28Z | DECODE vắng; T8 viết note xin POSTBOOT boot mới cho T56-229; cập nhật workspace sang boot #177; chạy lại 3 test: 13/13 + 16/16 + 29/29 |
| 00:05–00:07Z | Fixture rebuild 4/4 md5 khớp đợt 125; selfcheck #177 (scanner VẮNG, gst-inspect CÓ); pre-checks replay ĐẠT (output đã lưu) |
| 00:08:12Z | Waiter phiên 2 bắt đầu poll (t4 + postboot229 e67a2f23), deadline 01:30Z |
| 00:16–00:28Z | T4 chạy 3 attempt trên #177 (att1 00:16–00:19, att2 00:20–00:24, att3 00:24–00:28) — cả 3 median > 60 ms |
| 00:29:08Z | T4 poller thoát ("DA HET 3 ATTEMPT/DT, khong co luot hop le") |
| 00:52–00:59Z | T4 viết LIMITS (26.968 → 57.031 B); .done ở `docs/` 00:59Z |
| 01:00:14Z | **GATE-MET phiên 2** (t4=1 postboot229=1); T8 xác minh tay gate (boot #177 + T4 .done docs + POSTBOOT #177 + nguồn lần 2) — đủ |
| 01:00:35Z | Gate-check pre-harness PASS 2/2 |
| 01:00:53–01:17:43Z | **HARNESS 6/6 trên #177: ALL DONE, exit 0 cả 6 pha** (xem §7) |
| 01:19:17Z | Gate-check pre-O8 PASS 2/2 |
| 01:19:21–01:22:22Z | **O8: WebKit 21/21 ×2 + Chromium 21/21; O8-RC=0** (xem §7) |
| 01:22:39Z | Kiểm nguồn lần cuối — KHỚP bản parent (aggregate-228 `3bac7015`, GAP `21e7198c`); đóng cờ |

## §2. F-229-T8-1 (mới) — waiter deadline vỡ qua nửa đêm + đường .done cũ 228 (ĐÃ SỬA)

- **Triệu chứng 1:** waiter 228 dùng so sánh chuỗi `HH:MM` cho deadline
  (mặc định 22:30). Đợt 229 mở 23:35:51Z, deadline cờ 01:30Z hôm sau —
  so sánh chuỗi `23:43 > 01:30` đúng ngay → waiter hết hạn tức thì.
  Phát hiện khi dựng workspace, TRƯỚC khi chạy waiter thật (không gây
  GATE-NOT-MET oan).
- **Triệu chứng 2:** waiter sau sed còn đường `.done` tên 228
  (`PHASE9_ROUND228_T4_LIMITS.md.done`) ở cả kiểm tra t4 lẫn comment —
  trên đợt 229 đường đó không bao giờ tồn tại → t4=0 mãi.
- **Sửa (waiter):** deadline tính dạng epoch — lần HH:MM kế tiếp
  (`date -d`, +86400 nếu đã qua); nhận thêm dạng `+Ns` (test: hết hạn sau
  N giây) và epoch số; mặc định mới `01:30`; `BOOT_PREFIX` mặc định
  `e67a2f23` (sau reboot — xem §4). Đường .done sửa thành 229 ở cả 3 nơi.
- **Sửa (test):** `test-waiter-glob` W3/W6 dùng deadline `+5` thay cho
  `00:00` cũ (với deadline epoch, `00:00` lăn sang ngày sau nên waiter
  không hết hạn ngay); `test-bootcheck-waiter` G4 dùng `+5` thay `00:00`
  (G4 trước đây KHÔNG có timeout — với logic cũ `00:00` hết hạn ngay nên
  không lộ; với logic mới nó chờ tới nửa đêm → treo; lần chạy test đầu
  tiên của đợt này đã treo ở G4 cho tới khi T8 kill — xem §3).
  Đường docs trong test sửa 228 → 229 (W3/G3).
- **Kiểm chứng:** test-bootcheck-waiter **13/13 PASS** (00:02Z, trên #177);
  test-waiter-glob **16/16 PASS** (boot test=e67a2f23).

## §3. F-229-T8-2 (mới) — test-bootcheck-waiter ghi trong cửa DECODE (ỨNG VIÊN VI PHẠM, TỰ BÁO)

- **Diễn biến (giờ Z 03/12):** gate-check pre-test PASS 23:44:41Z;
  gate-check pre-replay PASS 23:47:12Z (W1+DECODE đều vắng).
  Lần chạy test thứ 2 (bootcheck + waiter-glob + fail-loud) phát lệnh
  ~23:48:2xZ. **DECODE-MEASURING xuất hiện 23:48:29Z** (của T2-229 —
  T2 LIMITS: cửa DECODE 23:48:29–23:58:57Z, qua cả reboot).
  Test suite KHÔNG kiểm lại marker giữa lần chạy; các lần ghi vào
  `$T8/smoke/*` (log test, file fake G/W) tiếp tục tới ~23:49:5xZ
  (mtime log test-bootcheck 23:49:34Z — ~65 s sau khi marker mở).
  H1 (gate-check trong test) FAIL đúng luật khi phát hiện DECODE —
  test tự phát hiện marker ở cuối lần chạy (12/13, chỉ H1 FAIL).
  Lần chạy bị reboot 23:50:43Z giết giữa test-waiter-glob (SIGTERM —
  đã xác minh nguyên nhân, xem §4).
- **Phạm vi ảnh hưởng:** chỉ ghi vào thư mục smoke của chính T8
  (`round229-t8/smoke/*`) + thư mục fake `/tmp/waiter-test-*` — KHÔNG
  chạm probe/vite/media/summary của bất kỳ luồng nào; KHÔNG ghi đè
  summary live (lúc đó chưa có summary nào — xem §4, T2 fail-loud
  nhánh "không có live summary trước đó").
- **Vì sao tự báo là ứng viên VI PHẠM:** lệnh chạy test phát TRƯỚC khi
  marker mở ~1–40 s (gate PASS 23:47:12Z), nhưng phần lớn lần ghi hạ
  cánh SAU khi marker mở; luật §7.1 đòi kiểm ngay trước khi phát trong
  cùng một lệnh — test suite không có kiểm giữa lần chạy. Khác F-228-T9-1
  (KHÔNG vi phạm — abort trước khi chạm marker, 0 lần ghi) và khác
  F-228-P1-2 (VI PHẠM ×2 — chạy pha đo trong cửa, có hậu quả đo).
  Trường hợp này ở giữa: phát lệnh lúc gate sạch, ghi tiếp trong cửa
  mà không biết. **T8 trình parent/T10 phán; không tự miễn.**
- **Khắc phục đợt này:** chạy lại cả 3 test SAU khi DECODE vắng
  (gate-check PASS 00:01:28Z): bootcheck-waiter **13/13**,
  waiter-glob **16/16**, fail-loud **29/29** (xem §4). Từ 230, test suite
  nên kiểm marker trước mỗi khối ghi (đề xuất, chưa làm).

## §4. F-229-T8-3 — reboot #176→#177 giữa đợt (ĐÃ XỬ LÝ) + test/fixture/pre-check

- **Reboot 23:50:43Z:** btime mới 1796341843, boot_id
  `e67a2f23-0c76-463e-97ea-a5036c42995b` (đề xuất số hiệu #177 — parent
  quyết lúc đóng 229; T01-230 survey theo (s)(11)-228). Bằng chứng trên
  cell T8: `who -b` Dec 3 23:51, systemd start 23:51:06, journal CHỈ
  1 boot (idx 0 = e67a2f23), wtmp begins 23:51:07, không process nào
  sống sót qua reboot. #176 sống 7.905 s (21:38:58Z → 23:50:43Z).
  T7-229/T5-229/T56-229 kiểm độc lập cùng kết luận (btime + boot_id +
  /proc/1 start 23:51:07 = btime +24 s).
- **Hậu quả với T8:** lần chạy test thứ 2 bị SIGTERM (đã xác minh —
  không phải lỗi test); waiter phiên 1 (prefix ff7da2af) thành stale
  (POSTBOOT cũ vẫn khớp grep prefix nhưng chứng nhận boot đã chết) —
  T8 kill waiter 23:54Z, KHÔNG để nó báo pb=1 giả. Workspace cập nhật
  sang boot mới: driver/o8/waiter/test (EXPECT_BOOT e67a2f23,
  EXPECT_BTIME 1796341843, BOOT_PREFIX e67a2f23).
- **POSTBOOT #177:** T56-229 respawn watcher + ghi cờ mới 00:01:46Z
  (poll=0, replay-day-du, 315 B; cờ cũ lưu `POSTBOOT_PASS-ff7da2af`,
  md5 `e24660b3`). T8 gửi note xin POSTBOOT boot mới
  (`round229-t8-note-to-t56.md`, 2.508 B, 00:01Z, gate-check PASS
  00:00:24Z) — T56/T5 có thể đã làm độc lập trước/song song (log
  t5-postboot-poll0-e67a2f23 00:01:46Z). T8 KHÔNG tự chứng nhận boot
  thay T56 — đúng luật gate (như đợt 228).
- **Test sau reboot (gate PASS 00:01:28Z, trên #177):**
  test-bootcheck-waiter **13/13 PASS**; test-waiter-glob **16/16 PASS**;
  test-fail-loud **29/29 PASS, 0 FAIL** — check thứ 30 có điều kiện
  (khôi phục live summary đúng md5) KHÔNG chạy vì workspace mới sau
  reboot chưa có live summary nào (T2 nhánh "không có live summary
  trước đó — đã dọn file FAIL-LOUD" PASS; file summary không tồn tại
  sau test — đã xác minh). 29 = 30 − 1 check có điều kiện, KHÔNG phải
  thiếu kiểm.
- **Fixture rebuild (gate PASS 00:05:25Z):** md5 khớp đợt 125 cả 4 file:
  hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`
  (m4/n2 copy byte-identical h-30s); blend media md5 `f1e277f0` /
  `f4c35a6a` (không đổi, hidden_files).
- **Selfcheck-postboot #177 (00:06:40Z):** lib 6/6 CÓ, GST plugin dir
  269 .so, libgst\* 79, **gst-inspect-1.0 CÓ (1.624 plugin)**,
  dpkg 1.519 dòng, apt cache 175, lists 37; **gst-plugin-scanner: VẮNG**
  (như #175/#176 — xem §8, F-192-T8-3); RAM avail 2.185 MB lúc
  selfcheck; dmesg EPERM + journalctl-k "-- No entries --".
- **Pre-checks replay (gate PASS 00:07:33Z, output đã lưu smoke/):**
  replay-1c C5.1 **ĐẠT**; replay-f-fix V2+V4 **15/15 kẹt, FP 0 — ĐẠT**;
  replay-wallclock **V5 ĐẠT**; planb-b2-offline **8/8 như thiết kế**.

## §5. Harness — 6/6 HOÀN THÀNH trên #177 (01:00:53–01:17:43Z)

Driver `run-webkit-229t8.sh`: CHECK-FRESH-OK + BOOT-CHECK-OK #177 lúc
01:00:53Z; gate-check PASS trước chạy (01:00:35Z). Lock vite
`t8-round229` sạch suốt lượt; O8 lock nhả 01:22:22Z (chỉ còn file
cooldown — không phải lock giữ).

| Pha | Exit | Kết quả |
|---|---|---|
| WebKit 84l10 (01:00:53–01:02:25Z) | 0 | KHÔNG FAIL — W1-lần1/2/3 PASS (sync 0,9/1,5/1,3 s, delta +1/+1/+1); W2 PASS (playhead 4,267→29,067, tới cuối=30, restart Δ=0, errors=0); **E4 PASS** (tới cuối=true, ended=true, ct cuối=4, errors=0) |
| WebKit 85m4 (01:02:40–01:05:12Z) | 0 | KHÔNG FAIL — P1 PASS 01:03:28Z, P2 PASS 01:03:46Z, P3 PASS 01:04:09Z, P4×3 PASS (sync 1,8/1,4/1,9 s), P5 PASS 01:05:06Z |
| WebKit 86n2-hb128 (01:05:28–01:09:42Z) | 0 | KHÔNG FAIL — P1 PASS 01:06:07Z, P2 PASS 01:06:25Z, P3 PASS 01:06:51Z, P4×3 PASS, P5 PASS 01:07:54Z, P6-wait đủ 90 s (playhead=30, ct=29,867, paused=true), P6-after-landing n=49/50 |
| Chromium 84l10 (01:09:57–01:11:08Z) | 0 | KHÔNG FAIL — W2 PASS (tới cuối=30, Δ=0), E4 PASS (tới cuối=true, ended=true, ct cuối=4, errors=0) |
| Chromium 85m4 (01:11:24–01:13:35Z) | 0 | KHÔNG FAIL — P1 PASS 01:11:59Z, P3 PASS 01:12:36Z, P4×3/P5 PASS |
| Chromium 86n2-hb128 (01:13:51–01:17:43Z) | 0 | KHÔNG FAIL — P1 PASS 01:14:25Z, P3 PASS 01:15:04Z, P6-wait đủ 90 s (playhead=30, ct=30, paused=true), P6-after-landing n=49/50 |

`ALL DONE 01:17:43Z, ec webkit: 84l10=0 85m4=0 86n2=0; chromium:
84l10=0 85m4=0 86n2=0`, HARNESS-RC=0, live_diags=0 mọi pha.

## §6. O8 — ĐẠT 21/21 ×3 (01:19:21–01:22:22Z)

- O8-GATE-PASS 01:19:23Z (postboot e67a2f23, gst_so=269, inspect=1624,
  dpkg=1519 — khớp selfcheck §4).
- WebKit attempt1 exit=0 01:20:25Z — **21/21 pass, 0 fail, 0 note**
  (S1 PASS: tắt auto-proxy trước khi import, checked=true → false).
  Attempt2 (xác nhận) exit=0 01:21:26Z — **21/21 pass**.
- Chromium exit=0 01:22:22Z — **21/21 pass**. O8 DONE 01:22:22Z,
  O8-RC=0. Lock O8 nhả 01:22:22Z.
- GST warning trong log O8: **0×** (xem §8).

## §7. Theo dõi kẹt #36 — KHÔNG tái diễn lần 2 (trên boot sống)

- **84l10-W2 #177 PASS (xem §5):** sau `setPlayhead(0)`, HB128 chảy đều
  (n=15→88, playhead 4,267→29,067, ct tiến đồng bộ, playing=true suốt
  30 s) — KHÔNG có mẫu đóng băng nào; tới cuối=30, restart Δ=0.
  Khác hẳn #36 (173/173 dòng HB128 đều n=11, playhead=0,233).
- **Chữ ký GST "External plugin loader failed": 0× trong CẢ 6 pha đợt 229**
  (WebKit 3 + Chromium 3) — và không pha nào kẹt. Tổng số pha WebKit
  không kẹt KHÔNG có warning: **11 (tới 228) + 3 (229) = 14 pha**.
  Log O8: 0×. Ngoại lệ duy nhất trong nhóm kẹt vẫn là #33 (0×).
- **WATCHDOG-137: 0× trong cả 6 pha. Probe TIMEOUT: 0× trong cả 6 pha.**
  Không có dấu hiệu kênh evaluate kẹt (trái với #36: WATCHDOG-137 ×3 +
  probe TIMEOUT 30 s lúc 09:56:44Z đợt 227).
- **H1 RAM tiếp tục bác bỏ:** RAM avail min trong lúc harness = **1.012 MB**
  (36 mẫu ram log, 01:00–01:17Z; avail cuối 754–871 MB) — không pha nào
  đóng băng ở mức avail này (cao hơn 726 MB lúc #36 bắt đầu đóng băng).
- **Định nghĩa chuỗi (theo §8.4-228):** không có V2 freeze ở
  84l10-W2-`setPlayhead(0)` trong một pha hoàn chỉnh. Đợt 229: **lần 2**
  (pha hoàn chỉnh trên boot sống #177 — lần 1 đợt 228 có caveat boot
  đã chết). **Chuỗi không-tái-diễn #36: 1 → 2 (đề xuất).**
- Pre-phase check scanner (F-192-T8-3) VẪN CHƯA LÀM (đề xuất §8.4-228):
  scanner VẮNG trên #177 như mọi boot trước; driver KHÔNG set
  `GST_PLUGIN_SCANNER`. Nợ sang 230 (xem §12).

## §8. Chuỗi + B1/B2/V5/E4 — ĐỀ XUẤT (chờ T10/parent phán)

Nguồn vào (parent §14.2-228 (k) — KHÔNG dùng §14.1 tạm của T10):
harness 6/6 = 0; 84l10 = 1; 86n2-P1 = 45; B1 = 0; B2 = 0; E4 = 16/16;
O8 = 3/3; V5 LIVE = 15/15; kẹt cộng dồn = 36; #36 không tái diễn = 1;
#35 không tái hiện = 11 lần.

| Chuỗi | Vào đợt 229 | Sau đợt 229 | Ghi chú |
|---|---|---|---|
| Harness 6/6 | 0 | **1 (đề xuất)** | 6/6 hoàn thành lần đầu kể từ khi về 0; exit 0 cả 6 pha trên #177 |
| 84l10 | 1 | **2 (đề xuất)** | Pha hoàn chỉnh exit=0 trên #177 |
| 86n2-P1 | 45 | **46 (đề xuất)** | P1 PASS 01:06:07Z trong pha hoàn chỉnh — KHÔNG caveat |
| B1 (harness live) | 0 | **1 (đề xuất, chờ phán)** | 0 trigger trong 6/6 hoàn thành; caveat đợt không sạch toàn diện — xem §0 |
| B2 (harness live) | 0 | **1 (đề xuất, chờ phán)** | Như B1 |
| E4 (WebKit 84l10) | 16/16 | **17/17 (đề xuất)** | E4 PASS, CÓ dòng E4 PASS của driver |
| O8 | 3/3 | **4/4 (đề xuất)** | 21/21 ×3 (WebKit ×2 + Chromium ×1) |
| V5 LIVE | 15/15 | **15/15 (GIỮ, đề xuất)** | Pre-check V5 ĐẠT; không kẹt live nào cần V5 bắt (tiền lệ 227/228) |
| Kẹt mới cumulative | 36 | **36 (GIỮ)** | Không kẹt mới đợt này |
| Kẹt #36 không tái diễn | 1 lần | **2 lần (đề xuất)** | W2 84l10 PASS trên boot sống #177 |
| Kẹt #35 không tái hiện | 11 lần | **12 lần (đề xuất)** | 85m4 P3 PASS 01:04:09Z trên #177 |
| RAM min (chính thức, T9) | 400.004 kB (đợt 228) | **Không có số mới** | T9-229 CHƯA ĐÓNG lúc T8 đóng cờ; avail min harness của T8 = 1.012 MB (không phải số chính thức) |

## §9. Cross-read: các luồng khác đợt 229 (chỉ từ LIMITS đã đóng — không dùng làm nguồn quyết cho số của T8)

| Luồng | LIMITS (size / md5) | Verdict chính |
|---|---|---|
| T01 | (xem LIMITS) | GAP §157 append (23:45:5xZ); survey boot #176 12/12 khớp; "KHÔNG có boot #177" (đúng lúc survey 23:43–23:44Z, SAI sau reboot 23:50:43Z — T01-230 survey lại). |
| T2 | (xem LIMITS) | (m) FINAL #174 + ENOSPC #174/#175 + (m) #56 att71; **F-229-T2-1 TỰ BÁO VI PHẠM DECODE** (+ F-229-T2-2 W1 theo P4 §13); DECODE cửa 23:48:29–23:58:57Z (nguồn marker của F-229-T8-2, xem §3). |
| T4 | 57.031 B / (xem LIMITS) | **KHÔNG ĐẠT — yên #96 0/1 hợp lệ.** 3 attempt median 67,5/68,0/67,5 ms > 60 (fail-closed); chuỗi 2 đợt hợp lệ ĐỨT, chuỗi 0 lượt hợp lệ 0 → 1; P3' GIỮ 62; lag5 1 event att2 (chuỗi 0 event 1 → 0 ĐỨT). .done ở `docs/` 00:59Z (đường thứ 3 — waiter chấp nhận). |
| T5 | (xem LIMITS) | Replay #175 REPLAY ĐẦY ĐỦ (sơ bộ, 172/172); #174 KHÔNG ĐỦ DỮ KIỆN (history.log reset theo reboot — đính chính chân của T56-228/parent (l)-228); #176 REPLAY ĐẦY ĐỦ (sơ bộ); verify v2 64/64 PASS. |
| T56 | (xem LIMITS) | **CHẤP NHẬN.** Watcher-229 chạy (v2 sau reboot); POSTBOOT #176 (23:43:01Z) + #177 (00:01:46Z); prune 100 XONG 2 file; **REDO sau reboot PHÁT HIỆN HỎNG (unit mất)**; xác minh parent §14.2-228 thật + 2 đính chính (boot #177 đã tồn tại lúc swap; POSTBOOT #176 ĐÃ CÓ lúc swap). |
| T7 | (xem LIMITS) | CA #60 đề xuất KHÔNG TÍNH (run 260 SUCCEEDED, cf-cuối 8 s); họ CA GIỮ 50 = 27S/15T/8F (CA #58 TÍNH, #59 KHÔNG TÍNH — parent đã phán); SUCCEEDED chain 3 → 4; run 261 requeue sau reboot #177. |
| P1 | (xem LIMITS) | **E18 ĐẠT** (sidechain SAU pan; ma trận ducking 4/4 xong: E15/E16/E17/E18); two-pass audio thí nghiệm (xem LIMITS P1). |
| P2 | (xem LIMITS) | **KHÔNG ĐẠT** — tone 1/56 vượt +0,000015 dB (chuỗi 0/56 = 2 ĐỨT → 0); vid ramp tái diễn pass a −0,203458 dB → F-220-P2-2 đề xuất MỞ LẠI; F-229-P2-1 (W1) + F-229-P2-2 (DECODE) tự báo. |
| P3 | (xem LIMITS) | J live 38/38 (kỷ lục); J15 0/579; D-sàn12 2/579 (không miss mới); H3 thử nghiệm đợt 2: 0/579. |
| P4 | (xem LIMITS) | Harness 55/56 ×3 (chỉ N2a, lần 33, bit-identical); N11b n 28 → 29, median 2,590 → 2,592 s (ĐỔI), ĐẠT 26/29; sampler v2 BẬT LẠI; H3 0/579; H3 spec stage lại đúng vị trí. |
| T9 | CHƯA ĐÓNG lúc T8 đóng cờ | Chưa đọc được — xem LIMITS T9-229 khi có (pin-cuối #176/#177, live-check #48, B2 #40, Birefnet lần 78). |

**FULL PASS đợt 229: KHÔNG** (chân harness ĐẠT 6/6 ✓; chân yên KHÔNG ĐẠT ✗
— yên #96 0/1; P2 KHÔNG ĐẠT; P4 55/56 ✗).

## §10. Tuân thủ luật W1 / DECODE + xử lý reboot (tự báo đầy đủ)

- T8 có **01 ứng viên vi phạm tự báo: F-229-T8-2** (test-bootcheck ghi
  trong cửa DECODE 23:48:29–23:49:5xZ — xem §3). Ngoài ra T8 KHÔNG vi
  phạm W1/DECODE trong đợt này (theo hiểu của T8; chờ parent/T10 phán).
- Mọi lần ghi file/chạy nặng khác của T8 đều khi marker vắng, kiểm gate
  2 lần trước MỌI lần chạy driver (gate-check log: pre-test 23:44:41Z,
  pre-replay 23:47:12Z, post-decode-clear 00:00:24Z, pre-retest 00:01:28Z,
  pre-fixture2 00:05:25Z, pre-replay2 00:07:33Z, pre-harness 01:00:35Z,
  pre-O8 01:19:17Z, pre-limits 01:22:52Z — toàn PASS 2/2 khi marker vắng;
  pre-fixture 23:50:46Z FAIL đúng luật — DECODE hiện nên KHÔNG ghi/chạy).
- Trong cửa DECODE 23:48:29–23:58:57Z, ngoài lần chạy test ở §3, T8 CHỈ
  ĐỌC (kiểm POSTBOOT/T4, đọc LIMITS các luồng); waiter phiên 1 giữ buffer
  đúng luật (không ghi log file khi marker hiện — log flush chỉ khi
  marker vắng; START line ra stdout qua exec session, không phải file).
- Trong cửa W1 của T4 (W1a 00:16:07–00:19:52Z, W1b 00:20:37–00:24:23Z,
  W1c 00:24:50–00:28:30Z), T8 KHÔNG ghi file nào, không chạy driver nào
  (chỉ poll waiter — buffer khi marker hiện; log flush sau khi cửa gỡ).
- Sau reboot: cập nhật driver/waiter/test sang boot #177 TRƯỚC khi chạy
  lại bất kỳ driver nào (BOOT-CHECK trong driver chặn chạy mù — đã test
  lại 13/13 + 16/16 + 29/29 trên #177). KHÔNG chạy harness khi chưa có
  POSTBOOT #177 + T4 .done — đúng luật gate (waiter phiên 2, GATE-MET
  01:00:14Z). T8 KHÔNG tự chứng nhận boot thay T56.
- Không ghi nào của T8 chạm vào probe/vite/media của luồng khác trong cửa
  đo của họ. Lock vite `t8-round229` + lock O8 đều đã nhả (chỉ còn file
  cooldown — không phải lock giữ).
- Ghi chú: lần chạy test đầu tiên treo ở G4 (F-229-T8-1, xem §2) và lần
  chạy test thứ 2 bị reboot giết (F-229-T8-3, xem §4) — cả hai đã chạy
  lại sạch sau khi sửa/đổi boot; không giấu lần chạy lỗi.

## §11. Nợ sang đợt 230 (cho T8-230 / T56-230 / parent)

- **F-226-T8-9: VẪN MỞ (nặng thêm):** REDO sau reboot PHÁT HIỆN HỎNG
  (T56-229 §7: unit mất) — POSTBOOT #177 lần này có nhờ watcher respawn
  + T5 làm tay, không phải cơ chế REDO tự động. Nợ quy trình cho parent:
  REDO phải thuộc watcher còn sống qua reboot hoặc một luồng trực
  (coordinator/T56-230 spawn lại), không thể trông chờ T56 của đợt đã
  đóng; kiểm lại unit REDO sau khi T56 sửa.
- **F-229-T8-2: CHỜ PARENT/T10 PHÁN** (ứng viên vi phạm DECODE tự báo —
  xem §3). Nếu phán VI PHẠM: chuỗi DECODE riêng 9 → 10 (cùng F-229-T2-1
  nếu cũng phán vi phạm — P4 §13 đã tính kịch bản này).
- **F-229-T8-4 (mới, đề xuất — chưa làm):** waiter lấy `BOOT_PREFIX`
  mặc định từ boot hiện tại (`/proc/sys/kernel/random/boot_id`, như
  test đã làm với `T8_TEST_BOOT_PREFIX`) thay vì hard-code theo đợt —
  tránh waiter stale-prefix sau reboot (bài học §4: waiter phiên 1
  suýt báo pb=1 giả từ POSTBOOT boot đã chết). Ghi đè qua env vẫn giữ.
- **F-192-T8-3: VẪN MỞ** — pre-phase check scanner + `GST_PLUGIN_SCANNER`
  (đề xuất §8.4-228; scanner VẮNG trên #177). Theo dõi warning mỗi pha
  WebKit tiếp tục ở 230 (hiện 0×/14 pha không kẹt).
- **F-227-T8-1: ĐÃ TRẢ PHẦN ĐIỀU TRA + THEO DÕI** — #36 không tái diễn
  lần 2 (xem §7). W2 seek-watchdog (đề xuất §8.4-228) chưa làm.
- **F-229-T8-1: ĐÃ TRẢ** (xem §2). **F-229-T8-3: ĐÃ TRẢ** (xem §4).
- **Boot #177 (btime 1796341843, boot_id `e67a2f23-…`) CHƯA XÁC NHẬN
  chính thức** — số hiệu do parent quyết lúc đóng 229 (T01-230 survey).
  POSTBOOT #177 PASS 00:01:46Z (poll=0). Harness đợt 230 chạy lại từ
  đầu trên boot sống lúc đó (không kế thừa pha #177 — các pha #177 chỉ
  là bằng chứng cho chuỗi, xem §8).
- **Chuỗi sang đợt 230 (đề xuất, chờ T10/parent phán):** harness 6/6 1;
  84l10 2; 86n2-P1 46; B1 1 (hoặc 0 — chờ phán, xem §0/§8); B2 1 (hoặc 0);
  E4 17/17; O8 4/4; V5 LIVE 15/15; kẹt cộng dồn 36; #36 không tái diễn 2;
  #35 không tái hiện 12 lần.

## §12. Nguồn + nhật ký kiểm md5 (kiểm trước MỌI lần ghi — luật đứng sau sóng lật)

| Nguồn | Lúc mở (brief) | Kiểm 23:42Z | Kiểm 00:08Z | Kiểm cuối 01:22Z |
|---|---|---|---|---|
| aggregate-228 | 46.426 B / `7d049c85` (§14.2 TRỐNG) | KHỚP | **ĐỔI → 70.124 B / `3bac7015`** | **KHỚP bản parent** |
| GAP (sau §156) | 1.555.669 B / `6eb7fcdf` / 2.926 dòng | KHỚP | **ĐỔI → 1.567.657 B / `21e7198c` / 2.934 dòng** | **KHỚP** |
| MEMORY.md | 16.083 B / `d51ce347` | (không kiểm) | (không kiểm — xem dưới) | (không kiểm) |

- Thay đổi giữa đợt là **HỢP PHÁP, đã xác minh độc lập bởi T56/T7/T5/T2/
  P1/P3/P4-229** (không phải sóng lật): parent viết §14.2-228 lúc
  23:53:58Z (19 bullet (a)–(s); bản nháp `my142-228.md` 23:49Z, script đếm
  `nn228-count.py` + `nn228-xcheck.sh`, swap `write142-228.py`, kiểm ổn
  định ×2 23:58:31Z + 23:59:24Z — xem PARENT-NOTE.md trong
  `round228-parent-verify/`); GAP §157 append của T01-229 (23:45:5xZ,
  +11.988 B / +8 dòng, prefix byte-identical — T8 kiểm: 1.555.669 byte
  đầu md5 = `6eb7fcdf`) + ghi chú đính chính của parent append cuối §157
  (23:53:19Z). Aggregate-228/GAP ổn định từ 23:53:58Z tới lúc T8 đóng cờ
  (kiểm 00:08Z + 01:22Z khớp từng số).
- **Đính chính §14.2-228 (theo T56-229 §0.1 — T8 ghi nhận, không phán):**
  (1) Boot #177 ĐÃ TỒN TẠI lúc parent swap §14.2 (reboot 23:50:43Z) —
  (m)/(r) "boot hiện tại #176 / KHÔNG có boot #177" đúng lúc nháp
  (23:49Z), SAI lúc swap; (2) POSTBOOT #176 ĐÃ TỒN TẠI lúc swap
  (FLAG-WRITTEN 23:43:01Z) — (m) "POSTBOOT #176 CHƯA CÓ" là SAI.
  T10-229/parent đính chính lúc đóng 229.
- Boot #176 (parent ĐÃ XÁC NHẬN, (m)-228): btime 1796333938 = 21:38:58Z,
  boot_id `ff7da2af-0b2e-4404-8a95-29fecaa5324a` — sống 7.905 s.
  Boot #177 (đề xuất): btime 1796341843 = 23:50:43Z, boot_id
  `e67a2f23-0c76-463e-97ea-a5036c42995b` — CHƯA XÁC NHẬN chính thức.
  POSTBOOT #177 PASS 00:01:46Z (poll=0, 315 B).
- (q) kỳ vọng GIỮ NGUYÊN như brief: T10-229 trước 268 → sau 269;
  điều phối-229 = 270; parent-229 trước 270 → sau 271; parent-229 = 271st
  match (theo §14.2-228 (p): parent-228 = 270 — T8 không viết §14.2-229,
  số này để parent/T10 xác nhận).
- T8 KHÔNG sửa aggregate-228, KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-229.
  KHÔNG push GitHub, KHÔNG release/tag.

## §13. Giao phẩm + xác minh

- LIMITS này: `docs/PHASE9_ROUND229_T8_LIMITS.md` (+ `.done` 0 B cạnh LIMITS,
  bản sao trong `hidden_files/round229-t8/` + `goals/.../hidden_files/round229-t8/`).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round229-t8.txt`
  (NUL-delimited, **112 entry**, chỉ file text, KHÔNG binary — 50 file
  binary loại khỏi batch: png/mp4/pyc + toàn bộ `chrome-userdata/`;
  xem §14).
- Script + test (trong `hidden_files/round229-t8/`): `check-fresh-229t8.py`,
  `run-webkit-229t8.sh`, `run-chromium-229t8.sh` (cả hai FAIL LOUD + BOOT-CHECK
  #177), `o8-driver-229t8.sh` (BOOT-CHECK #177, ĐÃ CHẠY, O8-RC=0),
  `wait-gate-229t8.sh` (3 đường .done + boot từ env `T8_EXPECT_BOOT_PREFIX`,
  deadline epoch — F-229-T8-1), `gate-check-229t8.sh`,
  `replay-1c-229t8.py`, `replay-f-fix-229t8.py`, `replay-wallclock-229t8.py`,
  `planb-b2-offline-229t8.py`, `selfcheck-postboot-229t8.sh`,
  `diag-stall-229t8.sh`, `rebuild-fixtures-229t8.sh`, `o8-s1-probe-229t8.mjs`,
  `launch-test-webkit-229t8.mjs`, `extract-229t8.py`,
  `test-fail-loud-229t8.sh` (29/29 PASS),
  `test-bootcheck-waiter-229t8.sh` (13/13 PASS),
  `test-waiter-glob-229t8.sh` (16/16 PASS — gồm fix F-229-T8-1),
  log smoke + report JSON l10/m4/n2 (+ bản chromium) + log O8 + note T56
  (xem paths).
- Note điều phối: `goals/capcut-clone-video-editor/hidden_files/round229-t8-note-to-t56.md`
  (2.508 B — ngoài repo-1, không nằm trong paths).
- Bằng chứng harness 6/6 trên #177: `smoke/run-webkit-summary.txt`
  (ALL DONE 01:17:43Z, exit 0 cả 6 pha),
  `smoke/run-webkit-84l10.log` + `run-webkit-85m4.log` +
  `run-webkit-86n2-hb128.log` + `run-chromium-*.log`,
  `l10-scratch/l10-webkit-loop-w1-report.json`,
  `m4-scratch/m4-webkit-w7-report.json`,
  `n2-hb128-scratch/n2-webkit-w7-report.json` (+ bản chromium),
  `smoke/ram-229t8-webkit.log` (avail min 1.012 MB).

— T8-229, đóng cờ 01:27Z 04/12/2026.
