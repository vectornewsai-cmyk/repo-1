# PHASE9 ROUND 268 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — O8 0/3 run pass (cả 3 exit=2, cùng 3 FAIL S2/S3, đã đối chiếu T56: giống hệt).** Harness 5 pha hoàn chỉnh trên boot #246 (run 3, 5/5 ec=0); O8 chạy trên boot #247 (run 4 harness FAIL khởi động do :199, O8 gate qua POSTBOOT T56).
> Đợt mở 17:35:51Z 09/12/2026 (00:35:51 +07 10/12); hạn cứng 20:35:51Z (03:35:51 +07 10/12). Đợt 267 bị cron bỏ qua (lock round-in-progress.md từ đợt main-chat v4 UI); không có docs/kit đợt 267.

## §1. Verdict — ĐO MỚI 268 (parent quyết FINAL ở §14.2-268)

- **Harness 5 pha (run 3, boot #246): 5/5 KHÔNG FAIL** — webkit 84l10 ec=0 (E4 PASS), webkit 85m4 ec=0 (P5 5 mẫu ~1,0 s), chromium 84l10 ec=0 (E4 PASS), chromium 85m4 ec=0 (P5 0 mẫu), chromium 86n2 ec=0 (P6 KHÔNG-KẸT, 0 restart). ALL DONE 19:49:20Z, DRIVER-EXIT=0, phase-gate 17 kiểm / 0 hold / 0 mid-window.
- **CAVEAT — run 2 (boot #245, chưa hoàn chỉnh, bị reboot #65 giết giữa chromium 85m4): webkit 84l10 E4 FAIL** (exit=1; playhead kẹt ~2,0–2,4 s trong 25 s lấy mẫu) trên CÙNG bundle QY2RDq0S mà run 3 PASS. Không giấu: xem §5.0. Đề xuất chuỗi 84l10-clean theo run hoàn chỉnh (run 3); parent quyết FINAL.
- **O8 — 0/3 run pass (KHÔNG FULL PASS), lỗi thật ở sản phẩm (không phải teardown artifact):** cả 3 run trên #247 đều exit=2, 7/10 bước đã chạy, cùng 3 FAIL (S2 TrackPanel không hiện khi chọn clip video; S3 nút "Bật mask" không đo được rect; S3 hình học mask không thấy nhãn Tâm ngang/Rộng/Cao) rồi dừng ở S8 (setInputFiles timeout 30 s — không có `.track-panel input[type='file']` vì TrackPanel vắng). Probe S1 exit=0 (S1 ok=true) — lỗi KHÔNG ở S1. T56-268 đo độc lập trên cùng boot + bundle: **giống hệt 7/10, cùng 3 FAIL, 2/2/2** (xem §4/§6). Đây là hồi quy thật của vòng v4 UI (xem F-268-T8-4, §14).
- **Đề xuất chuỗi (parent quyết):** 84l10-clean **3 → 4** (theo run hoàn chỉnh run 3; caveat run 2 ở §5.0); 86n2-clean **11 → 12** (cr 86n2 P6 KHÔNG-KẸT run 3); stall 85m4 **sạch đợt thứ 13** (wk P5 5 mẫu + cr P5 0 mẫu run 3); O8 **GIỮ 13** (0/3 run pass; chưa có tiền lệ đếm đợt att1 FAIL là FULL PASS).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-266 (aggregate-266 107.942 B / `85af5269`)

- Đợt 266 = ĐỢT SẠCH #47; r266 = 14/32/32/29; 204–266 = 804/3.292/3.088/3.044. O8 GIỮ 13 (T8 chỉ 1/3 trên #240; T56 đo FULL PASS 21/21×3 trên #240 — chuỗi theo owner, quy tắc (m)-264/265). 84l10-clean 2 → 3; 86n2-clean 10 → 11; stall 85m4 sạch đợt thứ 12.
- Đợt 266 O8 tham chiếu: wk att1 exit=2 (S8 setInputFiles timeout, lần đầu S8 fail, navigate race; 19/19 S0–S7 PASS), att2 exit=1 (20/21, FAIL duy nhất E0 WebSocket HMR ws://127.0.0.1:5560/ refused ×3, teardown artifact), Chromium 21/21 PASS.

## §3. Boot — 6 boot trong đợt (kiểm trực tiếp /proc/sys/kernel/random/boot_id + /proc/stat btime)

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | Chết (reboot) | T8 đo gì |
|---|---|---|---|---|---|
| #242 | b062a815 | 17:35:06 | 1.040 s = 17m20s | #62 17:52:26Z | harness run 1 (chết theo boot, 0 pha) |
| #243 | eece0fe8 | 17:52:26 | 1.968 s = 32m48s | #63 18:25:14Z | không đo (chờ GO suốt) |
| #244 | e2b6becf | 18:25:14 | 668 s = 11m08s | #64 18:36:22Z | không đo (chờ GO suốt) |
| #245 | b7c32f06 | 18:36:22 | 3.001 s = 50m01s | #65 19:26:23Z | harness run 2 (3/5 pha; wk E4 FAIL) |
| #246 | 71f03a97 | 19:26:23 | 1.078 s = 17m58s | #66 19:54:41Z | harness run 3 (5/5, HOÀN CHỈNH) + O8 att1 (chết theo boot) |
| #247 | 9018aeb3 | 19:54:41 | đang sống (kiểm 20:02:58Z) | — | harness run 4 (FAIL lúc khởi động, §5.0) + O8 chạy lại (pending, §6.0) |

- Reboot #61 ~45 s TRƯỚC khi đợt mở (boot #242 mở 17:35:06Z, đợt mở 17:35:51Z).
- **Sai số đánh số boot:** T56-268 gọi boot 71f03a97 là "#245" trong nháp của họ (xem §4); T8 gọi là #246 theo đếm reboot #61–#65. P3 cũng gọi lần restart của họ trên b7c32f06 là BOOT_NUM=245. **Neo theo boot_id + btime, không theo số thứ tự.** T10/parent phán số chuẩn.
- /tmp bị wipe sau MỖI reboot (fixture rebuild 5 lần: 17:51Z, 18:30Z, 19:14Z, 19:29–19:31Z, 20:00–20:01Z). Lần rebuild thứ 5: ffmpeg hevc lần đầu bị truncate (moov atom not found, md5 5084ca2b) — encode lại thì đúng ba0c7c62 (xem §10.2). Script rebuild không có `set -e` nên ffmpeg lỗi vẫn exit 0 — ghi nhận cho T10 (F mới, xem §14).

## §4. Đối chiếu T56-268 — harness 5/5 trên #247; O8 0/3, GIỐNG HỆT T8 (cùng 3 FAIL, cùng boot + bundle)

- **T56 harness 5 pha trên #247: 5/5 ec=0 (HOÀN CHỈNH, độc lập).** Bắt đầu 20:01:09Z (`timeout 900`), **ALL DONE 20:13:23Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`** — khớp dạng run 3 của T8 trên #246. T56 chạy trước T8 (chiếm :199 lúc 20:01Z; run 4 của T8 FAIL khởi động vì vậy — xem §5.0). Kết quả chi tiết chờ T56 nộp LIMITS.
- **T56 O8 cross-check trên #247: 0/3 run pass — GIỐNG HỆT T8.** Attempt trước trên #246 (19:30:10–19:33:10Z) bị timeout 180 s của chính T56 giết (rc=124) trong lúc gate poll — KHÔNG attempt nào chạy. Chạy lại trên #247 sau harness: **O8 DONE 20:16:59Z, webkit1=2 webkit2=2 chromium=2; att1 7/10, att2 7/10, chromium 7/10 — cùng 3 FAIL (S2 TrackPanel, S3 Bật mask, S3 hình học mask) + cùng harness error S8 setInputFiles timeout** (chromium: "không thấy input file của TrackPanel"). Hai luồng đo độc lập, cùng boot #247 + bundle QY2RDq0S, kết quả đồng nhất 6/6 run — lỗi là thật ở sản phẩm (xem F-268-T8-4, §14).
- **T56 POSTBOOT cho #247: CÓ — `POSTBOOT_PASS-9018aeb3`** (trong `round268-t56/`; gate O8 của T8 dùng chính file này, route (i) — xem §6.0). Ngoài ra poll0 (t5, 20:05:15Z) + poll0/poll2 (t56, 20:14Z) đều `KET LUAN: DU DIEU KIEN`. Replay DONE 20:05:14Z (dpkg_lines=1569, gst_sys=269, cache=180, lists=37 — khớp số #242 lúc postboot).
- T56 suites (nháp của họ, đối chiếu chéo, không phải số của T8): fail-loud chạy lại 28 PASS / 1 FAIL (FAIL duy nhất T2 Xvfb :199 — DƯƠNG TÍNH GIẢ, :199 của T8 lúc đó); waiter-glob chạy lại lần 2: **21 PASS / 0 FAIL / 0 SKIP** (19:34:03Z, boot test=71f03a97); bootcheck-waiter 16/16 (19:21:12Z); o8gate-glob 9/9.
- T56 poll0 #246: CHUA DU (19:26:23Z, libs thiếu, GST thiếu, apt chưa xong). Không có POSTBOOT_PASS nào cho #245/#246 từ T56; chỉ có POSTBOOT_PASS-b062a815 (#242, 17:51Z) + POSTBOOT_PASS-9018aeb3 (#247, 20:14Z).

## §5. Harness 5 pha — run 3 HOÀN CHỈNH 5/5 trên #246; run 1 chết, run 2 dở + E4 FAIL, run 4 FAIL khởi động

### §5.0 Driver — bốn lần chạy (ghi nhận đầy đủ)

- **Run 1 (trên #242):** start 17:51:51Z, BOOT-CHECK-OK (#242), chết theo reboot #62 lúc 17:52:26Z, ~35 s vào webkit 84l10. Không đo được pha nào. Bằng chứng còn lại: exec log `~/workspace/agents/333fa30a-23d8-40f4-ac68-85f40bf79c5a/exec-logs/proc_76fafa46120b.log`. 0 F (chỉ ghi /tmp trong cửa S1/D1a; không flush kit).
- **Run 2 (trên #245):** start 19:16:19Z, BOOT-CHECK-OK (#245), bị reboot #65 giết 19:26:23Z giữa chromium 85m4. **3/5 pha xong; 2 pha không có bằng chứng.** JSON + run log giữ trong kit `smoke/attempt1/` (file `*-bootb7c32f06-*`). Phase-gate log + RAM log run 2 MẤT (chỉ flush cuối driver; /tmp bị wipe theo #65). Summary `smoke/run-webkit-summary.txt` còn tới hết chromium 84l10 (13.610 B, 133 dòng lúc đó); không có dòng ALL DONE. Xem §5.1–§5.3 (số run 2) + §5.4/§5.5 (không chạy).
- **Run 3 (trên #246):** start 19:31:36Z, BOOT-CHECK-OK (#246), CHECK-FRESH-OK, Xvfb :199 pid 6689, RAM sampler pgid 6686, Balloon lúc start 3.994.304 kB, MemAvailable 1.882 MB. **ALL DONE 19:49:20Z, DRIVER-EXIT=0: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** PHASE-GATE-TONG-KET: kiểm=17 hold=0 mid-window=0. Không live_diags ở pha nào (tất cả 0); không WATCHDOG-137. Vite lock nhả 19:49:20Z (giữ 270 s lần cuối). Summary live `smoke/run-webkit-summary.txt` — run 3 nối sau nội dung run 2, phân biệt bằng dòng `=== start … boot 71f03a97`.
- **Run 4 (trên #247):** start 20:03:10Z, BOOT-CHECK-OK (#247), **DRIVER-EXIT=1 ngay sau đó: Xvfb :199 đã bị T56 giữ** (pid 8712, start 20:01:10Z, parent là `run-webkit-268t56-5pha.sh` của T56 bắt đầu 20:01:09Z) — driver thử khởi động Xvfb riêng, `Fatal server error: Server is already active for display 199`, dừng ngay, KHÔNG chạy pha nào, KHÔNG khởi động vite. T8 không kill Xvfb của T56, không chạy đè. 0 pha, 0 F. Bằng chứng: exec log `proc_9a858a84b46d.log`.
- **CAVEAT run 2 vs run 3 (không giấu):** run 2 webkit E4 FAIL trên #245, run 3 webkit E4 PASS trên #246 — CÙNG bundle QY2RDq0S. Nghi ngờ stall do tải (load5 lúc đó 6–9; W2 run 3 cũng chỉ chạy ~0,55×: 55 s cho video 30 s). Chuỗi 84l10-clean đề xuất theo run hoàn chỉnh (run 3) — tiền lệ đợt 266 (run 1 chết theo boot + run 2 hoàn chỉnh thì chuỗi theo run hoàn chỉnh). Parent quyết FINAL.

### §5.1 WebKit 84l10 — run 3 PASS (E4 PASS); run 2 FAIL (E4 FAIL)

- **Run 3 (19:33:13–19:36:24Z, exit=0):** W1 3/3 PASS (0→1, 1→2, 2→3; delta +1 mỗi lần); W2 PASS (playhead cuối=30, restart tự nhiên Δ=2, errors=0 — W2 mất ~55 s cho video 30 s, ~0,55×, máy tải nặng); **E4 PASS (tới cuối=true, playing cuối=false, restartEndedVideo 5→5, ct cuối=3,668, ended=false, errors=0)** — script verdict "KHÔNG FAIL". JSON `webkit-84l10-boot71f03a97-l10-webkit-loop-w1-report.json` 35.411 B, ok=True.
- **Run 2 (19:16–19:19Z, exit=1):** W1 3/3 PASS (0→1, 1→2, 2→3); W2 PASS (playhead 30, Δ=0); **E4 FAIL: tới cuối=false, playing=true, restartEndedVideo 3→3 sau 3 s, ct cuối=2,7, ended=false, errors=0** — playhead kẹt ~2,0–2,4 s trong 25 s lấy mẫu (seeking=true lúc 15 s). JSON `webkit-84l10-bootb7c32f06-...json` 28.243 B, ok=False. Log `run-webkit-84l10.log` 19:19Z.

### §5.2 WebKit 85m4 — run 3 PASS (P5 5 mẫu); run 2 PASS (P5 6 mẫu)

- **Run 3 (19:36:39–19:39:58Z, exit=0, live_diags=0):** P1 PASS (không restart dư), P2 PASS (reset 19:37:22.765Z, xong 1.792 ms), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1 cả ba; đồng bộ sau 4,7 s / 9,1 s / 10,0 s), **P5 PASS (không restart dư trong 40 s sau reset) — seek kẹt dài nhất 5 mẫu (~1,0 s)**, extraEvents=[]. JSON `webkit-85m4-boot71f03a97-m4-webkit-w7-report.json` 74.481 B, ok=True.
- **Run 2 (exit=0):** P1/P2/P3 PASS, P4 ×3 PASS (delta +1), **P5 PASS, longestFrozenSeek 6 mẫu (~1,2 s)**, extraEvents=[]. JSON 89.478 B, ok=True.

### §5.3 Chromium 84l10 — run 3 PASS (E4 PASS); run 2 PASS (E4 PASS)

- **Run 3 (19:40:15–19:41:39Z, exit=0):** W1-lần1 PASS — restartEndedVideo 0→2 (**delta=+2, gồm bắn lặp do ghi đè ended còn bật — artifact test**, xem §14; hạ-cánh-về-target=true); W1-lần2 PASS (2→3, +1); W1-lần3 PASS (4→5, +1; có 1 restart tự nhiên xen giữa); W2 PASS (playhead cuối=30, Δ=0, errors=0); **E4 PASS (tới cuối=true, playing cuối=false, restartEndedVideo 8→8 sau 3 s, ct cuối=3,933, ended=false, errors=0)**. JSON `chromium-84l10-boot71f03a97-...json` 44.197 B, ok=True.
- **Run 2 (exit=0):** W1 3/3 PASS (0→1, 2→3, 4→5 — restart tự nhiên xen giữa); W2 PASS (playhead 30, Δ=0); **E4 PASS (tới cuối=true, playing=false, restart 6→6, ct cuối=4, ended=true)**. JSON 41.469 B, ok=True.

### §5.4 Chromium 85m4 — run 3 PASS (P5 0 mẫu); run 2 KHÔNG CHẠY (bị #65 giết)

- **Run 3 (19:41:55–19:44:33Z, exit=0, live_diags=0):** P1 PASS, P2 PASS (reset 19:42:46.965Z, xong 596 ms), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1; đồng bộ sau 0,6 s / 1,2 s / 1,1 s; ct 1,465 / 1,614 / 2,414), **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[]. JSON `chromium-85m4-boot71f03a97-m4-webkit-w7-report.json` 149.792 B, ok=True.
- **Run 2:** bắt đầu 19:25:22Z, bị reboot #65 giết giữa pha — KHÔNG có bằng chứng.

### §5.5 Chromium 86n2 — run 3 PASS (P6 KHÔNG-KẸT) — BẰNG CHỨNG CỦA T8

- **Run 3 (19:44:50–19:49:19Z, exit=0, live_diags=0):** P1/P2/P3 PASS (chi tiết trong JSON), P4-lần1 PASS (delta +1, đồng bộ 0,5 s, ct=2,137), P4-lần2 PASS (**delta=+2**, đồng bộ 1,2 s, ct=1,286 — ghi nhận như quan sát, script verdict KHÔNG FAIL; cùng họ artifact bắn lặp như §5.3), P4-lần3 PASS (delta +1, đồng bộ 2,8 s, ct=4,181), P5 PASS (seek kẹt dài nhất 0 mẫu), **P6 KHÔNG-KẸT (element phát thường suốt 90 s chờ — 0 restart) — landed=null, extraEvents=[]**; trong 90 s chờ playhead=30, ct=30, paused=true, playing=false suốt; 10 s after-landing n=47/50, ct=30, playhead=30, seeking=false. JSON `chromium-86n2-hb128-boot71f03a97-n2-webkit-w7-report.json` 192.370 B, ok=True.
- **Run 2:** chưa chạy (bị #65 giết trước).

## §6. O8 — 0/3 run pass (exit=2 cả ba — lỗi thật TrackPanel/mask, v4 UI)

### §6.0 O8 — trạng thái + gate (cập nhật tới 20:05:50Z)

- **Attempt 1 trên #246: KHÔNG CÓ KẾT QUẢ (bị reboot #66 giết).** Driver start 19:52:08Z, BOOT-CHECK-OK (#246), lock acquire 19:52:09Z, **O8-GATE PASS poll 1 (19:52:09Z)** qua thay thế chuẩn — postboot=harness-6/6-on-boot (F-245-T8-1-standard: run 3 ALL DONE trên #246 + selfcheck #246 tồn tại), gst_so=269 (debroot), inspect=0, dpkg=2. WebKit att1 start 19:52:09Z; vite dev :5560 lên 19:52:14Z; bridge OK; webkit 27.2 launched 19:52:18Z. **Reboot #66 (19:54:41Z) giết driver giữa att1** — không exit code, không JSON, không kết quả từng bước. /tmp bị wipe (log O8 mất theo; chỉ còn exec log đã lưu `proc_b4597015400e.log`). 0 F (chỉ ghi /tmp; chưa flush kit).
- **Chạy lại trên #247: XONG — O8 DONE 20:19:56Z, webkit1=2 webkit2=2 chromium=2 (0/3 run pass).** Driver start 20:14:07Z, BOOT-CHECK-OK (#247); vite lock xếp hàng sau T56 (T56 đang chạy O8 của họ, giữ lock từ 20:13:58Z) — acquire được 20:17:00Z (ngay sau khi T56 nhả 20:16:59Z); **O8-GATE PASS poll 1 (20:17:00Z)** qua route (i) — `POSTBOOT_PASS-9018aeb3` của T56, gst_so=269, inspect=1624, dpkg=1569. PHASE-GATE-TONG-KET O8: kiểm=10 hold=0 mid-window=0. DRIVER-EXIT=0. Att1 20:17:01–20:18:01Z; probe S1 20:18:01–20:18:15Z; att2 20:18:15–20:19:13Z; chromium 20:19:13–20:19:56Z. Lock nhả sau DONE (vite sau release curl5560=000000 curl5554=000000).
- O8 driver: `o8-driver-268t8.sh` (đã re-baseline #247, bash -n OK); lock ticket `t8-round268`; WebKit port 5560 / debug 9658, Chromium port 5554 / debug 9656, displays :189 (wk) / :197 (cr); mỗi node run bọc `timeout 480`; fixture từ `round87-o8/headed` (o8-white-720p-6s.mp4, o8-ball-720p-6s.mp4, o8-track-35-65.json).
- T56 cross-check O8: KHÔNG CHẠY ĐƯỢC (xem §4) — không có số đối chiếu độc lập đợt này; parent/T10 phán.

### §6.1 O8 — giá trị đo (att1 vs att2, WebKit) — cả hai exit=2, 7/10, CÙNG 3 FAIL

- **WebKit att1: exit=2 (20:17:01–20:18:01Z), 7/10 bước đã chạy.** PASS: S0 setup (3 clip, project 1280x720), S1 tắt auto-proxy (checked=true → false, mouse click lần 2), S2 import clip W, S2 thêm clip W lên timeline (clipId=c_uw4c1ux, start=0, duration=6), S2 cô lập clip W, S2 chọn clip W trên timeline, S7 cô lập clip B. **FAIL: (1) S2 MaskPanel + TrackPanel đều hiện khi chọn clip video — `{"maskPanel":true,"trackPanel":false}`; (2) S3 bấm "Bật mask" qua UI — `click={"ok":false,"detail":"không đo được rect nút Bật mask"}`, mask=null; (3) S3 đặt hình học mask qua UI — `shape=true, cx/w/h đều {"ok":false,"detail":"không thấy nhãn Tâm ngang/Rộng/Cao"}`, mask=null.** Dừng ở S8: harness error `page.setInputFiles: Timeout 30000ms exceeded — waiting for locator('.track-panel input[type='file']')`. JSON `o8-webkit/o8w-clicktest-report-attempt1.json` 4.020 B (giữ riêng ngay sau att1).
- **WebKit att2: exit=2 (20:18:15–20:19:13Z), 7/10 — GIỐNG HỆT att1** (cùng 3 FAIL, cùng harness error S8). JSON `o8-webkit/o8w-clicktest-report-attempt2.json` 4.020 B. Tái hiện xác nhận: lỗi xác định (deterministic), không phải flake.
- **Chromium (đối chứng): exit=2 (20:19:13–20:19:56Z), 7/10 — GIỐNG HỆT WebKit** (cùng 3 FAIL S2/S3; S3 hình học ghi rõ ellipse, cx 35%, w/h 30%). harnessError: "không thấy input file của TrackPanel". JSON `o8-chromium/o8-clicktest-report-chromium.json` 4.750 B. Trang/proxy-toggle phía app không phải nguyên nhân (lỗi giống hệt trên cả hai engine).
- **Probe S1 (chỉ chạy khi att1 FAIL): exit=0 (20:18:01–20:18:15Z).** PROBE-143T8: s1 ok=true (Playwright mouse click, attempt 2, checkbox tại x=84 y=232, checked=false), pageErrs=[], storeAlive (3 clip, 2 media, playhead=0). **S1 khỏe — lỗi KHÔNG ở S1.** JSON `o8-probe/o8w-s1-probe.json` 3.796 B.
- Ghi chú đếm: mỗi run chỉ hoàn thành 10 bước rồi dừng ở S8 (S4–S6/S8/E0 không chạy) — khác đợt 266 (chạy đủ 21 bước). "7/10" là số bước đã chạy; "0/3 run pass" là verdict run. Không viết "7/21".

### §6.2 O8 — verdict (parent quyết): GIỮ 13, KHÔNG FULL PASS

- **Đề xuất: O8 GIỮ 13.** 0/3 run pass (att1 FAIL → không tự nâng thành FULL PASS; chưa có tiền lệ đếm đợt att1 FAIL là FULL PASS — quy tắc (m)-264/265). Chuỗi O8 vẫn GIỮ 13 sang đợt 269. Parent quyết FINAL.
- Lỗi là thật ở sản phẩm (không phải teardown artifact, không phải flake): 6/6 run (T8 3 + T56 3, hai engine, hai luồng độc lập) cho cùng 3 FAIL + cùng S8 timeout; probe S1 ok=true loại trừ S1. Gốc rễ (xem §6.3): TrackPanel không hiện khi chọn clip video trong UI v4 → mask UI không đo được → S8 không có input file để set.

### §6.3 O8 — att1 là gì (phân tích): TrackPanel vắng trong UI v4 → S8 timeout là hệ quả

- **S2 là điểm gãy đầu tiên:** chọn clip video trên timeline → MaskPanel hiện (`maskPanel:true`) nhưng **TrackPanel KHÔNG hiện** (`trackPanel:false`). Trong đợt 266 (bundle cũ), TrackPanel hiện bình thường (att2 20/21, chỉ FAIL E0 teardown). Bundle đổi sang QY2RDq0S (v4 UI) giữa đợt — src `preview.tsx` đổi md5 (35acf423 → 6b1aec47). T8 không phán dòng code nào gây ra — P1/T10 đối chiếu preview.tsx v4.
- **S3 là hệ quả:** nút "Bật mask" không đo được rect (mask panel có nhưng nút không render/đo được); nhãn Tâm ngang/Rộng/Cao vắng → không đặt được hình học mask. Cả hai FAIL đều ghi `mask=null`.
- **S8 là hệ quả cuối:** `page.setInputFiles` chờ 30 s locator `.track-panel input[type='file']` — input này nằm trong TrackPanel đã vắng từ S2. Timeout là đúng thiết kế (fail-closed), không phải navigate race như S8 đợt 266 (lần đó S8 fail 1 lần duy nhất, 19/19 bước trước đều PASS; lần này S2/S3 đã FAIL trước).
- **Khác biệt với E0 đợt 266:** đợt 266 att2 FAIL duy nhất E0 (WebSocket HMR refused ×3, teardown artifact — trang đã đóng). Đợt này KHÔNG có FAIL E0 nào (run dừng trước khi tới E0); mọi FAIL đều là fail thật ở UI sản phẩm.

## §7. Stall 85m4 + 86n2-clean — tổng hợp chuỗi (theo run hoàn chỉnh run 3)

- **Stall 85m4: SẠCH đợt thứ 13 (đề xuất).** Run 3: wk P5 5 mẫu (~1,0 s) + cr P5 0 mẫu — cả hai đều PASS, không restart dư. Run 2 (chưa hoàn chỉnh): wk P5 6 mẫu (~1,2 s) PASS; cr 85m4 không chạy. Không có stall thật nào trong đợt.
- **86n2-clean: 11 → 12 (đề xuất).** Run 3 cr 86n2 P6 KHÔNG-KẸT (0 restart trong 90 s chờ + 10 s after-landing; base=end=30).
- **84l10-clean: 3 → 4 (đề xuất, có caveat).** Run 3: wk E4 PASS + cr E4 PASS. Caveat run 2 wk E4 FAIL trên #245 (cùng bundle; nghi stall do tải) — run 2 chưa hoàn chỉnh (bị #65 giết), nên chuỗi tính theo run hoàn chỉnh; parent quyết FINAL.

## §8. Bundle — QY2RDq0S, ỔN ĐỊNH từ 17:48Z (đổi 2 lần trong đợt do vòng main-chat v4 UI)

- Dist bundle: `apps/web/dist/assets/index-QY2RDq0S.js` — md5 `7e086c23e9f85cb70736fa73ef5fdf9d`, 1.859.263 B, mtime 17:48Z. Trước đó index-Cc5lvLA9.js (md5 61bdfe57…, 1.859.254 B, mtime 16:35Z) lúc 17:42Z. CSS `index-Rl_qmClp.css` 96.110 B, mtime 17:48Z. P3 smoke + D1d đều chạy trên QY2RDq0S.
- Src md5 (kiểm 17:51Z + 17:55Z, không đổi): `apps/web/src/lib/stabilizePreview.ts` `0592855a929252f03928177423fa91d8`; `apps/web/src/preview.tsx` `6b1aec4701bd79513254b311eb5c920a`. **Cả hai ĐỔI so với đợt 266** (bd3506b5 / 35acf423) — thay đổi v4 UI. T8 KHÔNG phán src đổi do ai — T10 đối chiếu với P1-268.
- O8 script `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` md5 4994b4fc (17:51Z).

## §9. Postboot + selfcheck — kiểm trực tiếp (T8 tự chạy)

- **Selfcheck #242** (17:45:35Z, 928 B): 6/6 lib CÓ, gst-inspect 1624, plugin dir 269, libgst* 79, dpkg 1569, cache 180, lists 39, MemAvailable 3.127 MB, Balloon 2.932.988 kB.
- **Selfcheck #245** (19:14:21Z, 989 B): 6/6 lib THIEU, GST 0, dpkg 2 dòng, cache 0, lists 3 — replay mới bắt đầu; harness vẫn chạy được nhờ debroot.
- **Selfcheck #246** (19:30:15Z, 989 B): 6/6 lib THIEU, GST 0 (plugin dir 0, libgst* 0, gst-inspect VANG), dpkg 2, cache 0, lists 5, MemAvailable 1.057 MB, Balloon 5.151.588 kB — replay chưa xong; harness chạy nhờ debroot (269 .so).
- **Selfcheck #247** (20:02:58Z, 977 B): **6/6 lib CÓ**, plugin dir 269, libgst* 79, gst-inspect VANG (gstreamer1.0-tools chưa cài — lỗi phương pháp đo, xem F-186-T8-1), dpkg 1.449, cache 170, lists 37, MemAvailable 1.198 MB, Balloon 4.477.788 kB. T56 xác nhận REPLAY_DONE 20:05:14Z (dpkg 1569, cache 180, lists 37) + poll0 DU DIEU KIEN 20:05:15Z.
- POSTBOOT T56: chỉ có POSTBOOT_PASS-b062a815 (#242, 17:51Z). Không có POSTBOOT cho #245/#246/#247; gate O8 trên #246 dùng thay thế chuẩn (harness run 3), gate O8 trên #247 dùng route (iii) poll T56 (xem §6.0).
- Debroot `/home/hatch/workspace/tmp-q6r3-debroot/` nguyên vẹn (269 GST plugin, libs đủ) — WebKit chạy qua debroot (F-197-T8-1).

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit

- `test-bootcheck-waiter-268t8.sh`: **16/16 PASS** ba lần — trên #242 (17:46:48Z), #245 (19:15:37Z), #246 (19:31:28Z). Fake boot theo boot hiện tại mỗi lần (bài học T56-266).
- `test-o8gate-glob-268t8.sh`: **PASS=9 FAIL=0** ba lần (17:46:58Z, 19:15:44Z, 19:31:28Z). G3/G4 SKIP dùng glob `POSTBOOT_PASS*` (F-268-T8-1); G5/G5b kiểm glob + đồng nhất 2 danh sách driver (34 thư mục).
- `test-waiter-glob-268t8.sh`: **PASS=21 FAIL=0 SKIP=0** một lần, trên #242 (17:51:01Z, boot test=b062a815). CHƯA chạy lại trên #245/#246/#247 (không kịp sau các reboot; T56 chạy lại được 21/21 trên #246 lúc 19:34:03Z — xem §4, đối chiếu chéo).
- `test-fail-loud-268t8.sh`: **CHƯA CHẠY đợt này** (thứ tự đợt 266 là chạy sau O8; hết thời gian sau reboot #66 + xung đột :199). T56 chạy lại được 28 PASS / 1 FAIL (FAIL duy nhất T2 Xvfb :199 — DƯƠNG TÍNH GIẢ đã biết, xem §4) — chỉ để đối chiếu, không phải số của T8.

### §10.2 Kit — kiểm trước khi chạy driver (run 3 + run 4)

- Kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round268-t8/` dựng từ round266-t8 bằng `build-kit-268t8.sh` (chỉ copy script, không scratch/log/JSON; sed 266→268, boot #242; waiter deadline 14:35 → 20:35; O8 driver dir lists thêm round268-t56/t5, GIỮ round266-t56/t5/t56b theo F-245-T8-16; G3 SKIP fix F-268-T8-1).
- Patch boot-stamp sau mỗi reboot (chỉ chạy khi marker vắng + boot đúng): `/tmp/update-kit-245.sh` (chạy 19:13:40Z), `/tmp/update-kit-246.sh` (chạy 19:29:40Z), `/tmp/update-kit-247.sh` (chạy 20:01:52Z; sed full UUID + btime + short-form `boot71f03a97`→`boot9018aeb3`; bash -n OK cả 8 file; comment lịch sử boot #246 giữ nguyên). `/tmp/update-kit-243.sh`, `/tmp/update-kit-244.sh` lỗi thời, không chạy.
- Fixture rebuild 5 lần (script `rebuild-fixtures-268t8.sh`): hevc ba0c7c62, i7 f05daed8, h fbaa3d1a (×3 clip dir), g a1fb8549 — khớp kỳ vọng đợt 125 sau lần encode lại (xem §3). Lần rebuild thứ 5 (20:00Z): ffmpeg hevc lần đầu ra file truncate (md5 5084ca2b, `moov atom not found`) mà script vẫn exit 0 — encode lại 20:01Z thì đúng. Xem §14 (F mới).
- Vite lock: ticket `t8-round268` (run 2 để lại ticket stale pid 21484 port 5490, T56 dọn 19:30:13Z); run 3 acquire/release bình thường; O8 lock acquire 19:52:09Z trên #246.

### §10.3 RAM sampler trong harness (run 3; run 2 mất theo #65)

- `smoke/ram-268t8-webkit.log`: 36 mẫu (19:31:36–19:49:20Z). MemAvailable 395–3.356 MB; balloon 2.600.268–4.501.560 kB; load5 lúc cuối ~9,01 (P3/T4/T56 chạy nền; không ảnh hưởng verdict: mọi pha run 3 ec=0).
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness. Balloon lúc start run 3: 3.994.304 kB; lúc start run 4 (#247): 4.084.572 kB.

## §11. Tự kiểm DECODE — T8: 0 F (ghi nhận)

- DECODE-268 (P3) HOÀN THÀNH bình thường, GO 19:11:29Z: S1 [17:51:55Z, 17:57:12Z] (#242/#243; smoke att1 trên #242 FAIL exit=1 17:52:14Z "không bấm được nút phát xuôi", att2 trên #243 exit=0 17:57:12Z); D1a #242 (chết #62), D1b #243 (chết #63), D1c #244 (chết #64), D1d #245 (long OK 18:43:07Z, a OK 18:48:47Z, b OK 18:56:41Z, c OK 19:04:35Z, d OK 19:11:29Z — att1 exit=0 cả bốn). Marker vắng từ đó; không còn cửa DECODE nào nữa (P3 đã xong).
- Bẫy GO giả (bài học đợt này): 17:57:24Z waiter đầu thấy marker sạch trong khoảng S1→D1 (smoke xong 17:57:12Z → D1 bắt đầu 17:57:34Z, hở 22 s) và báo GO; marker xuất hiện lại 17:57:34Z. Mọi waiter sau yêu cầu 2 lần poll sạch liên tiếp cách nhau ≥60 s. GO xác nhận 19:12:32Z (waiter v4, poll 34/35: 19:11:32Z + 19:12:32Z).
- T8: 0 F. Run 1 chạy trong cửa S1/D1a nhưng chỉ ghi /tmp, không flush kit. Run 2/3/4 chạy sau GO (marker vắng); phase-gate run 3: 17 kiểm / 0 hold / 0 mid-window. P3 driver trên #245 dùng bundle QY2RDq0S (dev-served). P3 'b' trên #243 chờ 900 s quiet load rồi chạy best-effort.
- Ghi chú clock-skew: log replay-watch của T56 có dòng stamp 17:52:29Z/17:52:59Z với boot=b062a815 SAU khi #242 đã chết — cùng họ lệch đồng hồ như đợt 266 (đồng hồ boot cũ chạy nhanh ~35 s); P3 giữ DECODE timing, T10 phán.

## §12. Bảng nộp đợt 268 (kiểm trên đĩa lúc 20:23:41Z — trước khi điền §12; số cuối xem báo cáo nộp của T8, parent kiểm lại)

| Cờ | Đường dẫn | Kích thước | md5 | mtime (Z) |
|---|---|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND268_T8_LIMITS.md` | 30.922 B (lúc kiểm) | `c30cb229687be8d3a1ad8acb1c5d6239` (lúc kiểm) | 20:23:41 |
| 2. `.done` | `docs/PHASE9_ROUND268_T8_LIMITS.md.done` | 0 B | — (file rỗng) | tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round268-t8.txt` | 34 B (1 entry + NUL) | xem báo cáo nộp | tạo sau khi LIMITS chốt |

- Boot lúc chốt: #247 (9018aeb3, btime 1796846081) — kiểm lại sau khi viết LIMITS, trước khi tạo `.done` (bài học §14.11-265).
- O8 268: **0/3 run pass** (webkit1=2, webkit2=2, chromium=2; 7/10 mỗi run). Chuỗi đề xuất: O8 **GIỮ 13**; 84l10-clean **3 → 4** (caveat run 2, §5.0); 86n2-clean **11 → 12**; stall 85m4 **sạch đợt thứ 13**.

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND268_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round268-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-268-T8-1 (mới): G3 SKIP dùng glob** — `test-o8gate-glob-268t8.sh` SKIP G3/G4 dùng glob `POSTBOOT_PASS*` thay vì chỉ tên trần — tránh FAIL oan / ghi đè cờ thật có hậu tố. Đã chứng live 19:15Z (SKIP nhờ cờ thật `POSTBOOT_PASS-b062a815` của T56, G3'/G4' iso PASS).
- **F-268-T8-2 (mới): rebuild-fixtures không `set -e` — ffmpeg lỗi vẫn exit 0.** Lần rebuild thứ 5 (20:00Z): hevc-a.mp4 ra file truncate (md5 5084ca2b, ffprobe `moov atom not found`) mà script báo REBUILD-EXIT=0. Encode lại 20:01Z thì đúng ba0c7c62. Đề xuất: thêm `set -e` hoặc kiểm ffprobe sau mỗi encode; T10 phán có cần sửa script gốc không. May mắn: hevc chỉ dùng cho D8 codec-probe, KHÔNG dùng cho harness 5 pha/O8 — không ảnh hưởng số đợt này.
- **F-268-T8-3 (mới): artifact bắn lặp delta=+2 (W1-lần1 chromium 84l10 run 3; P4-lần2 chromium 86n2 run 3).** restartEndedVideo tăng +2 trong một lần đo do ghi đè ended còn bật — script vẫn PASS (hạ-cánh-về-target=true). Ghi nhận đúng bản chất, không sửa số. T10 phán có cần sửa script đo không.
- **F-268-T8-4 (mới, QUAN TRỌNG): v4 UI làm vắng TrackPanel khi chọn clip video → O8 0/3.** Bằng chứng: S2 `trackPanel:false` (maskPanel:true) trong 6/6 run O8 (T8 3 + T56 3, WebKit + Chromium, boot #247, bundle QY2RDq0S); S3 mask UI không đo được; S8 setInputFiles timeout 30 s (hệ quả). Probe S1 ok=true loại trừ S1. Đợt 266 trên bundle cũ không có lỗi này (TrackPanel hiện; att2 20/21). Src đổi: `preview.tsx` 35acf423 → 6b1aec47 (v4 UI). Cần sửa gốc ở UI v4 trước khi O8 có thể pass lại — T10/P1 phán hướng sửa; T8-269 kiểm lại sau khi có bản sửa.
- **Xung đột :199 với T56 (20:01–20:03Z):** T56 bắt đầu harness 5 pha trên #247 lúc 20:01:09Z (theo kế hoạch §5.3 trong nháp của họ: ":199 trống + còn ≥20 phút tới hạn cứng") — đúng lúc T8 chuẩn bị chạy lại harness run 4 sau khi re-baseline #247. Run 4 của T8 FAIL khởi động (Xvfb :199 đã bị giữ). T8 không kill Xvfb của T56, không chạy đè; chuyển sang chạy O8 qua gate route (i) (POSTBOOT T56) sau khi T56 xong cả harness lẫn O8. Bài học: sau reboot, hai luồng cùng cần :199/vite lock — cần cơ chế báo hiệu trước khi chiếm :199 (T10/parent phán).
- **Sai số đánh số boot giữa các luồng** (T56 gọi 71f03a97 là #245; T8 gọi #246; P3 BOOT_NUM=245 cho b7c32f06): neo theo boot_id + btime; T10 phán số chuẩn cho aggregate.
- **Bẫy GO giả 22 s** (xem §11) — waiter phải yêu cầu 2 poll sạch liên tiếp ≥60 s.
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8, ghi để parent nhớ).
