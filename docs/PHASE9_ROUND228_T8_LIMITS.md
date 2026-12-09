# PHASE9_ROUND228_T8_LIMITS.md — T8 đợt 228 (harness DỞ DANG do reboot #175→#176 + POSTBOOT #176 không có; #36 KHÔNG tái diễn ở 84l10-W2 trên #175; điều tra sâu #36 đính chính "evaluate sống")

T8-228 — Editing Core — Audio Mixer, đợt thứ 38 theo hướng mới.
Đợt 228 mở lượt cron 03:35:51 +07 04/12/2026 (= 20:35:51Z 03/12, run d7b65d91)
trên boot #175 đề xuất (btime 1796330077 = 20:34:37Z, boot_id `19114ccf-…`).
Hạn cờ ~23:00Z, hạn cứng 23:35:51Z 03/12/2026. T8 đóng cờ 22:41Z (trong hạn cứng).

## §0. Verdict — HARNESS KHÔNG HOÀN THÀNH (2/6 trên #175 + 1 pha dở + 3 chưa chạy) + O8 KHÔNG CHẠY + #36 KHÔNG TÁI DIỄN Ở 84l10-W2

- **Harness 6/6: KHÔNG HOÀN THÀNH — KHÔNG ĐẠT 6/6 (không phải fail do kẹt).**
  Trên boot #175 (21:31:04–21:38:58Z): WebKit 84l10 exit=0 KHÔNG FAIL +
  WebKit 85m4 exit=0 KHÔNG FAIL; WebKit 86n2-hb128 DỞ ở P6-wait (60/90 s)
  khi **REBOOT #175 → #176 lúc 21:38:58Z** giết driver (SIGTERM);
  Chromium 3/3 CHƯA CHẠY. Không có kẹt nào trong các pha đã hoàn tất.
- **O8: KHÔNG CHẠY** — không có POSTBOOT #176 (T56-228 đã đóng cờ 21:29:33Z,
  TRƯỚC reboot; watcher chết theo reboot; T8 gửi note xin POSTBOOT #176
  REDO lúc 21:45Z nhưng không có luồng nào làm — xem §1, §7).
- **Kẹt #36: KHÔNG TÁI DIỄN ở 84l10-W2 — lần 1 (đề xuất, có caveat).**
  W2 84l10 trên #175 PASS: playhead 4,033 → 28,9 trong 30 s, tới cuối=30,
  restart Δ=0, errors=0 (xem §7). Caveat: quan sát trên #175 (boot đã chết),
  không phải trên boot đóng đợt #176 — chuỗi không-tái-diễn tính từ pha
  hoàn chỉnh này, chờ đợt 229 xác nhận lại trên boot sống.
- **E4: PASS — chuỗi 15 → 16 (đề xuất).** E4 PASS trong log 84l10 #175
  (tới cuối=true, ended=true, errors=0 — xem §7). Lần này CÓ dòng E4 PASS
  của driver (pha hoàn tất, khác đợt 227).
- **86n2-P1: PASS 21:36:49Z — chuỗi 44 → 45 (đề xuất, có caveat).**
  P1 PASS trong pha 86n2 dở (giết ở P6-wait sau đó); P1 tự nó hoàn tất
  sạch, nhưng pha không có exit code — chờ T10/parent phán.
- **84l10: PASS (pha hoàn chỉnh, exit 0) — chuỗi 0 → 1 (đề xuất).**
  Tiền lệ đợt 204: 84l10 PASS tính chuỗi dù harness đợt đó chỉ 5/6.
- **Kẹt #35 không tái hiện: 85m4 P3 PASS 21:34:35Z — 10 → 11 lần (đề xuất).**
- **B1/B2 live: GIỮ 0** (đợt không sạch — harness dở dang; 0 trigger trong
  các pha hoàn tất không đủ tính chuỗi sạch). **Kẹt cộng dồn: GIỮ 36**
  (không có kẹt mới đợt này). **V5 LIVE: GIỮ 15/15 (đề xuất)** — pre-check
  wallclock V5 ĐẠT; không có kẹt live nào cần V5 bắt trong các pha hoàn tất.
  **O8: GIỮ 3/3 (không dữ kiện mới — không chạy).**
- **FULL PASS đợt 228: KHÔNG** (chân harness không hoàn thành; chân yên ĐẠT
  1/1 — xem §10).
- Ba nhiệm vụ nợ: **F-227-T8-2 ĐÃ HOÀN THÀNH + test 16/16 PASS** (xem §2);
  **F-228-T8-1 (mới, race test-fail-loud) ĐÃ SỬA, 28/28 ×3** (xem §3);
  **F-228-T8-2 (mới, test T2 hủy summary live) ĐÃ SỬA, 30/30 PASS**
  (xem §4 — đồng thời GIẢI THÍCH anomaly summary đợt 227);
  **F-228-T8-3 (mới, W3 test-waiter-glob) ĐÃ SỬA, 16/16 ×2** (xem §5).
- Điều tra sâu kẹt #36 (F-227-T8-1) XONG — có **ĐÍNH CHÍNH QUAN TRỌNG**
  kết luận đợt 227 §6 (xem §8): "evaluate sống, media chết" là SAI —
  kênh evaluate cũng chết (probe TIMEOUT 09:56:44Z); #36 và #28 cùng
  chế độ hỏng H3, chỉ khác điểm đóng băng trong W2.

## §1. Timeline đợt 228 (giờ Z 03/12/2026)

| Thời điểm | Sự kiện |
|---|---|
| 20:35:51Z | Đợt mở (run d7b65d91) trên boot #175 đề xuất (btime 1796330077 = 20:34:37Z, boot_id `19114ccf-6283-4c84-9e4b-0c588eb6c2c6`) |
| 20:38:30Z | T8 kiểm boot #175 + kiểm nguồn lần 1 — KHỚP hết (aggregate-227 `c2ec0f08`, GAP `48ef7da2`) |
| 20:43–20:47Z | Dựng workspace 228 từ script 227; test-waiter-glob viết lại (F-227-T8-2); test-bootcheck 13/13, waiter-glob 16/16, fail-loud 27/28 → 28/28 (F-228-T8-1); pre-checks replay ĐẠT |
| 20:48:15Z | Waiter T8 phiên 1 bắt đầu poll (t4 + postboot175), deadline 22:30Z |
| 20:48Z | DECODE-MEASURING hiện (luồng khác đang đo) — T8 KHÔNG ghi file, chỉ đọc |
| 20:49:54Z | GAP §156 append (T01-228) — GAP mới 1.555.669 B / `6eb7fcdfe0a…` (xác minh byte-exact, xem §13) |
| 21:11:32Z | POSTBOOT #175 CÓ (T56-228, poll=0, replay-day-du) |
| 21:25Z | T4-228 đóng cờ (.done ở `docs/`, 0 B) — yên #95 1/1 HỢP LỆ |
| 21:26:42Z | **GATE-MET phiên 1** (t4=1 postboot175=1); T8 xác minh tay gate (boot #175 + T4 .done + POSTBOOT #175 + nguồn lần 2) — đủ |
| 21:28:20Z | Marker DECODE sạch — T8 sửa test-fail-loud T2 (F-228-T8-2), test lại 30/30; selfcheck #175; chrome probe exit 0; fixture rebuild md5 khớp 4/4 |
| 21:31:04–21:38:58Z | **HARNESS trên #175: 84l10 exit=0 + 85m4 exit=0; 86n2 đang P6-wait thì REBOOT** |
| 21:38:58Z | **REBOOT #175 → #176** (btime 1796333938, boot_id `ff7da2af-0b2e-4404-8a95-29fecaa5324a`; #175 sống 3.861 s) — driver harness bị SIGTERM; /tmp fixture MẤT theo reboot; lock vite `t8-round228` kẹt stale |
| 21:41–21:49Z | T8 cập nhật driver/waiter/test sang boot #176; test lại 13/13 + 16/16×2 + 30/30; viết note nhờ T56-228 REDO làm POSTBOOT #176; waiter phiên 2 bắt đầu poll (deadline 22:30Z) |
| 22:30Z | Waiter phiên 2 HẾT HẠN — GATE-NOT-MET (POSTBOOT #176 không có) |
| 22:32Z | Xác minh: T56-228 ĐÃ ĐÓNG 21:29:33Z (trước reboot) — không có REDO; nhả lock vite stale (giữ 3.503 s) |
| 22:35Z | Kiểm nguồn lần cuối — KHỚP hết; đóng cờ với harness dở dang |

## §2. Nợ F-227-T8-2 — test-waiter-glob lấy boot từ env (ĐÃ XONG, 16/16 PASS)

- **Sửa (waiter + test):** waiter `BOOT_PREFIX="${T8_EXPECT_BOOT_PREFIX:-19114ccf}"`
  (mặc định theo đợt, ghi đè qua env — không còn hard-code trong logic);
  test `test-waiter-glob-228t8.sh` viết lại: boot kỳ vọng = `$T8_TEST_BOOT_PREFIX`
  (mặc định = boot hiện tại lúc chạy, đọc từ `/proc/sys/kernel/random/boot_id`),
  KHÔNG chứa UUID boot hard-code nào (W0 kiểm bằng regex UUID).
- **Test 16/16 PASS** (chạy 20:45Z trên #175 + 21:46Z trên #176 sau đổi boot):
  W0 (env + không UUID + không glob + buffer) 5/5; W1 tái hiện lỗi glob 2/2;
  W2 GATE-MET 2/2; W3 NOT-MET 1/1 (sau sửa F-228-T8-3, xem §5);
  W4/W5 không ghi file khi W1/DECODE hiện 5/5; **W6 MỚI 1/1**: env boot khác
  POSTBOOT → GATE-NOT-MET (chứng minh waiter đọc env thật, không bỏ qua).

## §3. F-228-T8-1 (mới) — test-fail-loud T4 race zombie (ĐÃ SỬA, 28/28 ×3)

- **Triệu chứng:** chạy 1: 27/28 (1 FAIL), chạy 2: 28/28, chạy 3: 27/28 —
  FAIL luôn ở "T4 run-chromium-228t8.sh node vẫn sống".
- **Nguyên nhân:** T4 mô phỏng kill fake node (`sleep 300`) rồi kiểm `kill -0`
  NGAY LẬP TỨC. Sau kill, sleep có thể còn là zombie chưa được test-shell
  reap — `kill -0` vẫn trả 0 trong cửa sổ đó → FAIL oan. Lỗi của BẢN TEST
  (race kiểm tra), không phải lỗi driver (SUM vẫn ghi FAIL-LOUD, FC_FAIL=1
  trong cả 3 lần chạy).
- **Sửa:** kiểm đổi thành poll tối đa 2 s (10 × 0,2 s) trước khi kết luận
  node còn sống. **Kiểm chứng: 28/28 ×3 lần chạy liên tiếp.**

## §4. F-228-T8-2 (mới) — test-fail-loud T2 HỦY summary live (ĐÃ SỬA, 30/30 PASS)

- **Nguyên nhân gốc:** T2 chạy driver thật với check-fresh tạm ẩn — driver
  làm `: > "$SUM"` (live `smoke/run-webkit-summary.txt`) rồi ghi dòng
  FAIL-LOUD. Chạy T2 sau harness sẽ HỦY summary thật.
- **GIẢI THÍCH anomaly đợt 227:** summary live đợt 227 chỉ còn 167 B
  (1 dòng FAIL-LOUD) lúc 10:31:28Z — đúng cơ chế này: T8-227 chạy
  test-fail-loud lúc đóng cờ, T2 ghi đè summary harness (bản thật còn
  nguyên trong `smoke/attempt1/run-webkit-summary.txt`, 33.177 B,
  md5 `c7d01177…`). KHÔNG phải tiến trình lạ — là test của chính T8.
  (T8-227 đóng cờ thực tế ~10:31Z theo mtime LIMITS/.done, không phải
  10:29Z như LIMITS 227 ghi — ghi nhận, không sửa hồ sơ cũ.)
- **Sửa:** T2 lưu live summary sang `/tmp` trước khi chạy driver, khôi phục
  sau khi kiểm xong (kiểm md5 sau khôi phục); nếu trước đó chưa có summary
  thì xóa file FAIL-LOUD để trả trạng thái cũ.
- **Kiểm chứng:** 30/30 PASS (28 cũ + 2 kiểm khôi phục mới); summary live
  trước/sau test cùng md5 `24fe1911…` (167 B — artifact FAIL-LOUD từ các
  lần chạy test trước harness, driver sẽ truncate khi harness bắt đầu).

## §5. F-228-T8-3 (mới) — test-waiter-glob W3 vỡ khi T4 thật đã đóng (ĐÃ SỬA, 16/16 ×2)

- **Triệu chứng:** sau đổi boot sang #176, test-waiter-glob tụt 16/16 → 15/16:
  W3 FAIL (waiter exit=0 dù fake G thiếu .done).
- **Nguyên nhân:** waiter kiểm .done ở CẢ đường docs thật
  (`docs/PHASE9_ROUND228_T4_LIMITS.md.done`) — T4-228 đã đóng 21:25Z nên
  đường đó tồn tại → t4=1 dù fake G thiếu .done. Lỗi cô lập của BẢN TEST,
  không phải lỗi waiter (waiter làm đúng thiết kế F-226-T8-8).
- **Sửa:** W3 dùng bản sao waiter với đường docs viết lại (sed) sang fake G
  (mẫu G3 của test-bootcheck-waiter). **Kiểm chứng: 16/16 ×2 lần chạy.**

## §6. Pre-checks — TẤT CẢ PASS (trên #175, trừ ghi chú scanner)

| Pre-check | Kết quả |
|---|---|
| `replay-1c-228t8.py` | C5.1 ĐẠT (V2 kích hoạt đúng @125 s, 0 FP trên log sạch) |
| `replay-f-fix-228t8.py` | V2+V4: **15/15 kẹt, FP 0** trên log sạch — ĐẠT |
| `replay-wallclock-228t8.py` | **V5 ĐẠT** (5/5 blind stall, 0 FP / 44 log) |
| `planb-b2-offline-228t8.py` | **8/8 như thiết kế** (5 TRIGGER @125 s + 3 OK) |
| `selfcheck-postboot-228t8.sh` (#175, 21:29Z) | lib 6/6 CÓ, GST plugin dir 269 .so, libgst\* 79, **gst-inspect-1.0 CÓ (1.624 plugin)**, dpkg 1.519 dòng, apt cache 175, lists 37; **gst-plugin-scanner: VẮNG** (xem §8 — F-192-T8-3) |
| Chrome headless probe (chromium-1254) | exit 0, `<html><head></head><body></body></html>` — CẦN `--no-sandbox` |
| Fixture rebuild (sau gate, #175) | md5 khớp đợt 125 cả 4 file: hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549` |

## §7. Harness — 2/6 hoàn tất trên #175 + 86n2 dở (reboot) + Chromium chưa chạy

Driver `run-webkit-228t8.sh`: CHECK-FRESH-OK + BOOT-CHECK-OK #175 lúc 21:31:04Z;
gate-check PASS trước chạy. Lock vite `t8-round228` sạch suốt lượt trên #175.

| Pha | Exit | Kết quả |
|---|---|---|
| WebKit 84l10 (21:31:07–21:32:38Z) | 0 | KHÔNG FAIL — W1-lần1/2/3 PASS (delta +1/+1/+1, sync 1,9/1,9/1,3 s); W2 PASS (playhead 4,033→28,9, tới cuối=30, restart Δ=0, errors=0); **E4 PASS** (tới cuối=true, ended=true, ct cuối=4, errors=0) |
| WebKit 85m4 (21:32:54–21:35:59Z) | 0 | KHÔNG FAIL — P1/P2/P3/P4×3/P5 PASS (P3 PASS 21:34:35Z; P4-lần1 sync 16,1 s, P4-lần2 3,6 s, P4-lần3 2,9 s; P5 PASS) |
| WebKit 86n2-hb128 (21:36:14Z–reboot) | — (giết giữa pha) | **DỞ ở P6-wait (60/90 s)** — P1 PASS 21:36:49Z, P2 PASS, P3 PASS, P5 PASS; report `ok=false`, finished 21:39:35Z (page closed); KHÔNG có exit code — pha không tính hoàn tất |
| Chromium 84l10 / 85m4 / 86n2 | — (chưa chạy) | Reboot giết driver trước khi tới pha đối chứng |

- **GST warning "External plugin loader failed": 0× trong cả 3 pha WebKit
  đợt 228** (84l10 + 85m4 + 86n2-dở) — và không pha nào kẹt (xem §8:
  nâng tổng số pha WebKit không kẹt KHÔNG có warning lên 11).
- Lock vite stale sau reboot (thread `t8-round228`, pid 55479 đã chết,
  tuổi 3.474 s lúc 22:34Z) — T8 tự nhả 22:34:37Z (giữ 3.503 s); lock TRỐNG sau đó.
  Lock script có stale-recovery (aging 600 s) nên các luồng khác không bị chặn.

## §8. ĐIỀU TRA SÂU KẸT #36 — F-227-T8-1 (kết luận + đính chính + giới hạn)

### §8.1 Diễn biến kẹt #36 (đọc lại từ đĩa đợt 227 — bằng chứng mới in đậm)

- Setup W1 xong 09:54:54Z; W1-lần1/2/3 PASS (09:54:59–09:55:09Z).
  W2: `setPlayhead(0)` + play → **mẫu đầu tiên đã đóng băng**
  (HB128 elapsed=5 s: n=11, playhead=0,233, ct=0,234, paused=false,
  seeking=false, playing=true). **173/173 dòng HB128 đều n=11,
  playhead=0,233, ct=0,234** — KHÔNG có evaluate thành công nào sau mẫu
  thứ 11 (~09:55:11–16Z). V2 TRIGGER @125 s (09:57:16.227Z, via=f, span 120 s,
  run_len=25) + diag-stall live ×2 (09:57:21Z, 10:01:23Z). Timeout 900 s →
  exit=124 10:09:46Z.
- **WATCHDOG-137 ×3 trong log 84l10 (T8-227 §6 KHÔNG nhắc tới):**
  09:56:14Z "evaluate im lang >60s tai runEngine:477" + diag xong;
  **09:56:44Z "probe runEngine:477: probe-1+1 TIMEOUT 30s
  (kenh evaluate ket cung / page JS chet)"** — kênh evaluate đã kẹt cứng
  trong lúc probe. Đây là cùng chữ ký với #28 (cũng 3 dòng WATCHDOG-137
  trong log 84l10 đợt 192).

### §8.2 ĐÍNH CHÍNH kết luận đợt 227 §6 — "evaluate sống, media chết" là SAI

- T8-227 §6 viết "#36 là V2 (HB128 chảy đều 5 s/lần, playhead đóng băng —
  evaluate sống, media chết)". **SAI ở vế đầu:** HB128 là timer phía Node
  (driver) in lại mẫu cuối đã biết mỗi 5 s — nó chảy chỉ chứng tỏ TIẾN
  TRÌNH NODE còn sống, KHÔNG chứng tỏ `page.evaluate` còn sống. Bằng chứng
  trực tiếp ngược lại: probe 1+1 TIMEOUT 09:56:44Z + không mẫu mới nào sau
  n=11 → **kênh evaluate chết từ ~09:55:14Z, cùng lúc media đóng băng.**
- **#36 và #28 là CÙNG chế độ hỏng H3** (media đóng băng + kênh evaluate chết),
  chỉ khác ĐIỂM đóng băng trong W2: #28 kẹt ở evaluate setup-W2 (0 mẫu,
  phát hiện qua V4/mù + watchdog), #36 kẹt ~5 s sau khi sampleFor bắt đầu
  (11 mẫu, phát hiện qua V2). Khác lớp phát hiện ở đây là HỆ QUẢ của điểm
  đóng băng tương đối với lúc heartbeat bắt đầu, không phải hai cơ chế hỏng
  khác nhau. **Số đếm #36 mới (35 → 36) đã duyệt ở đợt 227 VẪN ĐỨNG** theo
  tiền lệ (khác lớp phát hiện → kẹt mới), nhưng hồ sơ phải ghi đúng: hai kẹt
  là "anh em gần", không phải hai họ khác nhau như 227 §6 mô tả.
- **#36 so với #33:** cùng call-site resetPlayhead0 (`setPlayhead(0)`) +
  cùng lớp phát hiện V2, khác pha (84l10 vs 86n2) + khác chữ ký GST warning
  (có ở #36, không ở #33) → verdict mới đứng trên khác pha + chữ ký trigger,
  không đứng trên lớp phát hiện. (Tiền lệ #33/#179 chỉ xét khác lớp.)

### §8.3 Chữ ký GST "External plugin loader failed" — liên hệ mạnh với kẹt, chưa đủ kết luận nhân quả

- Warning xuất hiện **09:54:43.911Z** (MiniBrowser khởi động, 11 s sau khi
  pha bắt đầu, TRƯỚC setup W1 09:54:54Z) trong log pha kẹt #36; **1× trong
  log pha kẹt #28** (đợt 192, 16:31:57Z lúc pha kẹt khởi động).
- **0× trong mọi pha WebKit KHÔNG kẹt đã kiểm:** 225×3, 226×3, 227×2 (85m4,
  86n2), 228×3 (84l10, 85m4, 86n2-dở) = **11 pha**; 0× trong log O8 WebKit
  đợt 227; 0× trong log Chromium (không dùng GStreamer); **0× trong log
  pha kẹt #33** (đợt 204) — ngoại lệ duy nhất trong nhóm kẹt.
- Hiện trạng scanner: `gst-plugin-scanner` **VẮNG** ở vị trí chuẩn
  (`which` không thấy; `/usr/lib/x86_64-linux-gnu/gstreamer-1.0/` không có);
  chỉ tồn tại ở đường lồng nhau trong debroot
  (`…/gstreamer1.0/gstreamer-1.0/gst-plugin-scanner`); driver KHÔNG set
  `GST_PLUGIN_SCANNER`. Selfcheck #175 (21:29Z): scanner VẮNG, gst-inspect CÓ.
- **Vì sao chưa kết luận nhân quả:** W1 vẫn decode bình thường SAU warning
  (3 lần restartEndedVideo PASS, playhead tiến 0,7→2,4 s) — warning không
  ngăn decode ngay; đóng băng chỉ bắt đầu sau seek `setPlayhead(0)` ở W2.
  Warning là marker trạng thái GStreamer suy giảm lúc khởi động pha (có thể
  do registry rescan bị kích hoạt — như đợt 192 có host-side cài gói đua
  với pha chạy), không phải cơ chế trực tiếp của đóng băng sau seek.
- **H1 "RAM tuyệt đối thấp gây kẹt": TIẾP TỤC BÁC BỎ.** Lúc đóng băng bắt đầu
  avail 726→716 MB (09:55:07–37Z); avail min 241 MB lúc 10:08:37Z là 13 phút
  SAU khi kẹt bắt đầu (RAM suy giảm THEO SAU kẹt, không phải trước).
  Balloon tăng 5,46→6,17 GB trong lúc kẹt — tương quan với host ballooning,
  không kết luận nhân quả.
- **Diag live:** vite HTTP 200 lúc live (09:57, 10:01), 000 lúc timeout;
  WebKitWebProcess RSS 275→212 MB, MiniBrowser 204→170 MB giữa 2 lần diag
  (giảm trong lúc đóng băng — ghi nhận, chưa giải thích). dmesg EPERM +
  journalctl-k "-- No entries --" → không có bằng chứng kernel-side.

### §8.4 Kết luận + hướng sửa (đề xuất cho parent/T10 — T8-228 KHÔNG sửa driver đo)

1. **Pre-phase check scanner (F-192-T8-3, chưa làm):** trước pha WebKit đầu
   tiên, kiểm `gst-plugin-scanner` + `gst-inspect-1.0` CÓ/KHÔNG; nếu scanner
   vắng thì set `GST_PLUGIN_SCANNER` trỏ tới scanner trong debroot rồi mới
   chạy pha (cần sửa đường lồng nhau `gstreamer1.0/gstreamer-1.0`).
2. **Theo dõi warning:** ghi nhận warning có/không ở MỖI pha WebKit từ 229
   (đã có dữ kiện 228: 0×/3 pha, 0 kẹt) — nếu warning xuất hiện ở pha KHÔNG
   kẹt thì liên hệ yếu đi; nếu chỉ xuất hiện ở pha kẹt thì cân nhắc nâng
   thành gate (dừng pha khi warning xuất hiện lúc khởi động).
3. **W2 seek-watchdog (đề xuất, không làm đợt này):** nếu playhead không tiến
   trong N s sau `setPlayhead(0)` thì log + capture `GST_DEBUG` — cần dữ kiện
   pipeline-level mà HB128 hiện tại không có.
4. **Định nghĩa chuỗi "không tái diễn #36":** không có V2 freeze ở
   84l10-W2-`setPlayhead(0)` trong một pha hoàn chỉnh. Đợt 228: **lần 1**
   (W2 PASS trên #175, caveat boot đã chết — xem §0).

## §9. Chuỗi + B1/B2/V5/E4 — ĐỀ XUẤT (chờ T10/parent phán)

| Chuỗi | Vào đợt 228 | Sau đợt 228 | Ghi chú |
|---|---|---|---|
| Harness 6/6 | 0 | **0 (GIỮ)** | Không hoàn thành (2/6 + 1 dở + 3 chưa chạy) — không phạt thêm, đã 0 |
| 84l10 | 0 | **1 (đề xuất)** | Pha hoàn chỉnh exit=0 trên #175 (tiền lệ 204: pha PASS tính chuỗi dù harness 5/6) |
| 86n2-P1 | 44 | **45 (đề xuất, caveat)** | P1 PASS 21:36:49Z trên #175; pha dở ở P6-wait (reboot), không exit code |
| B1 (harness live) | 0 | **0 (GIỮ)** | Đợt không sạch (dở dang); 0 trigger trong pha hoàn tất không tính chuỗi sạch |
| B2 (harness live) | 0 | **0 (GIỮ)** | Như B1 |
| E4 (WebKit 84l10 W1-lần1 sync) | 15/15 | **16/16 (đề xuất)** | E4 PASS trong log pha hoàn chỉnh (khác 227: lần này CÓ dòng E4 PASS) |
| O8 | 3/3 | **3/3 (GIỮ)** | Không chạy đợt này — không dữ kiện mới |
| V5 LIVE | 15/15 | **15/15 (GIỮ, đề xuất)** | Pre-check V5 ĐẠT; không kẹt live nào cần V5 bắt trong pha hoàn tất |
| Kẹt mới cumulative | 36 | **36 (GIỮ)** | Không kẹt mới đợt này |
| Kẹt #36 không tái diễn | 0 lần | **1 lần (đề xuất, caveat)** | W2 84l10 PASS trên #175; chưa xác nhận lại trên boot sống #176 |
| Kẹt #35 không tái hiện | 10 lần | **11 lần (đề xuất)** | 85m4 P3 PASS 21:34:35Z trên #175 |
| RAM min (chính thức, T9) | 837.464 kB (đợt 225) | **Không có số mới** | T9-228 CHƯA ĐÓNG lúc T8 đóng cờ; kỷ lục 169.860 kB đợt 210 vẫn CHƯA QUYẾT |

## §10. Cross-read: các luồng khác đợt 228 (chỉ từ LIMITS đã đóng — không dùng làm nguồn quyết cho số của T8)

| Luồng | LIMITS (size / md5) | Verdict chính |
|---|---|---|
| T4 | 44.289 B / (xem LIMITS) | **ĐẠT — yên #95 1/1 (attempt2).** 2 đợt hợp lệ liên tiếp (#94 + #95); chuỗi 0 lượt hợp lệ GIỮ 0. att1 wedged 4/20 exit 3; att2 median 48,0 ms, LOP B ĐẠT 5/5. P3' 61 → 62; median chain n 56 → 57, mean 47,9732 → 47,9737; lag5 0 event att2 (chuỗi 0 event MỚI = 1). Đo HOÀN TOÀN trên #175, không reboot trong lúc đo. .done ở `docs/` (0 B, 21:25Z) — lại đường thứ 3 (xem F-226-T8-8). |
| T56 | 24.505 B / (xem LIMITS) | **CHẤP NHẬN.** Watcher-228 chạy, POSTBOOT #175 PASS 21:11:32Z (poll=0, replay-day-du), prune 99 XONG 1 phần, "REDO sau reboot TRIỂN KHAI XONG" (cơ chế — nhưng T56 ĐÓNG 21:29:33Z, TRƯỚC reboot 21:38:58Z; watcher chết theo reboot; POSTBOOT #176 KHÔNG TỒN TẠI). |
| T01 | (xem LIMITS khi có) | GAP §156 append (boot #174/#175 đề xuất; đính chính #173 sống 201.998 s, không phải 7.209 s; §155 "đợt 228 mở trên btime 1796319143" ĐÃ LỖI THỜI — đợt thực mở trên #175). |
| P1/P2/P3/P4/T2/T5/T7/T9 | CHƯA ĐÓNG lúc T8 đóng cờ | Chưa đọc được — xem LIMITS các luồng khi có. |

**FULL PASS đợt 228: KHÔNG** (chân harness không hoàn thành ✗; chân yên ĐẠT ✓).

## §11. Tuân thủ luật W1 / DECODE + xử lý reboot (tự báo đầy đủ)

- T8 KHÔNG vi phạm W1/DECODE trong đợt này (theo hiểu của T8; chờ parent/T10 phán).
- Mọi lần ghi file của T8 đều khi marker vắng, kiểm gate 2 lần trước MỌI lần
  chạy driver (gate-check log: pre-test 20:45:14Z, pre-selfcheck 20:48:08Z FAIL
  đúng luật — DECODE hiện nên KHÔNG chạy selfcheck/chrome; pre-test2 21:28:52Z,
  pre-selfcheck2 21:29:03Z, chrome-probe2/3, fixture-rebuild 21:30:17Z,
  harness-run1 21:31:04Z, retest-176 21:45:53Z — toàn PASS 2/2 khi marker vắng).
- Trong cửa DECODE 20:48–21:28Z, T8 CHỈ ĐỌC (điều tra #36 từ log đợt 227),
  không ghi file nào; waiter phiên 1 giữ buffer đúng luật (log flush chỉ khi
  marker vắng; START line ra stdout qua redirect nohup đã mở trước marker).
- Sau reboot: cập nhật driver/waiter/test sang boot #176 TRƯỚC khi chạy lại
  bất kỳ driver nào (BOOT-CHECK trong driver chặn chạy mù — đã test lại
  13/13 + 16/16×2 + 30/30 trên #176). KHÔNG chạy lại harness khi chưa có
  POSTBOOT #176 — đúng luật gate (T4 .done + POSTBOOT), dù còn thời gian
  tới hạn cứng. T8 KHÔNG tự chứng nhận boot thay T56.
- Trong cửa W1a/W1b của T4 (21:02–21:10Z, trên #175), T8 KHÔNG ghi file nào
  (đang chờ waiter), không chạy driver nào.
- Không ghi nào của T8 chạm vào probe/vite/media của luồng khác trong cửa đo
  của họ. Lock vite stale của chính T8 đã tự nhả (22:34:37Z).
- Ghi chú: lần chạy test-fail-loud đầu tiên 27/28 (F-228-T8-1) và lần chạy
  test-waiter-glob đầu sau đổi boot 15/16 (F-228-T8-3) — cả hai đã sửa +
  kiểm chứng lại (xem §3, §5); không giấu lần chạy lỗi.

## §12. Nợ sang đợt 229 (cho T8-229 / T56-229 / parent)

- **F-227-T8-1: ĐÃ TRẢ PHẦN ĐIỀU TRA (xem §8) + thêm nợ mới:** pre-phase check
  scanner + `GST_PLUGIN_SCANNER` (đề xuất §8.4.1, thuộc T8-229 hoặc luồng
  sở hữu driver); theo dõi warning mỗi pha WebKit từ 229 (§8.4.2).
- **F-228-T8-1 / F-228-T8-2 / F-228-T8-3: ĐÃ TRẢ** (xem §3–§5).
- **F-226-T8-9: VẪN MỞ (nặng thêm):** POSTBOOT #176 KHÔNG CÓ vì T56-228 đóng
  trước reboot và watcher chết theo reboot — không có cơ chế REDO tự động
  sau reboot khi T56 đã đóng. Nợ quy trình cho parent: REDO phải thuộc
  watcher còn sống qua reboot hoặc một luồng trực (coordinator/T56-229 spawn
  lại), không thể trông chờ T56 của đợt đã đóng.
- **POSTBOOT #176:** chưa tồn tại lúc T8 đóng cờ (22:41Z). T01-229 survey
  #176 + xác nhận số hiệu #175/#176 thuộc parent lúc đóng 228/229.
  Boot #176 (btime 1796333938 = 21:38:58Z, boot_id
  `ff7da2af-0b2e-4404-8a95-29fecaa5324a`) CHƯA XÁC NHẬN chính thức.
- **Harness đợt 229 chạy lại từ đầu trên boot sống** (không kế thừa pha #175 —
  các pha #175 chỉ là bằng chứng phụ cho chuỗi, xem §9); fixture /tmp phải
  rebuild lại sau mỗi reboot (đã mất theo reboot #176).
- **Chuỗi sang đợt 229 (đề xuất, chờ T10/parent phán):** harness 6/6 0; 84l10 1;
  86n2-P1 45 (caveat); B1 0; B2 0; E4 16/16; O8 3/3; V5 LIVE 15/15; kẹt cộng
  dồn 36; #36 không tái diễn 1 (caveat); #35 không tái hiện 11 lần.

## §13. Nguồn + nhật ký kiểm md5 (kiểm trước MỌI lần ghi — luật đứng sau sóng lật)

| Nguồn | Kỳ vọng (brief + cập nhật §156) | Kiểm 20:38Z | Kiểm 20:43Z | Kiểm 21:26Z | Kiểm cuối 22:34Z |
|---|---|---|---|---|---|
| aggregate-227 (BẢN PARENT) | 105.561 B / `c2ec0f08` | KHỚP | KHỚP | KHỚP | **KHỚP** |
| GAP (pre-§156) | 1.549.162 B / `48ef7da2` / 2.919 dòng | KHỚP | KHỚP | — | — |
| GAP (§156 append hợp pháp) | 1.555.669 B / `6eb7fcdfe0a…` / 2.926 dòng | — | — | KHỚP | **KHỚP** |

- GAP §156 là append HỢP PHÁP của T01-228 (20:49:54Z): xác minh byte-exact
  (1.549.162 byte đầu md5 = `48ef7da2`; tăng +6.507 B / +7 dòng; đuôi là
  §156: boot #174/#175 đề xuất + đính chính #173 + trạng thái mở đợt 228).
  Điều phối/brief đã báo trước §156 do T01-228 append — khớp.
- Boot #175 đề xuất: btime 1796330077 = 20:34:37Z, boot_id
  `19114ccf-6283-4c84-9e4b-0c588eb6c2c6` — sống 3.861 s (20:34:37 → 21:38:58Z),
  CHƯA XÁC NHẬN chính thức (thuộc parent lúc đóng 228/229).
  Boot #176 (đề xuất T01-228 — T8 dùng số hiệu này theo §156, chờ parent quyết):
  btime 1796333938 = 21:38:58Z, boot_id
  `ff7da2af-0b2e-4404-8a95-29fecaa5324a` — CHƯA XÁC NHẬN chính thức.
  ĐÍNH CHÍNH brief mở đợt: brief ghi boot hiện tại btime 1796330077 (đúng lúc
  mở) nhưng §155 "đợt 228 mở trên boot mới (btime 1796319143)" ĐÃ LỖI THỜI
  (T01-228 §156) — #174 (btime 1796319143) chỉ sống 10.934 s và chết 74 s
  trước giờ mở đợt.
- (q) kỳ vọng GIỮ NGUYÊN như brief: T10-227 trước 263 → sau 264;
  điều phối-227 = 265; parent-227 trước 265 → sau 266; parent-227 = 267th
  match (theo MEMORY/aggregate-227 bản parent — T8 không viết §14.2-228,
  số này để parent/T10 xác nhận).
- T8 KHÔNG sửa aggregate-227, KHÔNG sửa MEMORY.md, KHÔNG viết §14.2-228.
  KHÔNG push GitHub, KHÔNG release/tag.

## §14. Giao phẩm + xác minh

- LIMITS này: `docs/PHASE9_ROUND228_T8_LIMITS.md` (+ `.done` 0 B cạnh LIMITS,
  bản sao trong `hidden_files/round228-t8/` + `goals/.../hidden_files/round228-t8/`).
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round228-t8.txt`
  (NUL-delimited, chỉ file text, KHÔNG binary — png loại khỏi batch,
  **68 entry**).
- Script + test (trong `hidden_files/round228-t8/`): `check-fresh-228t8.py`,
  `run-webkit-228t8.sh`, `run-chromium-228t8.sh` (cả hai FAIL LOUD + BOOT-CHECK
  #176), `o8-driver-228t8.sh` (BOOT-CHECK #176, CHƯA CHẠY đợt này),
  `wait-gate-228t8.sh` (3 đường .done + boot từ env `T8_EXPECT_BOOT_PREFIX`),
  `gate-check-228t8.sh`, `replay-1c-228t8.py`, `replay-f-fix-228t8.py`,
  `replay-wallclock-228t8.py`, `planb-b2-offline-228t8.py`,
  `selfcheck-postboot-228t8.sh`, `diag-stall-228t8.sh`,
  `rebuild-fixtures-228t8.sh`, `o8-s1-probe-228t8.mjs`,
  `launch-test-webkit-228t8.mjs`, `extract-228t8.py`,
  `test-fail-loud-228t8.sh` (30/30 PASS — gồm fix F-228-T8-1 + F-228-T8-2),
  `test-bootcheck-waiter-228t8.sh` (13/13 PASS),
  `test-waiter-glob-228t8.sh` (16/16 PASS — gồm fix F-227-T8-2 + F-228-T8-3),
  log smoke + report JSON l10/m4/n2 + note T56 (xem paths).
- Note điều phối: `goals/capcut-clone-video-editor/hidden_files/round228-t8-note-to-t56.md`
  (1.196 B — ngoài repo-1, không nằm trong paths).
- Bằng chứng harness dở dang trên #175: `smoke/run-webkit-summary.txt`
  (84l10 exit=0 + 85m4 exit=0 + 86n2 acquire, không có ALL DONE),
  `smoke/attempt1/run-webkit-84l10.log` + `run-webkit-85m4.log`,
  `l10-scratch/l10-run.log` + `l10-webkit-loop-w1-report.json`,
  `m4-scratch/m4-run.log` + `m4-webkit-w7-report.json`,
  `n2-hb128-scratch/n2-run.log` + `n2-webkit-w7-report.json` (ok=false).

— T8-228, đóng cờ 22:41Z 03/12/2026.
