# PHASE9 ROUND 271 — T8 LIMITS (Vite harness / O8 / 84l10 / 86n2)

> **ĐÃ CHỐT — Harness run 1 HOÀN CHỈNH 5/5 exit=0 (webkit 84l10 E4 PASS — hết FAIL đợt 270) + O8 2/3 run pass (webkit att1 + att2 đều 21/21 SẠCH; chromium KHÔNG CHẠY — infra: display :197 đã có X server khác, 0 bước).** Boot #253 duy nhất suốt đợt. F-270-T8-2 ĐÃ SỬA (0 `pkill` trong 3 driver, kill theo pgid; T2 backup cả live $SUM; test-fail-loud chạy TRƯỚC khi launch harness — 48/0/0). 1 finding quy trình mới (F-271-T8-1: kit build sót đổi `round270-t8`→`round271-t8` ở 14 file — bắt được bằng grep trước khi chạy, 0 ghi sai). T8: 0 F trong cửa DECODE-271.
> Đợt mở 14:35:51Z 10/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z (00:35:51 +07 11/12). FREEZE ~16:35:51Z. T8 nộp TRƯỚC FREEZE (LIMITS viết ~16:19–16:25Z).

## §1. Verdict — ĐO MỚI 271 (parent quyết FINAL ở §14.2-271)

- **Harness 5 pha (run 1 DUY NHẤT, boot #253): 5/5 exit=0, HOÀN CHỈNH** — webkit 84l10 exit=0 (E4 PASS), webkit 85m4 exit=0 (P5 7 mẫu ~1,4 s; +0 restart), chromium 84l10 exit=0 (E4 PASS), chromium 85m4 exit=0 (P5 0 mẫu), chromium 86n2 exit=0 (P6 KHÔNG-KẸT, 0 restart). ALL DONE 15:59:54Z, phase-gate 17 kiểm / 0 hold / 0 mid-window. Không live_diags ở pha nào; không WATCHDOG-137. Không có dòng DRIVER-EXIT trong log/summary (xem §5.0).
- **O8 — 2/3 run pass, KHÔNG FULL PASS:** webkit att1 **exit=0 (21/21 SẠCH — không còn E0)**, webkit att2 **exit=0 (21/21 SẠCH)**, chromium **exit=2 (KHÔNG CHẠY — `display :197 đã có X server khác`, 0/21 bước, JSON 966 B)**. S2 `{"maskPanel":true,"trackPanel":true}` cả 2 run webkit; S3/S5/S7 PASS cả 2 run. F-268-T8-4 vẫn sửa gốc (S2 TrackPanel=true 2/2 run T8 + 3/3 run T56).
- **Đề xuất chuỗi (parent quyết):** O8 **GIỮ 14** (không FULL PASS — chromium không chạy được vì infra, không phải lỗi sản phẩm; tiền lệ 268/270: không 3/3 thì không tăng); 84l10-clean **0 → 1** (run 1 PASS cả hai engine — đợt sạch đầu tiên sau khi gãy ở 270; tiền lệ (p)-185: chuỗi tính lại từ 1); 86n2-clean **14 → 15** (cr 86n2 P6 KHÔNG-KẸT); stall 85m4 **sạch đợt thứ 16** (wk P5 7 mẫu + cr P5 0 mẫu; 0 restart do stall).
- **Không push, không release/tag.** Chỉ stage 1 file LIMITS này (xem §13).

## §2. Nền — neo parent §14.2-270 (aggregate-270 98.333 B / `d200b925`, KHÔNG SẠCH)

- Đợt 270 = KHÔNG SẠCH; r270 = 15/35/35/31; 204–270 = 847/3.395/3.180/3.133. O8 GIỮ 14 (2/3, att1 chỉ E0 teardown); 84l10-clean GÃY 4 → 0 (webkit E4 FAIL ở harness run 1 của owner — flake tải, T56 pass cùng check 19 phút trước); 86n2-clean 13 → 14; stall 85m4 sạch đợt thứ 15. DECODE 219 → 270 (51 F). OUTAGE #27 TÍNH (tổng 26 → 27). CA #104/#105 đều KHÔNG TÍNH (nhạy); F-218 56 → 58; (c2) 13 → 14. (m) #243–#247 = 1 FINAL, #248 = 0, #249 = 1 (n → 134/160). W1: 0 cửa, 0 vi phạm, chuỗi GIỮ 0. STALE GIỮ 29. F-268-T8-3 CÒN MỞ (double-fire delta=+2); F-268-T8-1 CÒN HIỆU LỰC (9/9 PASS); F-269-T8-1/F-269-T8-2 CÒN HIỆU LỰC.
- Bàn giao (q)-270 cho T8-271: "harness/O8 trên #252 + sửa test F-270-T8-2" — **#252 ĐÃ CHẾT trước khi đợt mở** (reboot #72 #252→#253 ~14:31:46Z); brief đợt 271 đính chính: harness/O8 chạy trên **#253** (boot mới). T8 chạy đúng #253, KHÔNG chạy gì trên #252.

## §3. Boot — 1 boot duy nhất trong đợt (kiểm trực tiếp /proc/sys/kernel/random/boot_id + /proc/stat btime)

| Boot | boot_id (8 ký tự đầu) | btime (Z) | Sống | T8 đo gì |
|---|---|---|---|---|
| #252 | 0a46ad2b | 10:29:52 (1796898592) | 14.514 s = 4h02m | boot trước đợt (chết theo reboot #72) |
| #253 | ce8080be | 14:31:46 (1796913106) | đang sống (kiểm 14:40Z, 14:48Z, 15:33Z, 15:59Z, 16:03Z, 16:13Z, 16:19Z) | kit build + fix + rebuild + selfcheck + 4 test kit + harness run 1 + O8 2/3 |

- **Reboot #72 #252→#253 lúc ~14:31:46Z, ~4 phút TRƯỚC khi đợt mở (14:35:51Z)** — khớp brief. Không có reboot nào khác trong đợt (T8 kiểm boot_id + btime ở 7 mốc — cùng ce8080be/1796913106). Kernel 7.0.0-56-generic xuyên suốt. /tmp bị wipe theo #72 (fixture phải rebuild lại — xem §10.2; T56 đếm /tmp wipe, xem LIMITS T56-271).
- Đánh số reboot theo chuẩn P4 (parent (b)-270): #70 = #250→#251, #71 = #251→#252, #72 = #252→#253.

## §4. Đối chiếu T56-271 — O8 3/3 PASS; harness T56 0/5 (claim :199 timeout vì T8 giữ trước)

- **T56 O8 cross-check trên #253: 3/3 PASS (webkit att1 21/21, att2 21/21, chromium 21/21), DONE 15:46:54Z** (webkit1=0, webkit2=0, chromium=0). S2 `trackPanel=true, maskPanel=true` ở att1 VÀ chromium — khớp T8 (§6.1). Log `o8-271t56.log` 21.196 B; JSON att1 10.304 B, att2 10.300 B, chromium 12.631 B (xem LIMITS T56-271, 35.155 B, nộp 16:15Z). T56 chạy O8 TRƯỚC T8 (giữ vite lock 15:40:30–15:46:55Z) — pha 1 harness của T8 phải chờ lock này (xem §5.0).
- **T56 harness 5 pha: 0/5 — KHÔNG CHẠY** (claim :199 timeout 600 s 15:47:32–15:57:35Z vì T8-271 đang giữ :199 từ 15:41Z; T56 dừng đúng giao thức, không khởi động Xvfb thứ hai — không phải lỗi sản phẩm). Không có xung đột kiểu 268 (không 2 Xvfb :199 cùng lúc; không claim đè). T56 ghi nhận claim của T8 tên `claim-t8-270-ce8080be.txt` — nhãn round stale (xem §5.0).
- **T56 POSTBOOT #253: cờ `POSTBOOT_PASS-ce8080be` 1.379 B / `f4461fdc`, mtime 15:35:55Z** — gate O8 của T8 dùng chính file này, route (i) (xem §6.0). Poll0 = poll2 byte-identical (`5eb27311`); selfcheck T56 929 B (6/6 lib, GST 1624/269, dpkg 1569, cache 180, lists 37, MemAvailable 746 MB, Balloon 4.903.192 kB) — khớp selfcheck T8 (§9).
- **T56 STALE: GIỮ 29** (đếm lại 3 lần bằng đúng phương pháp 270: thô 29 → 30 → 30, mỗi lần trừ 1 running hold của chính đợt → thật 29). T8 không đếm lại STALE (lane của T56) — ghi nhận số T56 để parent đối chiếu.
- **T56 DECODE-271 (theo P3 quét chính thức): 270 → 291 (21 F = S1 19 + G1 1 + D1a 1)**; P3-271 đã nộp LIMITS 22.592 B. T5-271 đã nộp (49.123 B). T9-271 đã nộp (F-271-T9-1). T56 F mới: F-271-T56-1 (3 file kit ghi trong cửa smoke DECODE, tự báo).
- T56 suites (đọc log của họ, đối chiếu chéo, không phải số của T8): fail-loud 30/0/0, waiter-glob 21/0/0, bootcheck-waiter 16/0/0, o8gate-glob 9/0/0.

## §5. Harness 5 pha — run 1 DUY NHẤT, 5/5 exit=0, HOÀN CHỈNH trên #253

### §5.0 Driver — claim :199 ngay, chờ vite lock của T56 ~5 phút, KHÔNG relaunch

- **Driver launch 15:41:44Z (gate-check PASS 15:41:50Z), start 15:41:51Z, BOOT-CHECK-OK (#253), CHECK-FRESH-OK** (smoke: `OK maxspan=0s wd=0 maxgap=0s`). RAM sampler pgid 51603, Balloon lúc start 3.907.452 kB, MemAvailable 1.591 MB. **XVFB-199-CLAIM-OK ngay** (claim dir trống — T56 chưa claim): claim `claim-t8-270-ce8080be.txt`, Xvfb :199 pid 51653. **Lưu ý nhãn:** tên file claim chứa `t8-270` (stale — script claim dùng round cũ; T56 cũng ghi nhận). Nội dung claim đúng (boot ce8080be, thread t8); chỉ tên file sai round — cosmetic, không ảnh hưởng serialize (claim duy nhất, đúng boot; file đã gỡ sau khi xong, thư mục claim sạch lúc 16:17Z).
- **Chờ vite lock ~5m01s cho pha 1:** webkit 84l10 lock-acquire 15:41:56Z, acquire exit=0 15:46:57Z — T56 giữ lock cho O8 của họ (15:40:30–15:46:55Z). Các pha sau acquire ngay (15–16 s). Không xung đột :199 (T56 claim sau, timeout 600 s rồi dừng — xem §4).
- **ALL DONE 15:59:54Z: `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`.** PHASE-GATE-TONG-KET: kiểm=17 hold=0 mid-window=0. Không live_diags ở pha nào; không WATCHDOG-137. Vite lock nhả sau mỗi pha (release_gate_rc=0 cả 5 pha; lock cuối nhả 15:59:54Z, giữ 234 s). **KHÔNG có dòng DRIVER-EXIT trong log/summary** (grep 0 kết quả cả hai file) — khác 270 (T8-270 ghi DRIVER-EXIT=0): driver 5pha kết thúc bằng ALL DONE + PHASE-GATE-TONG-KET rồi thoát; process đã thoát (không còn lúc kiểm 16:03:06Z). T8 không suy diễn exit code — chỉ ghi ALL DONE + từng pha exit=0.
- Src lúc chạy: preview.tsx **e7075341** (mtime 14:51:55Z — P1 rect-fix (a), xem §8); dist DSS_eF7i md5 2fd52e17 (không đổi). Harness chạy trên vite dev (serve src trực tiếp).

### §5.1 WebKit 84l10 — PASS (E4 PASS; W1 3/3, W2 PASS) — run 15:46:57–15:48:39Z, exit=0

- **W1 3/3 PASS** — lần1 delta +1 (0→1); **lần2 delta +2 (1→3 — F-268-T8-3 TÁI HIỆN, xem §14)**; lần3 delta +1 (3→4). Hạ-cánh-về-target=true cả ba; pause/resume PASS.
- **W2 PASS** — playhead cuối=30 (tới cuối=true), restart tự nhiên Δ=0, errors=0. (270: INCONCLUSIVE ở cả hai lane với 29,8/29,833 — đợt này về lại 30.)
- **E4 PASS — `reachedEnd=true`** (tới cuối=true, playing cuối=false, restartEndedVideo tại cuối=4 → sau 3 s=4, ct cuối=4, ended=true, errors=0). Đối chiếu 270: E4 FAIL (playhead kẹt 3,9, reachedEnd=false) — đợt này E4 pass sạch cả hai engine. JSON `l10-webkit-loop-w1-report.json` ok=True (started 15:46:59Z, finished 15:48:36Z).

### §5.2 WebKit 85m4 — PASS (P5 7 mẫu; +0 restart) — run 15:48:54–15:51:38Z, exit=0, live_diags=0

- P1 PASS (không restart dư), P2 PASS (reset xong 868 ms, 0 extra), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1 cả ba), **P5: longestFrozenSeekSamples=7 (~1,4 s), extraCount=0, extraEvents=[] — 0 restart do stall**. Script verdict "KHÔNG FAIL". JSON `m4-webkit-w7-report.json` ok=True.

### §5.3 Chromium 84l10 — PASS (E4 PASS) — run 15:51:53–15:53:05Z, exit=0

- W1-lần1/2/3 PASS (delta +1 cả ba); W2 PASS (playhead cuối=29,967, Δ=0, errors=0); **E4 PASS (tới cuối=true, playing cuối=false, restartEndedVideo 6→6 sau 3 s, ct cuối=3,86, ended=true, errors=0)**. JSON `l10-webkit-loop-w1-report.json` ok=True.

### §5.4 Chromium 85m4 — PASS (P5 0 mẫu) — run 15:53:20–15:55:44Z, exit=0, live_diags=0

- P1 PASS, P2 PASS (reset xong 513 ms, 0 extra), P3 PASS (0 restart), P4-lần1/2/3 PASS (delta +1; đồng bộ nhanh), **P5 PASS — seek kẹt dài nhất 0 mẫu (~0,0 s)**, extraEvents=[]. JSON `m4-webkit-w7-report.json` ok=True.

### §5.5 Chromium 86n2 — PASS (P6 KHÔNG-KẸT) — run 15:56:00–15:59:54Z, exit=0, live_diags=0

- P1/P2/P3 PASS, P4-lần1/2/3 PASS (delta +1 cả ba — KHÔNG +2 đợt này), P5 PASS (seek kẹt dài nhất 0 mẫu), **P6 KHÔNG-KẸT (element phát thường suốt 90 s chờ — 0 restart; base=end=8)**; trong 90 s chờ playhead=30, ct=30, paused=true, playing=false suốt; 10 s after-landing n=49/50, ct=30, playhead=30, seeking=false. JSON `n2-webkit-w7-report.json` ok=True.

## §6. O8 — 2/3 run pass, KHÔNG FULL PASS (chromium KHÔNG CHẠY — :197 đã có X server khác)

### §6.0 O8 — trạng thái + gate

- **O8 DONE 16:13:52Z, webkit1=0 webkit2=0 chromium=2 (2/3 run pass).** Driver start 16:05:52Z, BOOT-CHECK-OK (#253); **O8-GATE PASS poll 1 (16:06:05Z)** qua route (i) — `POSTBOOT_PASS-ce8080be` của T56 (1.379 B / `f4461fdc`, 15:35:55Z), gst_so=269, inspect=1624, dpkg=1569. PHASE-GATE-TONG-KET O8: kiểm=8 hold=0 mid-window=0 (270 là 10 — ít hơn 2 vì chromium thoát trước khi chạy phase-gate của nó). Lock acquire 16:05:55Z, release 16:13:52Z (vite sau release curl5560=000000 curl5554=000000). Att1 16:06:06–16:10:01Z; att2 16:10:02–16:13:48Z; chromium 16:13:49–16:13:51Z (2 s — thoát ngay). Không chạy probe S1 (att1 PASS — driver bỏ qua theo thiết kế).
- O8 driver: `o8-driver-271t8.sh` (bash -n OK); lock ticket `t8-round271`; WebKit port 5560 / debug 9658, Chromium port 5554 / debug 9656, displays :189 (wk) / :197 (cr); mỗi node run bọc `timeout 480`; fixture từ `round87-o8/headed` (o8-white-720p-6s.mp4, o8-ball-720p-6s.mp4, o8-track-35-65.json).
- Bundle/source lúc chạy (kiểm trước khi chạy, xem §8): dist `index-DSS_eF7i.js` (md5 2fd52e17, 1.861.653 B); src `preview.tsx` **30fe95fd** (đổi 16:02:46Z, sau harness — O8 đo trên src mới hơn harness, xem §8); o8w script md5 4994b4fc (không đổi từ 268).

### §6.1 O8 — giá trị đo (att1 vs att2 WebKit + Chromium KHÔNG CHẠY)

- **WebKit att1: exit=0 (16:06:06–16:10:01Z), 21/21 PASS — SẠCH, không còn E0.** S0 setup (3 clip, project 1280x720); S1 tắt auto-proxy; S2 import clip W + thêm lên timeline + cô lập + chọn; **S2 MaskPanel + TrackPanel đều hiện — `{"maskPanel":true,"trackPanel":true}`**; S3 bấm "Bật mask" (mask mặc định rect) + hình học ellipse; S4 mask tĩnh đúng vị trí; S5 gắn quỹ đạo 13 điểm + mask bám track; S6 gợi ý O5 (b1/b2a/b2b/b3/b4 đều PASS); S7 chẩn đoán PASS; **E0 sạch** (không còn `WebSocket ... Connection refused` như att1-270). JSON `o8-webkit/o8w-clicktest-report-attempt1.json` 10.254 B.
- **WebKit att2: exit=0 (16:10:02–16:13:48Z), 21/21 PASS — SẠCH.** S2 `{"maskPanel":true,"trackPanel":true}`; S3/S5/S7 PASS; E0 sạch. JSON `o8-webkit/o8w-clicktest-report-attempt2.json` 10.254 B.
- **Chromium (đối chứng): exit=2 (16:13:49–16:13:51Z, chỉ 2 s), 0/21 bước — KHÔNG CHẠY.** JSON `o8-chromium/o8-clicktest-report-chromium.json` 966 B, `results=[]`, `harnessError="display :197 đã có X server khác"`. Script chỉ chạy tới pre-check đĩa (preview-fix đợt 87 = CÓ; fixture đã có trong scratch) rồi dừng trước khi mở trang. **Nguyên nhân:** Xvfb :197 pid 69505, start 15:54Z, `-screen 0 2560x1440x24`, còn sống lúc T8 kiểm 16:16:29Z (socket /tmp/.X11-unix/X197 + lock /tmp/.X197-lock đều có, pid trong lock = 69505). Không có process clicktest/headed nào sở hữu nó lúc kiểm (mồ côi). **Không phải của T56** (O8 T56 xong 15:46:54Z, trước 15:54Z) **và không phải của T8** (O8 T8 dùng :189 cho webkit; chromium T8 chưa từng khởi động Xvfb :197 — thoát ở pre-check). Chủ sở hữu chưa xác định — T10/parent đối chiếu với các lane chạy headed lúc ~15:54Z (nghi P4 headed-parity / T4). **T8 KHÔNG kill Xvfb này** (không phải process của mình; kill process lane khác sẽ phá run của họ) và **KHÔNG retry chromium** (retry cũng thoát sau 2 s khi :197 còn bị chiếm; driver quy định KHÔNG retry mù).
- **Ghi chú đếm:** "21/21" là đủ 21 bước. "2/3 run pass" là verdict run (chromium exit=2, 0 bước — không phải FAIL sản phẩm mà là KHÔNG CHẠY được).

### §6.2 O8 — verdict (parent quyết): GIỮ 14, KHÔNG FULL PASS

- **Đề xuất: O8 GIỮ 14.** 2/3 run pass (att1 + att2 21/21 sạch; chromium không chạy vì infra). Không FULL PASS nên chuỗi không tăng (tiền lệ 268: GIỮ 13 khi 0/3; 270: GIỮ 14 khi 2/3 att1 E0-only). Chuỗi O8 sang đợt 272 là 14 (parent quyết FINAL).
- F-268-T8-4 vẫn sửa gốc: S2 TrackPanel=true 5/5 run O8 độc lập đợt này (T8 2 + T56 3); E0 sạch ở cả 2 run webkit của T8 (khác 270: att1 E0 FAIL).

### §6.3 O8 — S2 TrackPanel vẫn hiện (không hồi quy F-268-T8-4)

- Cả 2 run webkit của T8 + cả 3 run của T56 đều S2 `{"maskPanel":true,"trackPanel":true}`. Không có run nào trackPanel=false như đợt 268. T56 ghi rõ S2 trackPanel+maskPanel=true ở att1 VÀ chromium.

## §7. Stall 85m4 + 84l10-clean + 86n2-clean — tổng hợp chuỗi (run hoàn chỉnh duy nhất của owner)

- **Stall 85m4: SẠCH đợt thứ 16 (đề xuất).** Run 1: wk P5 7 mẫu (~1,4 s) + cr P5 0 mẫu — cả hai đều PASS, 0 restart do stall (extraCount=0 cả hai; wk P4/P5 không có extraEvents). Không có stall thật nào trong đợt.
- **86n2-clean: 14 → 15 (đề xuất).** Run 1 cr 86n2 P6 KHÔNG-KẸT (0 restart trong 90 s chờ + 10 s after-landing; base=end=8).
- **84l10-clean: 0 → 1 (đề xuất).** Run 1: wk E4 PASS + cr E4 PASS (cả hai tới cuối, restart không đổi sau 3 s). Chuỗi tính lại từ 1 ở đợt sạch đầu tiên sau khi gãy (tiền lệ (p)-185).

## §8. Bundle + src — dist KHÔNG ĐỔI (rebuild 14:48Z byte-identical); src ĐỔI 2 LẦN trong đợt (P1)

- Dist bundle: `apps/web/dist/assets/index-DSS_eF7i.js` — md5 `2fd52e1706bd350bf65c1642c08ed715`, 1.861.653 B, mtime **14:48:34Z** (P1 rebuild trong đợt — md5/size GIỐNG HỆT bản 08:48:21Z đợt 270, tức rebuild byte-identical từ cùng src; T8 kiểm md5 ở 14:49Z, 15:41Z, 16:05Z — md5 không đổi suốt đợt). CSS `index-BecjykzA.css` 96.397 B, md5 5b581580 (không đổi từ 269). **Đính chính T56-271 §5.1:** T56 ghi "dist CHƯA rebuild (mtime bundle 08:48:21Z)" — T8 đo trực tiếp mtime 14:48:34Z (stat); md5 thì khớp nhau (2fd52e17) nên kết luận "bundle không đổi" vẫn đúng, chỉ mốc rebuild là 14:48:34Z chứ không phải 08:48:21Z.
- Src md5 theo thời gian (T8 đo trực tiếp):
  - 14:49Z (trước S1): preview.tsx `fde1482c`, Inspector `cfa30cda`, stabilizePreview.ts `fd553a32` (khác số 270 ghi `0592855a` — mtime 10:23:46Z, trong đợt 270, sau lần kiểm src cuối của T8-270; rebuild 14:48Z vẫn byte-identical nên thay đổi này bundle-neutral — xem ghi chú dưới).
  - 15:41:44Z (launch harness): preview.tsx **`e7075341`** (mtime 14:51:55Z — **P1-271 rect-fix (a)**, thêm `PREVIEW_FIXED_BACKING_W = 1280`, sửa TRONG cửa smoke S1 — P3 đếm là 1 trong 3 file repo-1 đổi trong cửa DECODE), Inspector `cfa30cda`, stabilizePreview.ts `6fa0b7c8` (mtime 15:33:47Z — sau GO).
  - 16:05:20Z (trước O8): preview.tsx **`30fe95fd`** (mtime **16:02:46Z** — P1 sửa tiếp SAU khi harness xong 15:59:54Z), stabilizePreview.ts `6fa0b7c8` (mtime 16:05:22Z — ghi lại byte-identical, md5 không đổi).
- **Kết luận đo lường:** harness 5 pha chạy trên vite dev với preview.tsx `e7075341` (cả 5 pha — đổi sang `30fe95fd` lúc 16:02:46Z, sau ALL DONE 15:59:54Z); O8 chạy trên preview.tsx `30fe95fd` (driver start ghi rõ). Hai bộ số đo thuộc 2 phiên bản src khác nhau — T10/parent lưu ý khi đối chiếu. Harness đo trên bundle CŨ theo nghĩa dist (dist không rebuild sau sửa src) nhưng đo trên src MỚI theo nghĩa vite dev — đúng như mọi đợt (harness/O8 luôn serve src trực tiếp).
- O8 script `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` md5 4994b4fc (không đổi từ 268); headed script c8acd72e.

## §9. Postboot + selfcheck — kiểm trực tiếp (T8 tự chạy)

- **Selfcheck #253** (15:34:03Z, 928 B, đã ghi kit): **6/6 lib CÓ** (libgstreamer, libEGL, libavif, libdw, libevdev, libevent-2.1.so.7), gst-inspect 1624, plugin dir 269, libgst* 79, libgstreamer-1.0.so.0 CÓ, gst-plugin-scanner VANG (chưa cài — chỉ là công cụ chẩn đoán), gst-inspect-1.0 CÓ, dpkg 1569, cache 180, lists 37, MemAvailable 653 MB, Balloon 5.099.800 kB. Khớp T56 (746 MB lúc 15:34:34Z — khác thời điểm, cùng boot).
- POSTBOOT T56: `POSTBOOT_PASS-ce8080be` (#253, T56-271, 1.379 B / `f4461fdc`, mtime 15:35:55Z). Gate O8 trên #253 dùng route (i) file này (xem §6.0); route (iii) poll-PASS cũng sẵn (T5 poll0 + T56 poll2 byte-identical, đều `KET LUAN: DU DIEU KIEN`).
- Debroot `/home/hatch/workspace/tmp-q6r3-debroot/` nguyên vẹn (269 GST plugin, libs đủ) — WebKit chạy qua debroot (F-197-T8-1).

## §10. Suite + sức khỏe cell

### §10.1 Suite kiểm kit — CẢ 4 CHẠY ĐƯỢC, fail-loud CHẠY TRƯỚC HARNESS (lần đầu đúng thứ tự)

- `test-fail-loud-271t8.sh`: **PASS=48 FAIL=0 SKIP=0** (15:34:14–15:34:30Z) — chạy TRƯỚC khi launch driver harness (F-270-T8-2 đã sửa — xem §14). T1 14/14, T1b 1/1, T1c 1/1, **T1d 6/6 MỚI** (3 driver không còn `pkill`, có kill -9 theo pgid trong cleanup), T2 11/11 (driver thật exit=1 sau 3 s, FAIL-LOUD, không ALL DONE, pidfile không đổi, không leak; **cả hai nhánh "không có summary trước đó" đều chạy** — kit summary + live $SUM đều chưa tồn tại vì chạy trước harness, đã dọn file FAIL-LOUD), T3 4/4, T4 10/10, T5 1/1. Check-fresh khôi phục byte-identical (md5 `ae5f0badbdef914c865f21b70573e99b`). **Lưu ý:** nhánh khôi phục live $SUM (HAVE_LIVE_SUM_BACKUP=1) chưa được chạy live đợt này — không có live driver nào tồn tại trước T2; code khôi phục là cùng mẫu cp+md5 với nhánh kit summary (đã chạy). T8-272 nên chạy T2 một lần SAU harness (trên live $SUM thật) để chứng nhánh này, hoặc giữ nguyên thứ tự trước-harness và ghi nhận.
- `test-bootcheck-waiter-271t8.sh`: **16/16 PASS** (15:34:57Z, boot test=ce8080be). W2/C2 bootcheck đúng boot #253 exit 0 + BOOT-CHECK-OK.
- `test-waiter-glob-271t8.sh`: **PASS=21 FAIL=0 SKIP=0** (boot test=ce8080be).
- `test-o8gate-glob-271t8.sh`: **PASS=9 FAIL=0** (15:40:24Z; G1/G2/G5/G5b/G6/G7/G8 + G3'/G4' iso; G3/G4 SKIP — POSTBOOT_PASS thật đã tồn tại trong round270-t56 nên không ghi đè/xóa, kiểm cách ly ở G3'/G4'). G5 xác nhận driver có glob `POSTBOOT_PASS*` + đủ round244/246/250/251/252/253/269/270/271-t56; G5b xác nhận 2 danh sách dir DONG NHAT (**40 dir** — tăng từ 38 sau khi thêm round271-t56/t5).

### §10.2 Kit — build cho #253 (F-271-T8-1: sót đổi đường dẫn, đã sửa sau GO)

- Kit `~/workspace/goals/capcut-clone-video-editor/hidden_files/round271-t8/` dựng từ round270-t8 bằng `build-kit-271t8.sh` (chỉ copy script, không scratch/log/JSON; sed 270→271, boot #253; waiter deadline 11:35 → 17:35; O8 driver GIỮ round cũ + BO SUNG round271-t56/t5 theo F-245-T8-16; G3 SKIP glob F-268-T8-1 còn nguyên; bash -n + python ast + node --check đều OK). Build 14:47–14:48Z (gate-check PASS 14:48:11Z trước khi build — S1 mở 14:51:12Z, sau khi build xong).
- **F-271-T8-1 (xem §14):** build sót quy tắc `round270-t8`→`round271-t8` (sed `270t8` không chạm chuỗi có gạch nối) — 14 file vẫn trỏ `$T8/$W = .../round270-t8`. Phát hiện bằng grep kiểm sau build (14:52Z, trong cửa S1 — chỉ đọc, không sửa). Sửa sau GO (gate-check PASS 15:33:05Z): sed 1 dòng cho 14 file, verify chỉ còn build-kit SRC trỏ round270-t8 (đúng), bash -n 16/16 OK. **0 file nào bị ghi sai thư mục** (mọi lần chạy kit đều sau khi sửa).
- Fixture rebuild 1 lần trên #253 (15:33:20–15:33:46Z, sau GO): hevc ba0c7c62, i7 f05daed8, h fbaa3d1a, g a1fb8549 — khớp kỳ vọng đợt 125, **4/4 VERIFY-OK, exit 0** (script có `set -e` + verify sau mỗi encode — F-269-T8-1).
- Vite lock: ticket `t8-round271` (harness acquire/release bình thường cả 5 pha; O8 acquire 16:05:55Z, nhả 16:13:52Z).
- Claim :199: xem §5.0/F-269-T8-2 (file claim trong `hidden_files/xvfb-199/`; kit không giữ claim; claim đã release sau khi xong — thư mục claim sạch lúc 16:17Z).

### §10.3 RAM sampler trong harness (run 1)

- `smoke/ram-271t8-webkit.log`: 37 mẫu (15:41:51–15:59:55Z, run 1 duy nhất). MemAvailable 552–1.805 MB (đầu 1.587, cuối 1.139); balloon 3.907.452–5.037.324 kB; load5 lúc cuối 3,16. Avail min 552 MB — máy tải nặng suốt đợt (8–10 lane song song + P1 rebuild).
- RAM-min của đợt là việc của T5/T9; T8 chỉ ghi số trong cửa sổ harness.

## §11. Tự kiểm DECODE — T8: 0 F (GO xác minh 3 nguồn, theo bài học (o)-270)

- DECODE-271 (P3 quét chính thức, theo T56-271 §7): S1 [14:51:12Z, 14:53:28Z] (smoke att1 exit=0; probe log `exit=0 14:54:26`); D1a [14:55:44Z, 15:32:33Z] (driver-271: long + normal-a/b/c/d att1 đều exit=0, OK att1); **GO 15:32:33Z** (`MARKER DECODE-MEASURING GO (trap, driver-271 ket thuc/bi kill)` — P3 driver-271.log). T8 xác minh GO bằng 3 nguồn độc lập: GO ghi trong log P3 + marker vắng lúc kiểm 15:32:40Z (cả 2 đường $HF + repo-1) + gate-check PASS 2/2 lúc 15:33:05Z (2 lần kiểm cách 5 s) — không rơi bẫy GO giả (khe giữa S1 và D1a không xuất hiện đợt này: marker hiện liên tục 14:51:12Z → 15:32:33Z, T8 kiểm ở 14:52:05Z, 14:55:54Z, 15:05:06Z, 15:14:15Z, 15:23:28Z đều thấy marker hiện).
- **T8: 0 F.** Mọi lần ghi của T8 đều ngoài cửa DECODE (kit build xong 14:48Z + sửa comment 14:49:15Z, trước S1 mở 14:51:12Z; sửa đường dẫn kit 15:33:05Z, rebuild/selfcheck/tests/harness/O8 đều sau GO 15:32:33Z). Phase-gate run 1: 17 kiểm / 0 hold / 0 mid-window; O8: 8 kiểm / 0 hold / 0 mid-window.
- W1: T8 không quan sát cửa W1 nào trong lúc làm việc (gate-check PASS ở mọi lần ghi; T8 không thấy file W1-ACTIVE nào). T4-271 phán W1 ở LIMITS của họ — T10/parent đối chiếu với log T4.
- DECODE tổng đợt này (P3, theo T56): 270 → 291 (21 F = S1 19 + G1 1 + D1a 1); repo-1 đổi trong cửa = 3 file (preview.tsx S1, T1 LIMITS S1, P1 LIMITS G1). T8 không đóng góp file nào.

## §12. Bảng nộp đợt 271 (kiểm trên đĩa lúc viết LIMITS — số cuối xem báo cáo nộp của T8, parent kiểm lại)

| Cờ | Đường dẫn | Kích thước | md5 | mtime (Z) |
|---|---|---|---|---|
| 1. LIMITS | `docs/PHASE9_ROUND271_T8_LIMITS.md` | (xem báo cáo nộp) | (xem báo cáo nộp) | viết ~16:19–16:25Z, gate-check PASS ngay trước khi viết |
| 2. `.done` | `docs/PHASE9_ROUND271_T8_LIMITS.md.done` | 0 B | — (file rỗng) | tạo sau khi LIMITS chốt |
| 3. paths | `~/workspace/repo-1-push/paths-loop/phase9-round271-t8.txt` | 34 B (1 entry + NUL) | xem báo cáo nộp | tạo sau khi LIMITS chốt |

- Boot lúc chốt: #253 (ce8080be, btime 1796913106) — kiểm lại sau khi viết LIMITS, trước khi tạo `.done` (bài học §14.11-265).
- O8 271: **2/3 run pass** (webkit1=0, webkit2=0, chromium=2; att1 21/21, att2 21/21, chromium 0 bước vì :197 bị chiếm). Chuỗi đề xuất: O8 **GIỮ 14**; 84l10-clean **0 → 1**; 86n2-clean **14 → 15**; stall 85m4 **sạch đợt thứ 16**.

## §13. Batch / stage (bản này)

- Chỉ stage 1 file LIMITS này: `docs/PHASE9_ROUND271_T8_LIMITS.md` — qua paths file `~/workspace/repo-1-push/paths-loop/phase9-round271-t8.txt` (NUL-delimited, 1 entry; `.done` là cờ, không phải entry batch).
- KHÔNG PUSH. User tự push sau từ main chat.

## §14. Bất thường + bài học (ghi nhận, parent/T10 đối chiếu)

- **F-271-T8-1 (mới — T8 TỰ BÁO, lỗi build kit, KHÔNG gây ghi sai):** `build-kit-271t8.sh` thiếu quy tắc đổi `round270-t8` → `round271-t8`. Nguyên nhân gốc: sed `s/270t8/271t8/g` không khớp chuỗi `round270-t8` (có gạch nối giữa 270 và t8) — script kiểm sau build cũng chỉ grep `270t8` / `39eb89b3` / `round270-t4`, không grep `round<prev>-t8`. Hậu quả: 14 file kit vẫn trỏ `$T8/$W` về round270-t8. Phát hiện bằng grep `round270-t8` lúc 14:52Z (trong S1 — chỉ đọc); sửa sau GO 15:33:05Z bằng 1 sed cho 14 file (trừ build-kit SRC — trỏ round270-t8 là đúng); verify: chỉ còn SRC đúng + bash -n 16/16 OK. **0 file bị ghi sai thư mục** (mọi lần chạy kit đều sau khi sửa; trước đó T8 chỉ chạy gate-check read-only + 1 sed sửa comment trong kit 271 — không chạy driver/test nào từ kit lỗi). Bài học đứng: **build-kit đời sau phải có quy tắc `round<prev>-t8` → `round<new>-t8` + grep kiểm `round<prev>-t8` sau build** (không chỉ grep `270t8`). T8-272 bổ sung vào build-kit.
- **F-270-T8-2 (cũ): ĐÃ SỬA ở 271 — chứng bằng test.** (a) Driver cleanup: bỏ `pkill -9 -f "ram-...log"` ở cả 3 driver, thay bằng `kill -9 -- -${RAM_PGID:-}` (kill theo pgid của chính driver — process-scoped). (b) T2 test-fail-loud: backup cả live $SUM (`/tmp/t8-271-run/run-webkit-summary.txt`) kèm kit summary, khôi phục + kiểm md5 cả hai. (c) Thứ tự: test-fail-loud chạy TRƯỚC khi launch driver harness (15:34:14Z, harness launch 15:41:44Z) — KHÔNG chạy chồng driver live. Chứng live: test-fail-loud **48/0/0** (T1d 6/6 mới); harness run 1 sạch, sampler đủ 37 mẫu (không bị giết giữa chừng như 270); 0 truncate live $SUM. Nhánh khôi phục live $SUM chưa chạy live (không có live driver trước T2) — xem §10.1.
- **F-269-T8-1 (cũ): CÒN HIỆU LỰC.** rebuild-fixtures có `set -e` + verify sau mỗi encode. Chứng live đợt này: rebuild trên #253 4/4 VERIFY-OK exit 0.
- **F-269-T8-2 (cũ): CÒN HIỆU LỰC — cơ chế báo hiệu :199 dùng thật lần thứ 3.** T8 claim 15:41Z, chạy đủ 5 pha, release sau khi xong; T56 claim sau, chờ 600 s rồi dừng đúng giao thức (không xung đột kiểu 268). Thư mục claim sạch lúc 16:17Z. Lưu ý nhãn: file claim của T8 tên `claim-t8-270-ce8080be.txt` (round stale — cosmetic, xem §5.0); script claim chung (`xvfb-199-claim.sh`, không thuộc kit T8) nên cập nhật nhãn round ở đợt sau.
- **F-268-T8-1 (cũ): CÒN HIỆU LỰC — chứng lại bằng test.** G3 SKIP trong `test-o8gate-glob-271t8.sh` dùng glob `POSTBOOT_PASS*`; test o8gate-glob chạy được đợt này: **9/9 PASS** (G5/G5b kiểm trực tiếp driver có glob + 40 dir).
- **F-268-T8-3 (cũ): CÒN MỞ — artifact bắn lặp delta=+2 TÁI HIỆN đợt này (lần thứ 3 liên tiếp).** Webkit 84l10 W1-lần2 (+2: 1→3, "gồm bắn lặp do ghi đè ended còn bật — artifact test") run 1 (270: chromium 86n2 P4-lần1; 269: P4-lần2/lần3). 85m4/86n2 cả hai engine đều [1,1,1] đợt này (không +2). Script vẫn PASS (hạ-cánh-về-target=true). T8 không sửa script đo chung của repo khi chưa có phán T10 — ghi nhận đúng bản chất, không sửa số.
- **F-268-T8-4 (cũ): ĐÃ SỬA GỐC (P1-269), KHÔNG TÁI PHÁT.** O8 S2 TrackPanel=true 5/5 run (T8 2 + T56 3); E0 sạch ở cả 2 run webkit của T8 (khác 270).
- **Xvfb :197 mồ côi (mới — quan sát, chưa rõ chủ):** pid 69505, start 15:54Z, `-screen 0 2560x1440x24`, còn sống 16:16:29Z; không process clicktest/headed nào sở hữu. Làm chromium O8 của T8 không chạy được (exit=2, 0 bước). Không phải T56 (O8 xong 15:46:54Z), không phải T8. T10/parent xác định chủ (nghi P4 headed-parity / T4 chạy headed ~15:54Z). T8 không kill (không phải process của mình).
- **Src đổi giữa chừng (P1-271):** preview.tsx đổi 2 lần trong đợt (14:51:55Z trong S1 + 16:02:46Z sau harness); stabilizePreview.ts ghi lại byte-identical 16:05:22Z. Harness đo trên `e7075341`, O8 đo trên `30fe95fd` — hai bộ số thuộc 2 phiên bản src (xem §8). Không phải lỗi T8 (vite dev serve src hiện tại); ghi để T10/parent đối chiếu, và P1 nên báo trước khi sửa src giữa đợt đo nhạy.
- **GO giả không xuất hiện đợt này:** marker DECODE hiện liên tục 14:51:12Z → 15:32:33Z (T8 kiểm 5 mốc đều thấy hiện); GO 15:32:33Z có trong log P3 + vắng liên tục sau đó. Bài học (o)-270 vẫn đứng: chỉ kết luận GO khi có GO trong log P3 và/hoặc vắng liên tục + scan output.
- **Viết lại sau khi đóng:** theo dõi như các đợt 179/185 — kiểm lại aggregate sau vài phút (không thuộc phạm vi T8, ghi để parent nhớ).
