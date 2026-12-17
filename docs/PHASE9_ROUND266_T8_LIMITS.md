# PHASE9 ROUND 266 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

Đợt 266 = đợt thứ 74 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 11:35:51Z 09/12/2026 (18:35:51 +07 09/12). Hạn nộp sớm
~13:35:51Z, hạn cứng 14:35:51Z 09/12/2026 (21:35:51 +07). KHÔNG PUSH.

**REBOOT #59 GIỮA ĐỢT — MỌI PHÉP ĐO CỦA T8 ĐỀU TRÊN BOOT #240 (xem §1/§3).**
Driver run 1 (11:46:29Z, trên #239) chết ở gate vì reboot, chưa đo gì.
Driver run 2 (12:38:18–12:58:28Z) + O8 (13:04:25–13:11:49Z) + suite
(13:13–13:17Z) đều trên #240. Kit round266-t8 dựng xong 11:39:35Z trên
#239 (copy từ kit 265 + đổi 265→266, boot #239); sau reboot, T8 cập nhật
dấu boot trong kit sang #240 lúc 12:35:28Z (SAU GO 12:30:44Z — không ghi
kit nào trong S1+G1/D1, xem §11).

## §1. Verdict — ĐO MỚI 266 (parent quyết FINAL ở §14.2-266)

- **Harness 5 pha: 5/5 KHÔNG FAIL** (driver run 2, 12:38:18–12:58:28Z,
  boot #240, bundle BxpVwgFl `d02b0425`): `ec webkit: 84l10=0 85m4=0
  86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`. Chi tiết §5.
- **84l10-clean: 2 → 3 (ĐỀ XUẤT)** — owner T8: wk 84l10 E4 PASS trên #240
  (xem §5.1). Neo parent-265 = 2.
- **86n2-clean: 10 → 11 (ĐỀ XUẤT)** — owner T8: **cr 86n2 PASS trên #240**
  (P6 KHÔNG-KẸT, base=end=8, 0 restart, 90 s wait — xem §5.5).
  Neo parent-265 = 10.
- **Stall 85m4: sạch đợt thứ 12 (ĐỀ XUẤT)** — wk 85m4 + cr 85m4 đều KHÔNG
  FAIL (P5 wk 9 mẫu ~1,8 s; cr 0 mẫu). Neo parent-265 = sạch đợt thứ 11.
- **O8: KHÔNG FULL PASS (1/3 run pass) — chuỗi GIỮ 13 (ĐỀ XUẤT, parent
  quyết).** WebKit att1 exit=2 (harnessError setInputFiles timeout ở
  bước S8 — locator file-input không xuất hiện trong 30 s, trang đang
  navigate; 19/19 check S0–S7 đều PASS); WebKit att2 exit=1, 20/21 pass,
  sole FAIL E0 (WebSocket HMR `ws://127.0.0.1:5560/` refused ×3 —
  teardown artifact, Y HỆT đợt 265); Chromium 21/21 PASS. Fail-closed
  nên đề xuất GIỮ 13. Chi tiết §6.
- **REBOOT #59 trong đợt 266 — #239 chết 11:53:52Z** (phát hiện sau khi
  runtime restart làm gián đoạn lệnh chờ của T8 — xem §14 mục 1): boot
  **#240** (btime 1796817232 = 11:53:52Z, boot_id
  `09416c60-d2ad-48d9-bf85-4e96d0104f2d` — kiểm trực tiếp 11:55:16Z +
  11:56:52Z + 12:35:50Z, KHỚP `uptime -s`). #239 sống
  **7.387 s = 2h03m07s** (1796817232 − 1796809845; kiểm bằng `date -d`).
  **Mọi phép đo của T8 (harness, O8, suite) đều trên #240, SAU reboot —
  verdict không bị reboot làm nhiễu.** Kit setup + smoke lượt đầu +
  selfcheck #239 (11:39–11:41Z) trên #239; mọi thứ sau GO trên #240.
  T56-266 xác nhận độc lập: "#239 chet 11:53:52Z theo #59, song 7.387 s"
  (POSTBOOT_PASS-09416c60) — KHỚP T8. Reboot #58 (#238→#239) xảy ra
  TRƯỚC khi mở đợt 1h45m06s (09:50:45Z → 11:35:51Z).

## §2. Nền — neo parent §14.2-265 (aggregate-265 100.870 B / `e4ad042a`)

- Đợt 265 = **ĐỢT SẠCH #46**; pre-fill GIỮ 41; (q) parent-265 = 65.
  r265 = 14/33/33/31; 204–265 = **790/3.260/3.059/3.015**. H1 VẪN MỞ
  (arm H bị bác). Tone chuỗi 19 → 20. (A) ĐẠT lần 2 (chuỗi 1 → 2);
  sampler v2 KHÔNG CHẠY (chuỗi BẬT gãy 1 → 0); đồng hồ KHÔNG ĐẠT. O8
  GIỮ 13 (owner T8 đo 2/3 trên #238, fail-closed; T56 FULL PASS 21/21×3
  trên #239 là bằng chứng bundle ĐẠT, chuỗi theo owner).
  **84l10-clean 1 → 2; 86n2-clean 9 → 10; stall 85m4 sạch đợt thứ 11.**
  CA #97 KHÔNG TÍNH (cf 6 s); F-218 49 → 50, (c2) 11 → 12. (m) #237 = 1
  FINAL (n → 124/148). ENOSPC #237 UNDETERMINED FINAL (chuỗi 139 → 140).
  Replay #235/#236 FULL FINAL, #237 KHÔNG FULL. Pin #236 KHÔNG GHIM.
  Marker 154 → 155 (+#238). STALE 25 → 26. Yên #130 1 lượt hợp lệ
  (P3' 81 → 82). Reboot #58 THẬT (#238 sống 7.251 s). OUTAGE KHÔNG MỚI
  (tổng 23; gap max toàn cục mới 1.800,191 s).
- Src consts (kiểm lại đợt 266, §8): MODE `"frame"` (dòng 283), STRIDE 2
  (dòng 193), CENTER_SMOOTHING false (dòng 605), GAUSSIAN_SMOOTHING
  false (dòng 625) — KHỚP 265. **NHƯNG src md5 ĐỔI so với 265**
  (stabilizePreview.ts `bd3506b5...` vs `ca81818f...` 265;
  preview.tsx `35acf423...` vs `393fb48a...` 265 — xem §8).

## §3. Boot #240 — kiểm trực tiếp ( + #239 lúc mở đợt)

- **Lúc mở đợt (11:38:52Z): #239** (btime 1796809845 = 09:50:45Z,
  boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c` — KHỚP brief).
- **#239 chết 11:53:52Z (reboot #59), sống 7.387 s = 2h03m07s.**
  Phát hiện 11:55:16Z (sau runtime restart gián đoạn lệnh chờ của T8):
  btime 1796817232, boot_id `09416c60-d2ad-48d9-bf85-4e96d0104f2d`,
  `/tmp` ĐÃ WIPE (lần 7), driver run 1 chết, marker DECODE-MEASURING
  vẫn còn (không phải /tmp nên sống sót). Kiểm lại 11:56:52Z (doc-sạch
  postboot #240) + 12:35:50Z (sau GO, trước khi chạy driver run 2) +
  13:00:38Z (harness xong) + 13:18:09Z — vẫn #240, **KHÔNG có reboot
  #60 tính tới lúc viết LIMITS** (kiểm LẠI sau khi viết xong, trước
  khi tạo .done — bài học §14.11 đợt 265).
- #238 sống 7.251 s (09:50:45Z − 07:49:54Z; parent-265 đã phán #58 THẬT).

## §4. Đối chiếu T56-266 — harness CHƯA CÓ (ghi nhận)

- **T56-266 kit dựng xong 11:41Z** (build-kit-266t56.sh) nhưng CHƯA có
  harness 266 tính tới lúc T8 viết LIMITS (13:19Z): thư mục
  round266-t56 chỉ có kit + replay-watch-266.log (11:49Z) +
  t5-postboot-poll0-41c46b4e.log (11:41Z, của #239) +
  POSTBOOT_PASS-09416c60 (12:32:32Z, xem §9). Không có JSON wk/cr 86n2
  của T56 để đối chiếu. **Đối chiếu T56 cho 266: CHỜ T56 nộp**
  (T10 đối chiếu khi T56 nộp).
- T56-266 ĐÃ viết **POSTBOOT_PASS-09416c60** (1.288 B / `3755a245`,
  12:32:32Z): poll0 PASS 12:02:45Z (boot+8m53s; dpkg 1569, GST 269,
  cache 180, lists 37→39), poll2 byte-identical 12:02:54Z, selfcheck
  929 B / `a1462dad` 12:03:01Z (6/6 lib, GST 269, libgst* 79, dpkg
  1569, cache 180, lists 39, MemAvailable 2.076 MB, Balloon
  4.419.868 kB). T8 dùng flag này làm O8-GATE (§6) — hợp lệ: flag là
  của T56, kiểm tra độc lập bằng `stat`/md5/cat.
- T56 ghi trong flag: watcher gen 14 (pid 4954, spawn 11:57:11Z) —
  REPLAY_DONE 12:30:59Z (sau GO ~12:31Z; **125 dòng log poll bị nuốt
  trong cửa DECODE**) + check-only t5-postboot-poll0-09416c60.log
  (byte-identical poll0). Ghi nhận để P3/T10 phán (cùng họ caveat
  daemon-append như 264/265).
- Tiền lệ 265: T56 wk 84l10 FAIL timeout 124 trên #239 là caveat cho
  84l10-clean (khác boot với bằng chứng owner của T8 trên #238).
  Đợt 266 bằng chứng owner của T8 là trên #240 — không cần đối chứng
  T56 để phán 84l10/86n2-clean.

## §5. Harness 5 pha — 5/5 KHÔNG FAIL (driver run 2, boot #240)

### §5.0 Driver — hai lần chạy (ghi nhận đầy đủ)

- **Run 1 (trên #239):** start 11:46:29Z, MARKER-HOLD #1 ngay ở
  driver-start gate (marker DECODE-MEASURING hiện từ 11:45:10Z — S1
  đã mở), **chết vì reboot #59 lúc 11:53:52Z** (chưa khởi động
  Xvfb/RAM, chưa đo pha nào; trap không chạy vì reboot; /tmp WIPE
  xóa luôn gate log run 1). Bằng chứng run 1 còn lại: exec log của T8
  (MARKER-HOLD #1 11:46:29Z, pid 464944) + marker mtime 11:45:10Z.
- **Run 2 (trên #240):** start 12:38:18Z, BOOT-CHECK-OK (#240),
  CHECK-FRESH-OK, driver-start gate PASS 12:38:18Z (kiểm lần 1, 7/7
  VANG — marker đã GO 12:30:44Z), harness 12:38:18–12:58:28Z,
  **ALL DONE 12:58:28Z, DRIVER2-EXIT=0**:
  `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
- Phase-gate run 2: **kiểm=17, hold=0, mid-window=0**. Log kit
  `smoke/phase-gate-266t8.log` (3.869 B): 32 dòng PHASE-GATE = run 2
  (17 kiểm) + suite fail-loud/waiter-glob gọi phase_gate kiểm
  (13:13:45Z+ — không phải driver; xem §10 + §14 mục 7).
- Xvfb :199 pid 32964 (khởi động run 2, kill bởi trap khi driver xong);
  RAM sampler pgid 32961 (42 dòng, 12:38:19–12:57:58Z — xem §10.3).
  Balloon lúc start 4.703.768 kB.
- Summary live `smoke/run-webkit-summary.txt` 25.912 B; snapshot
  attempt1 `smoke/attempt1/run-webkit-summary.txt` (cùng nội dung +
  PHASE-GATE-TONG-KET). Verification `smoke/xcheck-266-verify.txt`
  (md5 `d0a48957`) — trích trực tiếp từng trường từ 5 JSON gốc.
- **Không có live_diags ở bất kỳ pha nào (tất cả 0); không WATCHDOG-137;
  không B1 trigger.** Fixtures /tmp (rebuild lần 2 sau /tmp wipe,
  11:57:51Z): hevc `ba0c7c62`, i7 `f05daed8`, h `fbaa3d1a`, g
  `a1fb8549` — KHỚP kỳ vọng đợt 125 (lần rebuild 1: 11:40:29Z trên
  #239, cùng md5).

### §5.1 WebKit 84l10 — PASS (E4 PASS)

- JSON `smoke/attempt1/webkit-84l10-boot09416c60-l10-webkit-loop-w1-report.json`
  28.072 B / `48116204`, ok=True, 12:38:29.393Z–12:41:55.956Z.
- **W1 3/3 PASS** — restart 0→1 (lần 1), 1→2 (lần 2), 2→3 (lần 3);
  delta +1 mỗi lần. **W2 PASS** (verdict=PASS: playhead cuối=30,
  tới cuối=true, restart tự nhiên Δ=1, errors=0; playhead 1,9→30,
  restart 3→4). (Δ=1 tự nhiên trong W2 là bình thường — 265 là Δ=0;
  verdict PASS theo script, không phải FAIL.)
- **E4 PASS** — reachedEnd=true, finalCt=4, finalEnded=true,
  restart 4→4 (không restart thêm trong E4), finalPlaying=false.
- ec=0 → **84l10-clean đề xuất 2 → 3** (owner T8, boot #240).

### §5.2 WebKit 85m4 — PASS (P5 9 mẫu)

- JSON `smoke/attempt1/webkit-85m4-boot09416c60-m4-webkit-w7-report.json`
  55.380 B / `6fb6c5a9`, ok=True,
  12:42:20.065Z–12:46:54.720Z.
- P1 PASS extra 0 (base=0, end=1 — +1 là forced/unforce restart, kỳ
  vọng); P2 PASS extra 0 (base=end=1); P3 PASS extra 0 (base=end=1);
  P4 ×3 PASS delta=+1 (1→2, 2→3, 3→4);
  **P5 PASS** base=end=4, **longestFrozenSeek 9 mẫu (~1,8 s)**,
  extraEvents=[].
- ec=0. 9 mẫu đóng băng seek là mức thấp (265 là 5 mẫu; ngưỡng stall
  85m4 là FAIL khi kẹt; 9 mẫu ~1,8 s không thành stall) —
  **stall 85m4 KHÔNG FAIL**.

### §5.3 Chromium 84l10 — PASS (E4 PASS)

- JSON `smoke/attempt1/chromium-84l10-boot09416c60-l10-webkit-loop-w1-report.json`
  43.476 B / `dd6db1a3`, ok=True,
  12:47:15.762Z–12:49:12.657Z.
- W1 3/3 PASS — restart 0→1 (lần 1), 2→3 (lần 2 — bắt đầu ở 2: có 1
  restart tự nhiên giữa lần 1 và lần 2, delta vẫn +1), 4→5 (lần 3 —
  bắt đầu ở 4: thêm 1 restart tự nhiên, delta vẫn +1). W2 PASS
  (playhead 0,9→30, restart tự nhiên Δ=0). **E4 PASS** ct=4,
  ended=true, restart 6→6 (không restart thêm).
- ec=0.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu)

- JSON `smoke/attempt1/chromium-85m4-boot09416c60-m4-webkit-w7-report.json`
  137.802 B / `f3aa5013`, ok=True,
  12:49:41.277Z–12:52:56.960Z.
- P1 PASS extra 0 (base=0, end=2 — +2 là forced/unforce, kỳ vọng);
  P2 PASS extra 0 (base=end=2); P3 PASS extra 0 (base=end=2);
  P4 ×3 PASS delta=+1 (2→3, 3→4, 4→5);
  **P5 PASS** base=end=5, **longestFrozenSeek 0 mẫu**.
- ec=0 → **stall 85m4: wk 9 mẫu + cr 0 mẫu, KHÔNG FAIL — sạch đợt
  thứ 12 (đề xuất)**.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT) — BẰNG CHỨNG CỦA T8

- JSON `smoke/attempt1/chromium-86n2-hb128-boot09416c60-n2-webkit-w7-report.json`
  178.008 B / `277356e5`, ok=True,
  12:53:22.961Z–12:58:21.859Z (pha dài nhất, 4m59s — P6 chờ 90 s).
- P1 PASS extra 0 (base=0, end=2); P2 PASS extra 0 (base=end=2);
  P3 PASS extra 0 (base=end=2); P4 ×3 PASS delta=+1 (2→3, 4→5, 6→7);
  P5 PASS base=end=8, 0 mẫu; **P6 KHÔNG-KẸT: base=end=8, 0 restart,
  chờ 90 s (tWait0=1796820977757 = 12:56:17.757Z) — PASS**,
  verdict=`KHÔNG-KẸT (element phát thường suốt 90 s chờ — 0 restart)`.
- ec=0 (86n2=-1 là mã "không fail" của driver, không phải lỗi).
- **86n2-clean đề xuất 10 → 11** (bằng chứng của chính owner trên
  #240; lần PASS thứ hai liên tiếp của T8 sau 265).

## §6. O8 — 1/3 run pass, KHÔNG FULL PASS

- **Gate:** O8-GATE **PASS poll 1 lúc 13:04:33Z** qua flag T56-266
  `round266-t56/POSTBOOT_PASS-09416c60` (gst_so=269, inspect=1624,
  dpkg=1569). O8 chạy trên bundle BxpVwgFl, boot #240.
- **Lock:** ticket `1-1796821466352191711-59615-t8-round266`
  (prio=normal), lấy 13:04:27Z, port 5560, owner pid 59558, NHẢ
  13:11:51Z, giữ 444 s. Log `o8-lock.log` (md5 `4606ebc2`). Sau nhả:
  curl5560=000, curl5554=000 (vite đã xuống — kỳ vọng).
  Ticket cũ `t8-round264` (boot #237, pid 75861, port 5490) vẫn trong
  hàng đợi (cooldown); acquire xử lý bằng aging, không cần dọn tay.
- **O8 DONE 13:11:49Z: webkit1=2 webkit2=1 chromium=0. O8-EXIT=0.**
  Phase-gate O8: 12 dòng PASS trong cửa sổ 13:04–13:11Z, 0 MARKER-HOLD,
  mid-window=0 (đếm trực tiếp từ phase-gate log; dòng TONG-KET O8
  không còn trong o8-266t8.log vì trap cleanup `cp` đè kit copy —
  quirk script có từ trước, không ảnh hưởng verdict). Log `o8-266t8.log`
  24.036 B / `cab0580f`.
- **WebKit attempt1: exit=2, 13:04:33–13:06:56Z, 19/19 check PASS.**
  JSON `o8-webkit/o8w-clicktest-report-2026-12-09T13-04-36-09416c60-pid59891.json`
  9.000 B / `02984f4f`. S0–S7 đều PASS (S4 blob (0,3546, 0,5004);
  S5(a) Δx=0,194; S5(a2) blob x=0,3789). **harnessError:**
  `page.setInputFiles: Timeout 30000ms exceeded` — chờ locator
  `.track-panel input[type='file']` trong lúc trang đang navigate
  (bước S8 import track file chưa chạy được). Không phải lỗi S0–S7.
- **S1 probe: exit=0, 13:06:56–13:07:41Z.** PROBE-143T8 s1 ok=true
  (Playwright mouse click attempt 2, checked=false, pageErrs=[],
  store alive). JSON `o8-probe/o8w-s1-probe.json`.
- **WebKit attempt2: exit=1, 13:07:42–13:10:25Z, 20/21 pass.**
  JSON `o8-webkit/o8w-clicktest-report-2026-12-09T13-07-45-09416c60-pid62713.json`
  10.928 B / `ea844a4a`. Sole fail: **E0** —
  `WebSocket connection to 'ws://127.0.0.1:5560/' failed: Could not
  connect to 127.0.0.1: Connection refused` ×3 (vite HMR teardown
  artifact — Y HỆT att1 đợt 265). S0–S7 + S7-chẩn-đoán đều PASS.
- **Chromium control: exit=0, 13:10:26–13:11:49Z, 21/21 pass.**
  JSON `o8-chromium/o8-clicktest-report-2026-12-09T13-10-26-09416c60-pid65268.json`
  12.400 B / `e691fee0`.

### §6.1 O8 — giá trị đo (att1 vs att2, WebKit)

- S4 blob (0,3546, 0,5004) giống hệt hai attempt (att1) — att2 S4
  chưa trích riêng (att2 20/21, S4 PASS); S5(a) Δx=0,194 (att1).
  Chromium: S4 blob (0,4158, 0,5); S5(a) Δx=0,112; S5(a2) blob
  x=0,4381 — tọa độ khác do letterbox projection, kỳ vọng.
- att2 xác nhận att1 đúng về mặt chức năng (S0–S7 PASS cả hai);
  chỉ khác ở bước S8 (att1 timeout locator) và E0 (att2).

### §6.2 O8 — verdict (parent quyết)

- Tiền lệ FULL PASS (260–263): **0/0/0, 21/21 ×3**. Đợt 265: 2/3
  (att1 FAIL E0) → parent GIỮ 13. Đợt 266: **1/3** (att1 exit=2,
  att2 FAIL E0) → **càng rõ KHÔNG FULL PASS. Fail-closed: 266 =
  KHÔNG FULL PASS, chuỗi O8 GIỮ 13 (đề xuất).** Parent phán ở
  §14.2-266.
- Nếu parent phán khác (đếm FULL PASS vì cả hai lỗi WebKit đều là
  artifact/harness + chromium 21/21): chuỗi 13 → 14. T8 ghi cả hai
  khả năng, không tự chọn hướng có lợi. Nhưng lưu ý: att1 lần này
  KHÔNG chạy tới E0 (dừng ở S8) nên "E0 là artifact" chỉ đúng cho
  att2; att1 là lỗi harness bước S8, không phải E0.

### §6.3 O8 — att1 S8 là gì (phân tích)

- S8 = import track file qua `page.setInputFiles` vào
  `.track-panel input[type='file']`. Locator không xuất hiện trong
  30 s trong lúc trang đang navigate (call log: "waiting for
  http://127.0.0.1:5560/ navigation to finish..."). att2 cùng bước
  chạy được (S5 gắn quỹ đạo 13 điểm PASS) → **flake thời gian /
  race navigate, không phải lỗi sản phẩm** (S0–S7 đều PASS trong
  cùng att1; không có pageerror/crash). Ghi nhận để T10/parent biết;
  không sửa code, không phán lại verdict. Nếu att1 S8 tái hiện ở
  đợt sau thì mới xem là vấn đề thật.

## §7. Stall 85m4 + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4:** wk P5 9 mẫu (~1,8 s), cr P5 0 mẫu; cả hai ec=0.
  Không kẹt, không FAIL. **Sạch đợt thứ 12 (đề xuất)** — neo 265 = 11.
- **86n2-clean:** cr 86n2 P6 KHÔNG-KẸT trên #240 (bằng chứng owner).
  **10 → 11 (đề xuất)** — neo parent-265 = 10.
- **84l10-clean:** wk 84l10 E4 PASS trên #240 (owner).
  **2 → 3 (đề xuất)** — neo parent-265 = 2.
- Cả ba chuỗi đều là ĐỀ XUẤT của T8; parent phán FINAL ở §14.2-266.

## §8. Bundle — BxpVwgFl, KHÔNG ĐỔI (nội dung)

- `apps/web/dist/assets/index-BxpVwgFl.js`, md5
  `d02b0425fcdd21253de025f71e6c4e8c`, 1.814.120 B — **không đổi qua
  mọi lần kiểm** (11:39:45Z trên #239, mtime 08:42:56Z; 11:55:16Z trên
  #240 sau reboot, md5 vẫn KHỚP). Parent quyết GIỮ BxpVwgFl.
- **Dist rebuild 11:42:31Z** (trước S1 mở 11:45:10Z — P1-266 rebuild):
  mtime dist đổi 08:42:56Z → 11:42:31Z nhưng bundle byte-identical
  (cùng tên, cùng md5, cùng size). CSS `index-Cx8dFzfR.css` 70.163 B,
  mtime 11:42:31Z.
- **Src md5 ĐỔI so với 265** (kiểm 13:19:57Z trên #240):
  `stabilizePreview.ts` `bd3506b5a94e5718ab2d8dc434df7f37` (265:
  `ca81818f...`); `preview.tsx` `35acf423a86338e5006915b16b8b313e`
  (265: `393fb48a...`). Consts KHÔNG ĐỔI: MODE `"frame"` (dòng 283),
  STRIDE 2 (dòng 193), CENTER_SMOOTHING false (dòng 605),
  GAUSSIAN_SMOOTHING false (dòng 625). T8 KHÔNG phán src đổi do ai —
  T10 đối chiếu với P1-266 (P1 đã nộp LIMITS 24.931 B lúc 13:18Z,
  chưa .done). Vì bundle byte-identical nên mọi phép đo của T8 đứng
  trên cùng bundle với 265.

## §9. Postboot #240 + flags các boot trước (kiểm trực tiếp)

- **Selfcheck T8-266 (trên #240, 12:35:57Z):**
  `smoke/selfcheck-postboot-266t8-boot09416c60.txt` 928 B / `464ed759`
  (6/6 lib CÓ, gst-inspect CÓ (1624), plugin dir 269, libgst* 79, dpkg 1569, cache 180, lists 39,
  MemAvailable 1.593 MB, Balloon 4.852.456 kB).
  Doc-sạch postboot #240 lúc 11:56:52Z (boot+4m00s, chưa ghi file):
  dpkg 531 dòng (replay đang chạy), cache 180, lists 39,
  MemAvailable 1.633 MB, Balloon 4.691.344 kB; replay xong 12:01:49Z
  (1569 dòng — theo flag T56-266).
- **Selfcheck T8-266 (trên #239, 11:40:36Z):**
  `smoke/selfcheck-postboot-266t8-boot41c46b4e.txt` 928 B (dpkg 1569,
  cache 180, lists 37, MemAvailable 1.929 MB, Balloon 4.054.460 kB;
  file giữ lại làm bằng chứng #239).
- **POSTBOOT flags (T56, kiểm bằng `stat`/md5/cat):**

  | Boot | Flag | Byte | md5 |
  |------|------|------|-----|
  | #238 | round265-t56/POSTBOOT_PASS-ac4c77c3 | 1.437 | `3f423ab6` |
  | #239 | round265-t56/POSTBOOT_PASS-41c46b4e | 1.298 | `7988b1df` |
  | #240 | round266-t56/POSTBOOT_PASS-09416c60 | 1.288 | `3755a245` |

- POSTBOOT #240 = PASS (chưa FINAL — T56 phán; T8 chỉ dùng làm O8-GATE).
  POSTBOOT #238/#239 = PASS FINAL (parent-265 phán #238; #239 parent
  quyết ở §14.2-265). T8 KHÔNG phán postboot #240.

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit

- **test-bootcheck-waiter-266t8.sh: PASS=16 FAIL=0 SKIP=0 — chạy 2 lần:**
  lần 1 trên #239 (11:41:46Z) + lần 2 trên #240 (12:37:17Z, sau khi
  cập nhật dấu boot; log bị lần 2 ghi đè, 1.755 B / `8de0efe6`).
- **test-o8gate-glob-266t8.sh: lần 1 trên #239 PASS=9 FAIL=0 (11:41:54Z);
  lần 2 trên #240 PASS=8 FAIL=1 (12:37:25Z, 3.632 B / `51e297e5`).**
  FAIL duy nhất G3 (xem §14 mục 6 — va chạm file POSTBOOT thật của
  T56-266, không phải lỗi logic gate; gate glob tìm đúng file thật).
- **test-fail-loud-266t8.sh: PASS=42 FAIL=0 SKIP=0** (chạy ~13:13–13:17Z
  trên #240; output ghi trong exec log — script không ghi file vào
  kit, NGOẠI TRỪ T3/T4 gọi driver làm /tmp summary bị ghi đè + kit
  summary chạm mtime 13:13:52Z — xem §14 mục 7).
  265 là 42/42; đợt này 42/42 (giữ nguyên).
- **test-waiter-glob-266t8.sh: PASS=21 FAIL=0 SKIP=0** (boot test
  `09416c60`, chạy ~13:13–13:17Z trên #240). Case cuối: W8b/W8c
  GATE-NOT-MET (poll CHƯA ĐỦ / prefix sai).

### §10.2 Kit — kiểm trước khi chạy driver (run 2)

- `check-fresh-266t8.py` tồn tại, AST OK, tất cả script `bash -n` OK
  (kiểm lúc dựng kit 11:39:35Z). Kit ĐÃ copy xong hẳn trước khi chạy
  driver run 1 (không lặp lại race 264/265: driver run 1 HOLD ở gate
  chứ không FAIL-LOUD).
- Kit `round266-t8/`: script + smoke/ + o8-webkit/ + o8-chromium/ +
  o8-probe/ + o8-266t8.log + o8-lock.log. Sau reboot, dấu boot trong
  kit cập nhật 41c46b4e→09416c60 lúc 12:35:28Z (SAU GO — xem §11).

### §10.3 RAM sampler trong harness (run 2)

- `smoke/ram-266t8-webkit.log`: 42 dòng (header + 40 mẫu + 1 dòng
  CHROMIUM PHASE), 12:38:19–12:57:58Z. MemAvailable 1.065–2.456 MB;
  balloon 2.066.752–4.703.768 kB; load5/load15 lúc 12:57:58Z là
  6,13/7,12 (P3/T4 chạy nền; không ảnh hưởng verdict: mọi pha ec=0).
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness.

## §11. Tự kiểm DECODE — T8: 0 F (ghi nhận)

- Cửa DECODE-266 theo P3-266 (driver-266.log): marker DECODE-MEASURING
  xuất hiện **11:45:10Z** (mtime cả 2 file marker — SỚM HƠN dự kiến
  11:46:28Z trong brief); P3 driver #239 bắt đầu 11:49:20Z; D1
  KHỞI ĐỘNG LẠI trên #240 11:56:38Z (sau reboot #59, stale marker
  warning); **GO 12:30:44Z** (driver kết thúc bình thường: long + a +
  b + c + d đều OK att1 trên #240). S1/G1 chính xác theo §13.2 P3-266
  (T8 không tự phán thời gian S1/G1).
- Tự kiểm của T8: **mọi lần ghi vào kit/repo của T8 đều TRƯỚC S1
  (kit setup + smoke 11:39:35–11:41:54Z) hoặc SAU GO** (cập nhật dấu
  boot 12:35:28Z, selfcheck 12:35:57Z, smoke chạy lại 12:37:17–12:37:25Z,
  harness flush 12:58:28Z, O8 flush 13:11:51Z, suite 13:13–13:17Z,
  LIMITS này ~13:24Z). **Trong S1+G1+D1, T8 chỉ ghi /tmp** (fixtures
  rebuild 11:57:51Z; driver run 1 gate log 11:46:29Z; driver run 2
  /tmp logs trong lúc chạy pha — theo thiết kế F-235-T8-1, mọi lần ghi
  của driver đều đếm ra /tmp).
  → **T8: 0 F ở 266.**
- Caveat ghi nhận (không phán lại): T56-266 tự báo trong flag
  POSTBOOT #240: watcher gen 14 có **125 dòng log poll bị nuốt trong
  cửa DECODE** (REPLAY_DONE 12:30:59Z, sau GO) — daemon append thoát
  quét mtime, cùng họ caveat 264/265; P3/T10 phán có tính F không.
  T8 không kiểm độc lập T9/T4 đợt này.

## §12. Bảng nộp đợt 266 (kiểm trên đĩa lúc 13:18:09Z)

| Luồng | LIMITS | Byte | .done |
|-------|--------|------|-------|
| T01 | PHASE9_ROUND266_T01_LIMITS.md | 14.016 | CÓ |
| T1 | PHASE9_ROUND266_T1_LIMITS.md | 23.127 | CÓ |
| T2 | PHASE9_ROUND266_T2_LIMITS.md | 22.727 | CÓ |
| T7 | PHASE9_ROUND266_T7_LIMITS.md | 37.628 | CÓ |
| T56 | PHASE9_ROUND266_T56_LIMITS.md | 24.493 | CHƯA |
| P1 | PHASE9_ROUND266_P1_LIMITS.md | 24.931 | CHƯA |
| P4 | PHASE9_ROUND266_P4_LIMITS.md | 20.971 | CHƯA |
| **T8** | **PHASE9_ROUND266_T8_LIMITS.md (bản này)** | — | — |
| T4, T5, T9, P2, P3, T10 | — | — | CHƯA NỘP |

- T56/P1/P4 đã nộp LIMITS nhưng chưa có .done lúc 13:18:09Z (có thể
  bổ sung sau — T10 đối chiếu trạng thái cuối).
- P3-266 (chưa nộp LIMITS lúc 13:18Z): driver đã GO 12:30:44Z
  (long + a/b/c/d OK att1 trên #240); DECODE-266 theo P3 §13.2.

## §13. Batch / stage (bản này)

- Batch T8-266 = **1 entry**: `docs/PHASE9_ROUND266_T8_LIMITS.md`
  (+ `.done` 0 byte — cờ, không tính batch). File paths:
  `~/workspace/repo-1-push/paths-loop/phase9-round266-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- **`.done được tạo SAU lần sửa cuối của LIMITS`** — T8 kiểm boot LẠI
  sau khi viết LIMITS xong, trước khi tạo .done: **13:25:59Z, vẫn
  #240** (btime 1796817232, boot_id
  `09416c60-d2ad-48d9-bf85-4e96d0104f2d`, `uptime -s` 11:53:52Z —
  KHÔNG có reboot #60). `.done` tạo ngay sau kiểm này.
- KHÔNG sửa code, KHÔNG rebuild dist, KHÔNG stage file sản phẩm.
  Kit + log nằm trong hidden_files (không phải batch push).

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

1. **REBOOT #59 GIỮA ĐỢT (11:53:52Z) + RUNTIME RESTART:** driver run 1
   chết ở gate (chưa đo gì — không mất mát); lệnh chờ `sleep 600`
   của T8 bị gián đoạn, runtime báo recovery sau 7m55s. T8 phát hiện
   reboot nhờ kiểm trực tiếp btime/boot_id (11:55:16Z), KHỚP T56-266
   (7.387 s). Bài học đứng mới: **kiểm boot sau MỌI lần gián đoạn
   runtime, không chỉ trước khi viết LIMITS** — lần gián đoạn này
   chính là dấu hiệu reboot.
2. **/tmp WIPE lần 7:** fixtures rebuild lần 2 (11:57:51Z), cùng md5
   kỳ vọng. Kit hidden_files sống sót nguyên vẹn.
3. **Kit boot-stamp phải cập nhật sau reboot:** T8 cập nhật
   41c46b4e→09416c60 lúc 12:35:28Z (SAU GO — không ghi kit trong D1).
   Driver hỗ trợ env override T8_EXPECT_BOOT/BTIME (không dùng lần
   này). Bài học: sau reboot giữa đợt, đừng chạy lại driver bằng
   dấu boot cũ — BOOT-CHECK sẽ dừng ngay (đúng thiết kế F-226-T8-10).
4. **O8 att1 S8 setInputFiles timeout (lần đầu S8 fail):** locator
   `.track-panel input[type='file']` không xuất hiện trong 30 s lúc
   trang đang navigate; att2 cùng bước chạy được (S5 13 điểm PASS).
   → flake thời gian/race navigate, không phải lỗi sản phẩm. Nếu S8
   tái hiện ở đợt sau thì mới xem là vấn đề thật.
5. **E0 tái hiện att2 (y hệt 265):** WebSocket HMR refused ×3 —
   teardown artifact. Chuỗi O8 vẫn GIỮ 13 (1/3 run pass, còn rõ hơn
   265).
6. **test-o8gate-glob G3 FAIL oan (8/9 trên #240):** SKIP check chỉ
   kiểm tên trần `POSTBOOT_PASS` nên bỏ sót file thật có hậu tố
   `POSTBOOT_PASS-09416c60` của T56-266 (viết 12:32:32Z, trước khi
   test chạy 12:37:22Z); glob trả file thật trước (thứ tự alphabet
   `09416c60` < `248test`). File thật NGUYÊN VẸN (md5 `3755a245`,
   kiểm sau test). Đề xuất sửa test cho T8-267: SKIP check dùng glob
   `POSTBOOT_PASS*` thay vì tên trần.
7. **test-fail-loud T3/T4 chạm /tmp + kit summary:** T3 ghi đè /tmp
   summary bằng FAIL-LOUD (theo thiết kế test); T4 gọi driver lúc
   13:13:45Z làm kit summary chạm mtime 13:13:52Z (trap flush).
   Nội dung kit summary NGUYÊN VẸN (ALL DONE + TONG-KET); /tmp
   summary không phải bản chính. Ghi nhận để T10 đừng đối chiếu
   /tmp summary sau khi suite chạy.
8. **O8 TONG-KET line mất khỏi o8-266t8.log:** trap cleanup `cp` đè
   kit copy sau khi end-flush đã tee TONG-KET vào đó (quirk script
   có từ trước). T8 đếm trực tiếp từ phase-gate log: 12 PASS, 0 HOLD.
9. **Dist rebuild 11:42:31Z + src md5 đổi vs 265:** bundle
   byte-identical (`d02b0425`) nên phép đo đứng; T10 đối chiếu với
   P1-266 về thay đổi src (stabilizePreview.ts `bd3506b5...`,
   preview.tsx `35acf423...`).
10. **P3 DECODE D1 chạy lại sau reboot:** driver restart 11:56:38Z,
    long+a/b/c/d đều OK att1 trên #240, GO 12:30:44Z — D1 dài hơn dự
    kiến, T8 nộp sát hạn nộp sớm (13:35:51Z).
11. **Kiểm boot lại sau khi viết LIMITS xong, trước khi tạo .done**
    (bài học §14.11 đợt 265): T8 kiểm lần cuối 13:25:59Z — vẫn #240,
    không có reboot #60 (xem §13); .done tạo ngay sau đó.
