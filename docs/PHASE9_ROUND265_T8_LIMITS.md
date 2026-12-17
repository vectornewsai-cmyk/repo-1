# PHASE9 ROUND 265 — T8 LIMITS (RETRY — Vite harness / O8 / 84l10 / 86n2)

Đợt 265 = đợt thứ 73 thực chạy theo hướng mới (lệnh user 25/11; đợt 238 +
239 MẤT LƯỢT). Mở 08:35:51Z 09/12/2026 (15:35:51 +07 09/12). Hạn nộp sớm
~10:35:51Z, hạn cứng 11:35:51Z 09/12/2026 (18:35:51 +07). KHÔNG PUSH.

**BẢN RETRY.** T8-265 lượt đầu đã xây kit xong (script copy 08:41Z, smoke
test tới 08:44Z) nhưng KẾT THÚC KHÔNG NỘP CỜ (không có LIMITS/.done/paths).
Bản này (lượt retry, T8-265b) TÁI SỬ DỤNG toàn bộ kit lượt đầu — KHÔNG xây
lại từ đầu: script kit 08:41Z, fixtures /tmp (rebuild 08:42Z, md5 KHỚP
kỳ vọng đợt 125), kết quả smoke lượt đầu (test-bootcheck-waiter 16/16,
test-o8gate-glob 9/9, waiter G1–G6, gatecheck H1 2/2, selfcheck postboot
#238 08:41:57Z), và chạy tiếp phép đo từ đó. Phần nào lượt đầu làm thì ghi
rõ "lượt đầu" trong từng §; phần nào retry làm thì ghi rõ "retry".
**Hạn chế tái dùng:** fail-loud + waiter-glob KHÔNG có trong smoke/ lượt
đầu (chưa chạy hoặc chưa lưu) — retry chạy lại cả hai ở cuối (§10).

## §1. Verdict — ĐO MỚI 265 (parent quyết FINAL ở §14.2-265)

- **Harness 5 pha: 5/5 KHÔNG FAIL** (retry, driver run 2, 09:24:00–09:38:14Z,
  boot #238, bundle BxpVwgFl `d02b0425`): `ec webkit: 84l10=0 85m4=0
  86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`. Chi tiết §5.
- **84l10-clean: 1 → 2 (ĐỀ XUẤT)** — owner T8: wk 84l10 E4 PASS trên #238
  (xem §5.1). Neo parent-264 = 1 (0 → 1 ở 264, wk 84l10 E4 PASS trên #237).
  T56-264 wk 84l10 PASS là đối chứng, không phải bằng chứng chính.
- **86n2-clean: 9 → 10 (ĐỀ XUẤT)** — owner T8: **cr 86n2 PASS trên #238**
  (P6 KHÔNG-KẸT, base=end=8, 0 restart, 90 s wait — xem §5.5). Đây là
  bằng chứng CỦA CHÍNH T8, đúng như brief retry yêu cầu; KHÔNG dùng pass
  của T56-264 để tăng chuỗi. Neo parent-264 = GIỮ 9 (parent sửa đề xuất
  9 → 10: bằng chứng duy nhất lúc đó là cr 86n2 của T56-264 PASS trên
  #237; T8 là owner, cr 86n2 của T8 bị #57 giết — chuỗi theo owner).
  Lần này T8 đã chạy lại và PASS — đề xuất tăng.
- **Stall 85m4: sạch đợt thứ 11 (ĐỀ XUẤT)** — wk 85m4 + cr 85m4 đều KHÔNG
  FAIL (P5 wk 5 mẫu ~1,0 s; cr 0 mẫu). Neo parent-264 = sạch đợt thứ 10.
- **O8: KHÔNG FULL PASS (2/3 run pass) — chuỗi GIỮ 13 (ĐỀ XUẤT, parent
  quyết).** WebKit att1 FAIL duy nhất ở E0 (WebSocket HMR `ws://127.0.0.1:
  5560/` refused ×3 — teardown artifact, không phải lỗi sản phẩm);
  WebKit att2 21/21 PASS, Chromium 21/21 PASS. Tiền lệ các đợt FULL PASS
  (260–263) đều 0/0/0, 21/21 ×3 — chưa có tiền lệ nào đếm đợt có att1
  FAIL là FULL PASS; fail-closed nên đề xuất GIỮ 13. Đây cũng là lần đo
  O8 ĐẦU TIÊN trên bundle BxpVwgFl (264 O8 KHÔNG CHẠY) — nếu parent
  phán khác thì đó là FULL PASS đầu tiên trên bundle mới. Chi tiết §6.
- **REBOOT #58 trong đợt 265 — #238 chết 09:50:45Z** (phát hiện SAU khi
  viết LIMITS lần đầu — xem §14 mục 11): boot **#239** (btime 1796809845
  = 09:50:45Z, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c` — kiểm
  trực tiếp 09:58:38Z + 09:59:02Z, KHỚP `uptime -s`). #238 sống
  **7.251 s = 2h00m51s** (1796809845 − 1796802594; kiểm lần cuối còn
  sống 09:50:13Z, tuổi 7.219 s — reboot xảy ra 32 s sau lần kiểm đó).
  **Mọi phép đo của T8 (harness 09:24–09:38Z, O8 09:39–09:44Z, suite
  09:45–09:49Z) đều trên #238, TRƯỚC reboot — verdict không đổi.**
  LIMITS/.done/paths được ghi trên #239 sau reboot (mtime 09:57–09:58Z).
  T4-265 ghi nhận độc lập trong nhật ký ngày (~09:55Z): poll #88 là
  poll cuối trên #238; T4 resume i2 (POLL_RESUME=88) trên #239 lúc
  ~09:54Z — T8 kiểm độc lập bằng boot_id/btime/uptime, KHỚP T4.
  Reboot #57 (#237→#238) xảy ra TRƯỚC khi mở đợt 45m57s. #237 sống
  **7.210 s** (05:49:44Z → 07:49:54Z = 2h00m10s; tính trực tiếp từ
  btime, kiểm bằng `date -d` — bài học đứng đợt 264: không đoán số
  sống).

## §2. Nền — neo parent §14.2-264 (aggregate-264 92.504 B / `521533d3`)

- Đợt 264 = **ĐỢT SẠCH #45**; pre-fill GIỮ 41; (q) parent-264 = 63.
  r264 = 14/33/33/30; 204–264 = **776/3.227/3.028/2.984**. H1 VẪN MỞ
  (arm G bị bác). Tone chuỗi 18 → 19. (A) ĐẠT (chuỗi 0 → 1); sampler v2
  CHẠY lần đầu (chuỗi BẬT 0 → 1); đồng hồ KHÔNG ĐẠT. O8 KHÔNG CHẠY;
  84l10-clean 0 → 1; **86n2-clean GIỮ 9** (chuỗi theo OWNER).
  CA #96 KHÔNG TÍNH (cf 12 s); F-218 48 → 49. (m) #235 = 1; #236 = 0
  FINAL; #237 RAW = 1 (n → 123/147). ENOSPC #233–#236 UNDETERMINED.
  Replay #232 FULL FINAL; #234 KHÔNG FULL. Marker GIỮ 154; STALE GIỮ 25;
  DECODE 130 → 134 (parent phán GIỮ 134, không cộng 135 — bài học đứng
  (7)-264: quét mtime là định nghĩa vận hành). Yên #129 0 lượt hợp lệ
  (chuỗi 4 → 0). Reboot #55/#56/#57 đều THẬT. OUTAGE KHÔNG MỚI (tổng 23).
- Src consts (kiểm lại lượt retry, §8): `STABILIZE_ESTIMATE_MODE="frame"`
  (dòng 283), `STRIDE=2` (dòng 193), `CENTER_SMOOTHING=false` (dòng 605),
  `GAUSSIAN_SMOOTHING=false` (dòng 625) trong
  `apps/web/src/lib/stabilizePreview.ts` (md5 `ca81818f...`);
  `preview.tsx` md5 `393fb48a...` — KHỚP 264.

## §3. Boot #238 — kiểm trực tiếp (retry)

- btime 1796802594 = 07:49:54Z; boot_id
  `ac4c77c3-3eb6-431c-82e1-d8d05983e932` (`/proc/sys/kernel/random/boot_id`
  KHỚP `/proc/stat` btime). Kiểm lúc 09:24Z (driver run 2 start),
  09:39Z (O8 start), 09:50:13Z — vẫn #238, **KHÔNG có reboot #58 tính
  tới 09:50:13Z**. **#238 chết 09:50:45Z (reboot #58)** — xem §1.
  Boot hiện tại lúc T8 đính chính (09:58:38Z): **#239** (btime
  1796809845 = 09:50:45Z, boot_id `41c46b4e-6863-486c-8105-88e578ea3a4c`).
- #238 sống **7.251 s = 2h00m51s** (chết 09:50:45Z; tính trực tiếp
  1796809845 − 1796802594). #237 sống 7.210 s = 2h00m10s
  (1796802594 − 1796795384 = 7.210; btime #237 1796795384 = 05:49:44Z).
- T2-265 kiểm độc lập #237: triple recovery
  14426/14427/14428 @05:50:47.785866Z / 05:50:48.024859Z /
  05:50:48.109498Z, run 4cc87e3e, legs 63,786 / 64,025 / 64,109 ms —
  KHỚP parent (d)-264 + T1-265 §4 + T7-265.

## §4. Đối chiếu T56-265 — harness CHƯA CÓ (ghi nhận)

- **T56-265 FAIL-LOUD lúc 09:33Z** (cùng race kit-copy như T8-264):
  `check-fresh-265t56.py` không tồn tại lúc driver T56 chạy — kit T56
  chưa copy xong hẳn. T56 CHƯA có harness 265 tính tới lúc T8 viết
  LIMITS (09:56Z) — không có JSON wk/cr 86n2 của T56 để đối chiếu.
  **Đối chiếu T56 cho 265: CHỜ T56 retry** (T10 đối chiếu khi T56 nộp).
- T56 ĐÃ viết **POSTBOOT_PASS-ac4c77c3** (1.437 B / `3f423ab6`,
  09:33:02Z): poll0 PASS 816 B / `f27a9f61` lúc 08:50:28Z (boot+1h00m34s;
  dpkg 1569, GST 269, cache 180, lists 37), poll2 byte-identical
  09:32:18Z, selfcheck 929 B / `2f47fa58`. T8 dùng flag này làm O8-GATE
  (§6) — hợp lệ: flag là của T56, kiểm tra độc lập bằng `stat`/md5.
- Tiền lệ 264: T56 wk 84l10 PASS đối chứng wk 84l10 của T8; T56 cr 86n2
  PASS trên #237 là bằng chứng duy nhất lúc đó — nhưng chuỗi 86n2
  tính theo OWNER (T8), nên parent GIỮ 9. Đợt 265 T8 đã tự chạy lại
  (§5.5) nên không cần đối chứng T56 để phán 86n2-clean.

## §5. Harness 5 pha — 5/5 KHÔNG FAIL (retry, driver run 2)

### §5.0 Driver — hai lần chạy (ghi nhận đầy đủ)

- **Run 1 (retry):** start 08:51:55Z, kẹt ở driver-start gate:
  MARKER-HOLD #1–#56 (08:51:55–09:19:26Z, chờ 1.650 s/1.800 s) vì
  DECODE-MEASURING còn mở (D1 của P3). T8 **kill bằng SIGTERM lúc
  ~09:19:47Z trước timeout 1.800 s (09:21:55Z)** để chạy lại với cửa sổ
  mới — run 1 CHƯA khởi động Xvfb/RAM, chết ở gate; trap cleanup:
  phase_gate_now driver-exit-flush → marker còn → KHÔNG flush kit
  (không ghi gì vào kit trong D1). Quyết định đúng: chờ hết timeout
  rồi chạy lại cũng được nhưng cửa sổ mới sạch hơn (GO 09:23:53Z).
- **Run 2 (retry):** start ~09:19:5xZ, MARKER-HOLD #1–#8
  (09:20:29–09:23:30Z, chờ 210 s/1.800 s), **gate PASS 09:24:00Z**
  (kiểm lần 9, sau 240 s chờ), CHECK-FRESH-OK + BOOT-CHECK-OK,
  harness 09:24:00–09:38:14Z, **ALL DONE 09:38:14Z, DRIVER2-EXIT=0**:
  `ec webkit: 84l10=0 85m4=0 86n2=-1; chromium: 84l10=0 85m4=0 86n2=0`.
- Phase-gate run 2: **kiểm=25, hold=8, mid-window=0**. Tổng log kit
  `smoke/phase-gate-265t8.log` (17.056 B): 64 dòng MARKER-HOLD = run 1
  (56) + run 2 (8); +1 dòng test lúc 09:45:14Z do suite fail-loud/
  waiter-glob gọi phase_gate kiểm (không phải driver — xem §10).
- Xvfb :199 pid 826916 (khởi động run 2, kill bởi trap khi driver xong);
  RAM sampler pgid 826913 (30 mẫu, 09:24–09:38Z — xem §10.3).
  Balloon lúc start 4.856.424 kB.
- Summary live `smoke/run-webkit-summary.txt` 24.033 B / `1df21337`;
  snapshot attempt1 `smoke/attempt1/run-webkit-summary.txt` 23.837 B /
  `59a2db47` (bản live dài hơn 196 B do dòng PHASE-GATE-TONG-KET
  append ở cuối flush). Verification `smoke/xcheck-265-verify.txt`
  5.026 B (09:39Z) — trích trực tiếp từng trường từ 5 JSON gốc.
- **Không có live_diags ở bất kỳ pha nào (tất cả 0); không WATCHDOG-137;
  không B1 trigger.** Fixtures /tmp (rebuild lượt đầu 08:42Z): hevc
  `ba0c7c62`, i7 `f05daed8`, h `fbaa3d1a`, g `a1fb8549` — KHỚP kỳ vọng
  đợt 125.

### §5.1 WebKit 84l10 — PASS (E4 PASS)

- JSON `smoke/attempt1/wk-84l10.json` 46.881 B / `81e1c964`, ok=True,
  09:24:04.841Z–09:25:39.203Z.
- **W1 3/3 PASS** — restart 0→1 (lần 1, 4,32 s), 1→2 (lần 2, 2,81 s),
  2→3 (lần 3, 2,92 s); delta +1 mỗi lần. W2 PASS (playhead 30, Δ=0,
  0,00 s).
- **E4 PASS** — reachedEnd=true, finalCt=4, finalEnded=true,
  restart 7→7 (không restart thêm trong E4), finalPlaying=false.
  (Restart 7 = 3 lần W1 + 1 lần W2 tự nhiên + 3 lần khác tích lũy
  trong pha; verdict PASS — E4 chỉ kiểm không restart THÊM.)
- ec=0 → **84l10-clean đề xuất 1 → 2** (owner T8, boot #238).

### §5.2 WebKit 85m4 — PASS (P5 5 mẫu)

- JSON `smoke/attempt1/wk-85m4.json` 80.958 B / `c82506ad`, ok=True,
  09:26:03.515Z–09:29:14.095Z.
- P1 PASS extra 0 (base=end=1 — +1 là forced/unforce restart, kỳ vọng);
  P2 PASS extra 0 (base=end=1, reset 1.167 ms); P3 PASS extra 0
  (base=end=1); P4 ×3 PASS delta=+1 (s2 3, s3 2, s4 2 — mỗi lần +1);
  **P5 PASS** base=end=4, **longestFrozenSeek 5 mẫu (~1,0 s)**,
  extraEvents=[].
- ec=0. 5 mẫu đóng băng seek là mức thấp (ngưỡng stall 85m4 là FAIL
  khi kẹt; 5 mẫu ~1 s không thành stall) — **stall 85m4 KHÔNG FAIL**.

### §5.3 Chromium 84l10 — PASS (E4 PASS)

- JSON `smoke/attempt1/cr-84l10.json` 42.593 B / `4d950e88`, ok=True,
  09:29:36.105Z–09:30:54.502Z.
- W1 3/3 PASS — restart 0→1 (lần 1, 3,80 s), 2→3 (lần 2, 2,82 s —
  bắt đầu ở 2: có 1 restart tự nhiên giữa lần 1 và lần 2, delta vẫn
  +1), 3→4 (lần 3, 2,78 s). W2 PASS Δ=0. **E4 PASS** ct=4,
  ended=true, restart 5→5 (không restart thêm).
- ec=0.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu)

- JSON `smoke/attempt1/cr-85m4.json` 170.682 B / `ed322233`, ok=True,
  09:31:17.940Z–09:33:42.934Z.
- P1–P3 extra 0 (base=end: P1 2, P2 2, P3 2); P4 ×3 PASS delta=+1;
  **P5 PASS** base=end=8, **longestFrozenSeek 0 mẫu**.
- ec=0 → **stall 85m4: wk 5 mẫu + cr 0 mẫu, KHÔNG FAIL — sạch đợt
  thứ 11 (đề xuất)**.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT) — BẰNG CHỨNG CỦA T8

- JSON `smoke/attempt1/cr-86n2.json` 204.059 B / `a6bef4cc`, ok=True,
  09:34:06.705Z–09:38:05.903Z (pha dài nhất, 3m59s — P6 chờ 90 s).
- P1–P3 extra 0 (base=end: P1 2, P2 2, P3 2); P4 ×3 PASS delta=+1;
  P5 PASS base=end=8, 0 mẫu; **P6 KHÔNG-KẸT: base=end=8, 0 restart,
  chờ 90 s — PASS**.
- ec=0 (86n2=-1 là mã "không fail" của driver, không phải lỗi).
- Đây là lần chạy lại cr 86n2 ĐẦU TIÊN của T8 sau khi bị #57 giết ở
  264 (không có JSON 264) — **bằng chứng của chính owner trên #238**.
  → **86n2-clean đề xuất 9 → 10**.

## §6. O8 — 2/3 run pass, KHÔNG FULL PASS (retry)

- **Gate:** O8-GATE PASS poll 1 lúc 09:39:42Z qua flag T56-265
  `round265-t56/POSTBOOT_PASS-ac4c77c3` (gst_so=269, inspect=1624,
  dpkg=1569). **Lần đầu tiên O8 chạy trên bundle BxpVwgFl**
  (264 O8 KHÔNG CHẠY; #238 chưa có libwebkitgtk lúc 07:54Z — đã có
  lại từ 08:41Z theo selfcheck, xem §9).
- **Lock:** ticket `1-1796809179100004885-850759-t8-round265`
  (prio=normal), lấy 09:39:39Z, port 5560, owner pid 850711, NHẢ
  09:44:00Z, giữ 261 s. Log `o8-lock.log` 298 B / `8f3cbd69`.
  Ticket cũ `t8-round264` (boot #237, pid 75861, port 5490, start
  07:48:18Z — cr 86n2 của T8-264 bị #57 giết) vẫn trong hàng đợi
  (cooldown); acquire xử lý bằng aging, không cần dọn tay.
- **O8 DONE 09:44:00Z: webkit1=1 webkit2=0 chromium=0. O8-EXIT=0.**
  Phase-gate O8: kiểm=10, hold=0, mid-window=0. Log `o8-265t8.log`
  24.380 B / `5cd36ff7`.
- **WebKit attempt1: exit=1, 09:39:42–09:41:41Z, 20/21 pass.**
  JSON `o8-webkit/o8w-clicktest-report-2026-12-09T09-39-44-ac4c77c3-pid850883.json`
  10.931 B / `80b81306`. Sole fail: **E0** —
  `WebSocket connection to 'ws://127.0.0.1:5560/' failed: Connection
  refused` ×3 (vite HMR teardown artifact — xem §6.4). S1 PASS; tất cả
  S0–S7 chức năng PASS.
- **S1 probe: exit=0, 09:41:41–09:42:05Z.** PROBE-143T8 s1 ok=true
  (Playwright mouse click attempt 2, checked=false, pageErrs=[],
  store alive). JSON `o8-probe/o8w-s1-probe.json`.
- **WebKit attempt2: exit=0, 09:42:05–09:43:08Z, 21/21 pass.**
  JSON `o8-webkit/o8w-clicktest-report-2026-12-09T09-42-06-ac4c77c3-pid854442.json`
  10.283 B / `0c254c12`.
- **Chromium control: exit=0, 09:43:08–09:44:00Z, 21/21 pass.**
  JSON `o8-chromium/o8-clicktest-report-2026-12-09T09-43-08-ac4c77c3-pid855479.json`
  12.400 B / `cb256654`.

### §6.1 O8 — giá trị đo (att1 vs att2, WebKit)

- S4 blob (0,3546, 0,5004) giống hệt hai attempt; S5(a) Δx=0,194 giống
  hệt; S7 giống hệt; S5(a2) blob x=0,3789 (att1) vs 0,387 (att2) —
  khác do playhead lấy mẫu 0,5 vs 0,67 (lấy mẫu theo thời gian, kỳ
  vọng). S0–S3, S6 giống hệt. → **att2 xác nhận att1 là đúng về mặt
  chức năng; chỉ E0 khác.**
- Chromium: 21/21 với tọa độ khác (letterbox projection) — kỳ vọng
  theo thiết kế.

### §6.2 O8 — verdict (parent quyết)

- Tiền lệ FULL PASS (260–263): **0/0/0, 21/21 ×3**. Chưa có tiền lệ
  nào đếm đợt có att1 FAIL là FULL PASS (1 trường hợp webkit1=2
  quanh đợt 156 KHÔNG được đếm FULL PASS). **Fail-closed: 265 = KHÔNG
  FULL PASS (2/3), chuỗi O8 GIỮ 13 (đề xuất).** Parent phán ở §14.2-265.
- Nếu parent phán ngược (đếm FULL PASS vì E0 là artifact + att2/chromium
  đều 21/21): chuỗi 13 → 14, và là FULL PASS đầu tiên trên bundle
  BxpVwgFl. T8 ghi cả hai khả năng, không tự chọn hướng có lợi.

### §6.3 O8 — E0 là gì (phân tích)

- E0 = WebSocket HMR `ws://127.0.0.1:5560/` refused ×3 trong att1.
  Không tái hiện ở att2 (cùng bundle, cùng boot, 63 s sau) và không
  tái hiện ở chromium. S1 probe exit 0. → **artifact teardown của
  vite HMR khi attempt kết thúc, không phải lỗi sản phẩm** (video vẫn
  chạy, S0–S7 đều PASS trong cùng att1). Ghi nhận để T10/parent biết;
  không sửa code, không phán lại verdict.

## §7. Stall 85m4 + 86n2-clean — tổng hợp chuỗi

- **Stall 85m4:** wk P5 5 mẫu (~1,0 s), cr P5 0 mẫu; cả hai ec=0.
  Không kẹt, không FAIL. **Sạch đợt thứ 11 (đề xuất)** — neo 264 = 10.
- **86n2-clean:** cr 86n2 P6 KHÔNG-KẸT trên #238 (bằng chứng owner).
  **9 → 10 (đề xuất)** — neo parent-264 = GIỮ 9.
- **84l10-clean:** wk 84l10 E4 PASS trên #238 (owner).
  **1 → 2 (đề xuất)** — neo parent-264 = 1.
- Cả ba chuỗi đều là ĐỀ XUẤT của T8; parent phán FINAL ở §14.2-265.

## §8. Bundle — BxpVwgFl, KHÔNG ĐỔI

- `apps/web/dist/assets/index-BxpVwgFl.js`, md5
  `d02b0425fcdd21253de025f71e6c4e8c`, 1.814.120 B, mtime
  2026-12-09 08:42:56Z — **không đổi qua mọi lần kiểm** (lượt đầu
  08:42Z, P3-265 kiểm 09:42:57Z, T8 kiểm lại 09:52:37Z). Parent quyết
  GIỮ BxpVwgFl.
- P3-265 xác nhận độc lập: driver + smoke đo HOÀN TOÀN trên 1 bundle
  duy nhất BxpVwgFl; 6/6 JSON bundleBefore = bundleAfter =
  `["index-BxpVwgFl.js"]`; KHÔNG flip bundle trong S1/D1; dist mtime
  08:42Z (P1 KHÔNG rebuild trong S1/D1).
- Src consts (kiểm lại retry): MODE `"frame"` (dòng 283), STRIDE 2
  (dòng 193), CENTER_SMOOTHING false (dòng 605), GAUSSIAN_SMOOTHING
  false (dòng 625) — KHỚP 264.

## §9. Postboot #238 + flags các boot trước (kiểm trực tiếp)

- **Selfcheck T8-265 (lượt đầu, 08:41:57Z):**
  `smoke/selfcheck-postboot-265t8-bootac4c77c3.txt` 928 B / `7081f0b1`
  (bản copy `-first-0842Z` byte-identical, cùng md5 — bài học 264:
  giữ bản pre-repair). 6/6 lib CÓ, gst-inspect CÓ (1624), plugin dir
  269, libgst* 79, dpkg 1569, cache 180, lists 37, MemAvailable 446 MB,
  Balloon 5.367.480 kB.
- **POSTBOOT flags (T56, kiểm bằng `stat`/md5 lượt retry):**

  | Boot | Flag | Byte | md5 |
  |------|------|------|-----|
  | #235 | round263-t56/POSTBOOT_PASS-a7258278 | 1.328 | `46300636` |
  | #236 | round264-t56/POSTBOOT_PASS-93a78179 | 1.097 | `8c0085a2` |
  | #237 | round264-t56/POSTBOOT_PASS-992b3191 | 1.832 | `8c8c2827` |
  | #238 | round265-t56/POSTBOOT_PASS-ac4c77c3 | 1.437 | `3f423ab6` |

- POSTBOOT #238 = PASS (chưa FINAL — T56 phán; T8 chỉ dùng làm O8-GATE).
  POSTBOOT #235/#236 PASS FINAL (parent-264); #237 PASS chưa FINAL
  (T2-265 đề xuất (m) #237 = 1 FINAL; T56-265 chưa nộp).
- **Boot #239 (hiện tại, sau reboot #58 09:50:45Z):** boot_id
  `41c46b4e-6863-486c-8105-88e578ea3a4c`, btime 1796809845. Chưa có
  POSTBOOT flag cho #239 lúc T8 đính chính (09:59Z) — chờ T5-265
  (T4-265: check-only postboot exit=1 lúc poll #89/#90, gate0 chưa đạt;
  chờ cờ T5-265). T8 KHÔNG phán postboot #239.

## §10. Suite + sức khỏe cell (retry)

### §10.1 Suite kiểm kit (retry chạy lại — lượt đầu thiếu)

- **test-fail-loud-265t8.sh: PASS=42 FAIL=0 SKIP=0** (chạy ~09:45Z,
  output ghi trong exec log — script không ghi file vào kit).
  264 là 41/41; đợt này 42/42 (thêm case T4/T5). Hai case cuối:
  T4 run-chromium chiều dương FC_FAIL giữ 0; T5 replay-wallclock dừng
  + FAIL-LOUD khi thiếu check-fresh.
- **test-waiter-glob-265t8.sh: PASS=21 FAIL=0 SKIP=0** (boot test
  `ac4c77c3`, chạy ~09:45–09:49Z). Case cuối: W8b/W8c GATE-NOT-MET
  (poll CHƯA ĐỦ / prefix sai).
- Lượt đầu (08:43–08:44Z): test-bootcheck-waiter 16/16 PASS
  (log `test-bootcheck-waiter-265t8.log` / `0eb6cd0c`); test-o8gate-glob
  9/9 PASS (log `test-o8gate-glob-265t8.log` / `8dceb668`); waiter
  G1–G6 PASS; gatecheck H1 PASS 2/2 (08:44:18Z).

### §10.2 Kit — kiểm trước khi chạy driver (retry)

- `check-fresh-265t8.py` 15.551 B (08:41Z, lượt đầu) — tồn tại, AST OK,
  tất cả script `bash -n` OK. Kit ĐÃ copy xong từ lượt đầu — xác minh
  lại trước khi chạy driver run 1 (không lặp lại race 264: driver bị
  FAIL-LOUD dừng vì check-fresh "không tồn tại" dù file đã có từ
  05:39:31Z — nguyên nhân 264 là kit chưa copy xong hẳn; 265 kit đã
  sẵn từ lượt đầu nên race này không tái diễn với T8).
- Kit `round265-t8/`: 37 entry top-level (script + smoke/ + o8-webkit/ +
  o8-chromium/ + o8-probe/ + o8-265t8.log + o8-lock.log).

### §10.3 RAM sampler trong harness (run 2)

- `smoke/ram-265t8-webkit.log`: 30 mẫu, 09:24–09:38Z. MemAvailable
  729–2.506 MB; balloon 3.007.468–4.985.784 kB; load1 0,53–12,66
  (đỉnh load1 12,66 — lúc cr 86n2 acquire, trùng lúc P3/T4 chạy nền;
  không ảnh hưởng verdict: mọi pha ec=0).
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness.

## §11. Tự kiểm DECODE — T8: 0 F (ghi nhận)

- Cửa DECODE-265 theo P3-265 §13.2: S1 [08:46:28Z, 08:49:34Z],
  G1 [08:49:34Z, 08:49:37Z] 3 s, D1 [08:49:37Z, 09:23:53Z] (duy nhất,
  5/5 OK att1, GO 09:23:53Z). P3 đề xuất DECODE 134 → 136 (2 F: T56
  qua S1; T10 qua S1; G1 0 F; D1 không thêm F). P3 quét 09:35:53Z:
  **T8 vắng mặt hoàn toàn trong mọi cửa theo quét**.
- Tự kiểm của T8: mọi lần ghi vào kit của T8 đều SAU GO — harness
  flush 09:25:45Z+, xcheck 09:39Z, O8 flush 09:44Z, suite 09:45–09:49Z,
  LIMITS này ~09:56Z. Hai driver instance trong D1 chỉ ghi vào /tmp
  (`/tmp/t8-265-run/` — phase-gate log, summary, phase logs), KHÔNG
  ghi kit (run 1 bị kill ở gate, trap KHÔNG flush vì marker còn mở).
  Lượt đầu (08:41–08:44Z) ghi kit TRƯỚC S1 mở (08:46:28Z).
  → **T8: 0 F ở 265.**
- Caveat P3 (ghi nhận, không phán lại): T9 daemon log + T4 poll-t4.log
  ghi liên tục thoát quét mtime (cùng cơ chế như 264) — theo bài học
  đứng (7)-264, P3 KHÔNG đề xuất +F cho T9/T4 (trạng thái F hai nhóm
  này không đổi). T8 đồng ý ghi nhận, parent/T10 phán.

## §12. Bảng nộp đợt 265 (kiểm trên đĩa lúc 09:50–09:56Z)

| Luồng | LIMITS | Byte | md5 | .done |
|-------|--------|------|-----|-------|
| T01 | PHASE9_ROUND265_T01_LIMITS.md | 12.493 | `0b83c2ea` | CÓ (sau LIMITS) |
| T1 | PHASE9_ROUND265_T1_LIMITS.md | 21.544 | `6e7aa0bc` | CÓ (sau LIMITS) |
| T2 | PHASE9_ROUND265_T2_LIMITS.md | 18.663 | `16579445` | CÓ (sau LIMITS) |
| T7 | PHASE9_ROUND265_T7_LIMITS.md (v2) | 36.466 | `9e7bde26` | CÓ (sau LIMITS) |
| T9 | PHASE9_ROUND265_T9_LIMITS.md | 38.537 | — | CHƯA (bản sớm) |
| P3 | PHASE9_ROUND265_P3_LIMITS.md | 53.767 | `ad779617` | CÓ (sau LIMITS) |
| **T8** | **PHASE9_ROUND265_T8_LIMITS.md (bản này)** | — | — | — |
| P1, P2, P4, T4, T5, T56, T10 | — | — | — | CHƯA NỘP |

- **T1-265:** backfill VẪN REVERT (lần NULL thứ 11 liên tiếp); phantom
  14→13; sub-60 W265 = 34 runs / cf 427; (m) #238 RAW = 1, triple
  14447/48/49 @07:50:43Z, legs 49.134/49.199/49.234 ms (cho T2-266).
- **T2-265:** (m) #237 = 1 FINAL (đề xuất, n 123/147 → 124/148);
  ENOSPC #237 = UNDETERMINED FINAL (đề xuất). CA #96 parent đã phán
  KHÔNG TÍNH — T2 không phán lại.
- **T7-265 v2:** CA #96 parent-quyết (h)-264, T7 kiểm lại KHỚP; CA #97
  (run 7c03d959, run mở đợt 265) CHƯA PHÁN (đang chạy); F-218 48 → 49
  (case #49 = 4cc87e3e); worker đổi muộn 8 LIÊN TIẾP (#89–#96),
  KHÔNG ĐỨT ở #95 (đính chính T7-264: worker_history_agent_id của
  73bcb82d NON-NULL); spawn 265 = 15.
- **T9-265 (bản sớm, chưa .done):** daemon lan 1 trên #238 từ 08:41:45Z
  (pids 672531–672535); pin #237 dossier cho T5-266; B2 #75 full = 534;
  live #83 full KHÔNG ĐẠT, tổng live 8.920.
- **P3-265:** (A) ĐẠT lần 2 (chuỗi 1 → 2 đề xuất); sampler v2 KHÔNG CHẠY
  (early-rate 0/14 = 0,0%, chuỗi BẬT 1 → 0 GÃY); DECODE đề xuất
  134 → 136 (2 F).
- **T56-265:** harness FAIL-LOUD 09:33Z (race kit-copy); POSTBOOT #238
  flag đã viết 09:33:02Z; chưa nộp LIMITS.

## §13. Batch / stage (bản này)

- Batch T8-265 = **1 entry**: `docs/PHASE9_ROUND265_T8_LIMITS.md`
  (+ `.done` 0 byte — cờ, không tính batch). File paths:
  `~/workspace/repo-1-push/paths-loop/phase9-round265-t8.txt`
  (NUL-delimited, trailing NUL, chỉ file text).
- **Đính chính sau nộp lần đầu (§14 mục 11):** bản LIMITS đầu
  26.713 B / `0e0d897e` (mtime 09:57:43Z) sai phần nền boot
  (reboot #58). Bản này đã sửa; **`.done được tạo LẠI sau lần sửa
  cuối của LIMITS`** — .done mtime PHẢI sau LIMITS mtime cuối
  (T10 kiểm thứ tự này).
- KHÔNG sửa code, KHÔNG rebuild dist, KHÔNG stage file sản phẩm.
  Kit + log nằm trong hidden_files (không phải batch push).

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

1. **Retry không cờ lượt đầu:** T8-265 lượt đầu xây kit + smoke tới
   08:44Z rồi kết thúc "completed" nhưng KHÔNG nộp cờ. Retry tái dùng
   kit, hoàn thành phép đo, nộp đủ 3 cờ. Bài học: kết thúc lượt phải
   kiểm đủ 3 cờ trước khi báo completed (T10 đối chiếu .done khi
   nhận — lượt đầu không có .done nào).
2. **Driver restart vì gate 1.800 s < D1 34 phút:** run 1 kẹt gate
   56 lần rồi bị kill trước timeout để chạy lại cửa sổ mới. Không mất
   mát gì (run 1 chưa đo gì, không ghi kit). Nhưng nếu DECODE D1 còn
   dài, driver run 2 cũng có thể kẹt — lần này GO 09:23:53Z tới đúng
   lúc (run 2 chờ 240 s). Ghi nhận để T10 biết: T8 không hề đo trong
   D1 (chỉ /tmp), không ảnh hưởng DECODE.
3. **Race kit-copy tái diễn ở T56-265 (09:33Z):** cùng cơ chế T8-264
   (driver chạy trước khi kit copy xong). T8-265 tránh được vì kit đã
   sẵn từ lượt đầu. Bài học đứng: **chờ kit copy xong hẳn (kiểm
   `check-fresh-*.py` tồn tại + `bash -n` OK) rồi mới chạy driver** —
   T56-266/T8-266 áp dụng.
4. **O8 att1 E0 — lần đầu att1 FAIL mà att2 PASS:** không có tiền lệ
   phán FULL PASS. T8 fail-closed, đề xuất GIỮ 13, ghi cả hai khả năng
   (§6.2) để parent quyết. Không tự ý đếm FULL PASS.
5. **MEMORY.md / AGENTS.md bị sửa ngoài trong lúc chạy** (ghi nhận,
   T8 KHÔNG sửa): tiến trình bảo trì bộ nhớ nền rút gọn mục đợt
   253–263 + thêm mục "Làm lại giao diện VCut (09/12)"; parent khôi
   phục mục 243/244 dạng ngắn + rút gọn 245–250 (MEMORY.md = 19.950 B /
   `d2b96d0d`). AGENTS.md có thêm bài học parent đợt 264 + "MEMORY.md
   BỊ SỬA NGOÀI LẦN 6". T8 không động vào hai file này.
6. **Phase-gate log có +1 dòng test (09:45:14Z):** suite fail-loud/
   waiter-glob gọi phase_gate kiểm nên log kit có thêm 1 dòng
   driver-start PASS (kiểm lần 1). Không phải hoạt động driver — T10
   đối chiếu đừng đếm nhầm vào tổng kiểm/hold của driver (25/8/0).
7. **Ticket vite cũ t8-round264** (boot #237, pid 75861, port 5490)
   vẫn trong hàng đợi cooldown; acquire 265 xử lý bằng aging, không
   cần dọn tay. Ghi nhận để T10 biết lock không kẹt.
8. **W1 chromium lần 2 bắt đầu ở restart 2** (1 restart tự nhiên giữa
   lần 1 và lần 2) — delta vẫn +1, verdict PASS. Ghi nhận, không phải
   bất thường.
9. **wk 84l10 E4 restart 7→7** (264 là 3→3): số tích lũy cao hơn do
   W1 3 lần + W2 tự nhiên + các lần khác trong pha; E4 chỉ kiểm không
   restart THÊM — PASS. Ghi nhận để T10 không so sánh số tuyệt đối
   giữa các đợt.
10. **Số sống #237 ở T8-264 bản nộp đầu từng sai ("1.200 s", đúng
    7.210 s):** bản này tính trực tiếp từ btime bằng `date -d` +
    trừ số học, và T2-265 kiểm độc lập khớp. Bài học đứng: mọi số sống
    tính từ btime, không ước lượng.
11. **REBOOT #58 PHÁT HIỆN SAU KHI VIẾT LIMITS — BẢN NÀY ĐÃ ĐÍNH
    CHÍNH:** bản LIMITS đầu (26.713 B / `0e0d897e`, mtime 09:57:43Z)
    ghi "Không có reboot nào trong đợt 265" + "#238 sống 7.655 s lúc
    LIMITS mtime" — CẢ HAI ĐỀU SAI. Sự thật: #238 chết 09:50:45Z
    (reboot #58), sống 7.251 s; LIMITS/.done/paths đầu đều được ghi
    trên #239 sau reboot. T8 phát hiện nhờ mục T4-265 trong nhật ký
    ngày (~09:55Z) rồi kiểm độc lập boot_id/btime/uptime (09:58:38Z +
    09:59:02Z) — KHỚP T4. Bản này đã sửa §1/§3/§9 + thêm mục này;
    **.done được tạo LẠI sau lần sửa cuối của LIMITS** (xem §13).
    Bài học đứng mới: **kiểm boot NGAY TRƯỚC khi viết LIMITS VÀ kiểm
    LẠI sau khi viết xong, trước khi tạo .done** — lần kiểm cuối của
    T8 (09:50:13Z) cách reboot chỉ 32 s mà vẫn bỏ lọt. May mắn: mọi
    phép đo đều xong trước reboot nên verdict không đổi; chỉ phần
    "nền boot" sai, không phải số đo.
