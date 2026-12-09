# PHASE9_ROUND240_T8_LIMITS.md — T8-240 (harness live / O8 / kẹt)

- Đợt: 240 (đợt thứ 48 thực chạy theo hướng mới — Editing Core, Audio Mixer tiếp nối; nested clips phase 1 (P1 chính) + volkey đo lại (P2); đợt 238 + 239 MẤT LƯỢT)
- Luồng: T8 (harness live 6/6 + O8 + chuỗi kẹt live)
- Mở lượt cron 03:35 +07 06/12/2026 (run `fd0e55a1-38cc-420c-8f63-7d4b3b00a075`) trên boot #191; **reboot #191→#192 lúc 21:34:33Z giữa đợt** (không lên kế hoạch, lần thứ 11 liên tiếp); harness chạy 2 lần: 84l10 webkit PASS trên #191 (chết theo reboot giữa pha 85m4) + chạy lại đầy đủ 6/6 trên #192.
- Hạn cứng: **23:35:51Z 05/12/2026** (đính chính: brief ghi nhầm "23:35:51Z 06/12" — T56-240 phát hiện, xem F-240-T56-8; điều phối xác nhận). Nộp cờ trước ~23:00Z 05/12.
- Nền dùng: agg-237 bản parent **98.487 B / `53e243bd`**, 17 bullet (a)–(q), ĐỢT SẠCH #23, tổng điền sẵn GIỮ 38, (q) parent-237 = 13 — T8 tự kiểm md5 lúc mở đợt 20:40Z (KHỚP brief) và kiểm lại trước khi nộp cờ 22:06Z (KHÔNG ĐỔI). GAP lúc mở `dec055a5` (1.692.759 B, tới §165); T01-240 append §166/§167 lúc 20:44:15Z → GAP **1.707.830 B / `74420718…`** — T8 kiểm lại 22:06Z (KHÔNG ĐỔI sau append; append hợp lệ theo bàn giao, xem §10).
- KHÔNG PUSH — chỉ stage. Không sửa aggregate/GAP/MEMORY.md/log. Mọi claim đều có số đo thật dưới đây.

## §1. Verdict — HARNESS 6/6 ĐẠT TRÊN #192; O8 WEBKIT FAIL ×2 (S1 + TARGET CRASHED, TÁI DIỄN Y HỆT 236) / CHROMIUM 21/21 PASS

- **F-240-T8-2: Harness 6/6 trên #192 — TẤT CẢ exit 0, live_diags=0, 0 FAIL.** WebKit 84l10/85m4/86n2-hb128 + Chromium 84l10/85m4/86n2-hb128, chạy 21:42:02–21:58:07Z trên boot #192 (bare cell — xem §5). ALL DONE 21:58:07Z: `webkit: 84l10=0 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0`. 0 phase-gate hold, 0 mid-window.
- **F-240-T8-3: Harness trên #191 — CHỈ 84l10 WEBKIT XONG (exit 0), CHẾT THEO REBOOT.** WebKit 84l10 21:30:44–21:32:37Z exit 0 (W1×3 + W2 + E4 PASS — xem §2a); driver bị reboot giết giữa pha 85m4 (lock vite 85m4 acquire 21:32:52Z không bao giờ được nhả — xem F-240-T8-8). Bằng chứng #191 đã lưu ở `smoke-boot191/` (summary + log 84l10 + waiter log + selfcheck).
- **O8 TRÊN #192 — WEBKIT FAIL ×2, CHROMIUM 21/21 PASS (O8 DONE 22:00:05Z, webkit1=2 webkit2=2 chromium=0):** WebKit attempt1 **exit=2** (S0 PASS 21:59:03.259Z → S1 FAIL 21:59:03.323Z "không đo được rect checkbox tự tạo proxy" → `page.setInputFiles: Target crashed`); WebKit attempt2 **exit=2** (S0 PASS 21:59:13.458Z → S1 FAIL 21:59:13.478Z → Target crashed — Y HỆT attempt1, tái diễn xác định, khác 236 ở chỗ attempt2 của 236 là S0 timeout 240 s); Chromium **21/21 PASS** (exit=0, 22:00:05Z; S1 PASS "checked=true → false, CDP mouse click lần 2"). **Chuỗi O8: 1 → 0.** Probe S1 CHẠY (khác 236) nhưng CHẾT "không thấy vite" — KHÔNG chẩn đoán được (a)/(b) (xem §3/F-240-T8-10).
- **F-240-T8-4: KHÔNG CÓ KẸT LIVE MỚI TRÊN #192** (xem §4): 0 WATCHDOG-137, 0 exit 124, 0 live-diag. #38/#36/84l10/E4: KHÔNG tái diễn (đề xuất 3→4, 7→8, 3→4, GIỮ 20); #39: KHÔNG tái diễn (đề xuất 0→1 — NHƯNG webkit 86n2 P5 có +4 restart ended-at-duration, xem F-240-T8-6, parent phán); #35: P3 PASS cả 2 engine + P4×3 + P5 sạch (đề xuất 16→17); 86n2-P1: P1 PASS cả 2 engine, pha hoàn thành (đề xuất 2→3). Kẹt cộng dồn **GIỮ 41**.
- **F-240-T8-5: T8 TỰ BÁO 0 VI PHẠM W1/DECODE.** Mọi lần ghi của T8 đều sau kiểm gate CLEAR (xem §7). Cửa DECODE #1 của P2 (20:48:22–~21:28:49Z, ~40 phút) làm T8 dừng ghi đúng 1 lần (gate-check selfcheck FAIL 20:48:23Z — KHÔNG ghi gì trong cửa).
- **F-240-T8-7: Reboot #191→#192 lúc 21:34:33Z** (btime 1796506473, boot_id `1dfd773f-9817-4575-93ec-6f84d5c759b1`; #191 sống 4.134 s = 1796506473 − 1796502339; KHÔNG lên kế hoạch, lần thứ 11 liên tiếp; điều phối kiểm trực tiếp và thông báo giữa đợt — khớp từng số). Reboot xảy ra ~2 phút SAU khi webkit 84l10 #191 xong (21:32:37Z) và giữa pha 85m4 — giết driver harness + waiter T8 + tiến trình giám sát (exec bị restart) — KHÔNG giết bằng chứng đã flush về cây goals (summary + log 84l10 + selfcheck #191). /tmp bị xóa theo reboot (fixture + log /tmp mất, đã rebuild lại sau reboot).
- **F-240-T8-8: T8 tự nhả lock vite cũ của #191 (21:41:59Z).** Lock vite 85m4 (acquire 21:32:52Z, ticket `1-1796506372670414741-69968-t8-round240`, pid 68102, port 5490, boot 360415f3) KHÔNG được trap nhả vì reboot giết driver giữa pha. T8 nhả bằng lệnh `release` của chính lock script sau khi kiểm: owner pid đã chết, vite trên cổng 5490: none, curl 000, gate CLEAR — lock ghi "ĐÃ NHẢ (giữ 547s)"; lock TRỐNG trước khi chạy lại harness trên #192. Tiền lệ F-237-T8-10 (cùng cơ chế, khác nguyên nhân: lần này reboot, lần trước T8 tự kill driver).
- **F-240-T8-9: Chạy harness #192 sau xác minh độc lập (không chờ waiter GATE-MET).** POSTBOOT #192 KHÔNG THỂ có trong đợt này (thuộc T56-241 — T56-240 chỉ làm POSTBOOT #188/#189/#190); T4 đã nộp cờ trước khi T8 chạy lại (waiter poll 1 lúc 21:41:41Z đã t4=1). Xác minh độc lập lúc launch 21:41:46Z: gate CLEAR + boot #192 qua /proc trực tiếp + vite lock TRỐNG (sau khi tự nhả lock cũ F-240-T8-8) + 0 process harness chạy. Tiền lệ F-237-T8-9.
- **F-240-T8-1: O8-GATE #192 — PASS POLL 1 BẰNG THAY THẾ CHUẨN (KHÔNG cần ngoại lệ mở rộng).** POSTBOOT #192 vắng (thuộc T56-241); thay thế chuẩn thỏa: harness 6/6 exit=0 trên CHÍNH boot #192 (ALL DONE 21:58:07Z sau BOOT-CHECK-OK của #192) + selfcheck-postboot #192 tồn tại (`smoke/selfcheck-postboot-240t8-boot1dfd773f.txt`). Log O8-GATE-PASS 21:58:53Z ghi `postboot=harness-6/6-on-boot (F-240-T8-1) gst_so=269 inspect=0 dpkg=2`. (Khác 237: thay thế mở rộng F-240-T8-1b đã chuẩn bị sẵn trong driver nhưng KHÔNG phải dùng.)

## §2. Harness — 2 lần chạy (boot #191: 84l10 webkit PASS rồi chết; boot #192: 6/6)

### 2a. Boot #191 — chỉ webkit 84l10 xong (bằng chứng lưu ở smoke-boot191/)

| Pha | Bắt đầu | Kết thúc | exit | live_diags | Kết quả |
|---|---|---|---|---|---|
| webkit 84l10 | 21:30:44Z | 21:32:37Z | 0 | 0 | KHÔNG FAIL |
| webkit 85m4 | ~21:32:52Z (lock acquire) | — | — | — | **CHẾT THEO REBOOT 21:34:33Z (không có phase line)** |
| webkit 86n2 / chromium ×3 | — | — | — | — | KHÔNG CHẠY |

- **84l10 trên #191:** W1-lần1 PASS (restart 0→1, delta=+1, playheadAfter 2.1→2.2, ct=2.267); W1-lần2 PASS (1→2, +1, 2.067→2.067, ct=2.167); W1-lần3 PASS (2→3, +1, 2.467→2.467, ct=2.469). W2 PASS (finalPlayhead 30, reachedEnd=true, Δ=0). E4 PASS (reachedEnd=true, restartAtEnd 3→3 sau 3 s, finalCt 4, ended=true, errors=[]). Report JSON ở /tmp — MẤT theo reboot; các dòng chi tiết còn trong `smoke-boot191/run-webkit-summary.txt` (flush sau pha).
- **RAM lúc bắt đầu #191** (summary snapshot): Balloon 3.718.556 kB, avail 2.068 MB. Sampler log /tmp MẤT theo reboot — không có n/min/max đầy đủ cho #191 (ghi rõ thiếu).

### 2b. Boot #192 — bảng chi tiết (driver duy nhất run-webkit-240t8.sh, TMP8=/tmp/t8-240-run)

| Pha | Bắt đầu | Kết thúc | exit | live_diags | Kết quả |
|---|---|---|---|---|---|
| webkit 84l10 | 21:42:14Z | 21:43:35Z | 0 | 0 | KHÔNG FAIL |
| webkit 85m4 | 21:43:50Z | 21:46:11Z | 0 | 0 | KHÔNG FAIL |
| webkit 86n2-hb128 | 21:46:26Z | 21:50:28Z | 0 | 0 | KHÔNG FAIL (*) |
| chromium 84l10 | 21:50:43Z | 21:51:44Z | 0 | 0 | KHÔNG FAIL |
| chromium 85m4 | 21:51:59Z | 21:54:00Z | 0 | 0 | KHÔNG FAIL |
| chromium 86n2-hb128 | 21:54:15Z | 21:58:07Z | 0 | 0 | KHÔNG FAIL |

(*) Xem F-240-T8-6: webkit 86n2 P5 có +4 restart ended-at-duration (extraCount=4) — script verdict ok=True (KẾT QUẢ: KHÔNG FAIL); không phải timeout/kẹt live.

ALLDONE 21:58:07Z. Tất cả 6 report JSON ok=true. WATCHDOG-137: 0; LIVE-DIAG-189: 0; FRESH-CONTENT-189: 0. PHASE-GATE-TONG-KET harness #192: kiểm=20, hold=0, mid-window=0. RAM sampler n=33 (21:42–21:58Z): balloon min 2.988.148 kB, max 5.080.876 kB (78,8% trần), mean 4.230.963 kB; avail min 940 MB, max 3.274 MB; pinned=0.

#### 84l10 (W1/W2/E4) — boot #192

- **WebKit:** W1-lần1 PASS (restart 0→1, delta=+1, playheadAfter 1.667→2.2, ct=2.3); W1-lần2 PASS (1→2, +1, 1.533→1.733, ct=2.042); W1-lần3 PASS (2→3, +1, 1.033→1.533, ct=1.6). W2 PASS (finalPlayhead 30, reachedEnd=true, Δ=0). E4 PASS (reachedEnd=true, restartAtEnd 3→3 sau 3 s, finalCt 4, ended=true, errors=[]).
- **Chromium:** W1-lần1 PASS (restart 0→1, delta=+1, playheadAfter 1.167→2.267, ct=2.271); W1-lần2 PASS (restart 2→4, delta=**+2** — gồm bắn lặp do ghi đè ended còn bật, artifact test, xem ghi chú dưới; playheadAfter 1.067→2.267, ct=2.21); W1-lần3 PASS (4→5, +1, 1.367→2.433, ct=2.453). W2 PASS (finalPlayhead 30, reachedEnd=true, Δ=0). E4 PASS (reachedEnd=true, restartAtEnd 6→6 sau 3 s, finalCt 4, ended=true, errors=[] — cùng mẫu 234/236/237).
- Ghi chú W1-lần2 chromium +2: chi tiết trong log pha ghi rõ "gồm bắn lặp do ghi đè ended còn bật — artifact test"; cùng mẫu 237 (chromium 86n2-lần2 +2). Script verdict ok=true. T8 ghi nhận, không tự sửa tiêu chí.
- File: `l10-scratch/l10-webkit-loop-w1-report.json` (webkit, finishedAt 21:43:29.855Z), `l10-scratch-chromium/l10-webkit-loop-w1-report.json` (chromium, finishedAt 21:51:41.853Z).

#### 85m4 (P1–P5) — boot #192

- **WebKit:** P1 PASS (không restart dư); P2 PASS (reset xong 821 ms); P3 PASS (0 restart); P4 ok=true (lần1 +1, ct=2.8; lần2 +1, ct=2.4; lần3 +1, ct=2.433); P5 PASS (frozen 0 mẫu, extraCount=0).
- **Chromium:** P1 PASS; P2 PASS (reset xong 509 ms); P3 PASS (0 restart); P4 ok=true (lần1 +2, ct=2.662; lần2 +1, ct=2.571; lần3 +1, ct=2.613); P5 PASS (frozen 0 mẫu, extraCount=0).
- File: `m4-scratch/m4-webkit-w7-report.json` (webkit, finishedAt 21:46:01.807Z), `m4-scratch-chromium/m4-webkit-w7-report.json` (chromium, finishedAt 21:53:58.166Z).

#### 86n2-hb128 (P1–P6) — boot #192

- **WebKit:** P1 PASS (đồng bộ 0,1 s; ép ended → restart 0→1); P2 PASS (reset xong 660 ms); P3 PASS (0 restart); P4 ok=true (lần1 +1, ct=2.133; lần2 +1, ct=2.367; lần3 +1, ct=2.133); **P5 CÓ-RESTART (+4) — xem F-240-T8-6**; P6 KHÔNG-KẸT (element phát thường suốt 90 s chờ — 0 restart).
- **Chromium:** P1 PASS; P2 PASS (reset xong 516 ms); P3 PASS (0 restart); P4 ok=true (lần1 +1, ct=2.111; lần2 +1, ct=2.639; lần3 +1, ct=2.63); P5 PASS (frozen 0 mẫu, extraCount=0); P6 KHÔNG-KẸT (0 restart trong 90 s).
- File: `n2-hb128-scratch/n2-webkit-w7-report.json` (webkit, finishedAt 21:50:20.043Z), `n2-hb128-scratch-chromium/n2-webkit-w7-report.json` (chromium, finishedAt 21:57:57.598Z).

### MD5 lúc đóng (từ extract-240t8.py — code không đổi so với 237)

- apps/web/src/preview.tsx `4ee77197`; apps/web/src/media.ts `ac89aeb2`; apps/web/vite.config.ts `ee80d093`; clicktest-84l10-webkit-loop-w1.mjs `16e5e957`; clicktest-85m4-webkit-w7-hb128.mjs `3fb2548b`; clicktest-86n2-webkit-w7.mjs `628088bd`; clicktest-86n2-webkit-w7-hb128.mjs `de925614`; clicktest-87o8-mask-track-webkit.mjs `4994b4fc`; clicktest-87o8-mask-track-headed.mjs `c8acd72e`. Y HỆT đợt 237 — không file nào trong 9 file đổi trong đợt 240 (P1/P2 làm ở file khác).

## §3. O8 — WEBKIT FAIL ×2 (S1 + TARGET CRASHED, TÁI DIỄN 236) / CHROMIUM 21/21 PASS, TRÊN #192 (O8 DONE 22:00:05Z, webkit1=2 webkit2=2 chromium=0)

- **O8-GATE:** PASS poll 1 lúc 21:58:53Z bằng thay thế CHUẨN (F-240-T8-1 — xem §1): postboot=harness-6/6-on-boot, gst_so=269 (debroot — hệ thống 0), inspect=0 (gst-inspect VANG trên cell trần — chỉ là chẩn đoán theo F-218-T8-2, không phải điều kiện gate), dpkg=2. BOOT-CHECK-OK trước gate (boot 1dfd773f, btime 1796506473). Lock vite acquire 21:58:53Z (không kẹt — lock đã trống sau F-240-T8-8).
- **WebKit attempt1 (pid 14355, stamp 21-58-54): exit=2, 21:59:04Z — S0 PASS, S1 FAIL, Target crashed.** S0 PASS (3 clip, media [mau-1.png, mau-2.png], project 1280x720) 21:59:03.259Z; **S1 FAIL 21:59:03.323Z** (chỉ 64 ms sau S0): `toggle={ok:false, method:"mouse", detail:"không đo được rect checkbox tự tạo proxy"}`; rồi `page.setInputFiles: Target crashed` (waiting for locator `.mediabin input[type='file']`). Report: `o8-webkit/o8w-clicktest-report-2026-12-05T21-58-54-1dfd773f-pid14355.json` (n=2, ok_true=1; file attempt1 1.511 B — cùng cỡ report attempt1 đợt 236).
- **WebKit attempt2 (pid 14558, stamp 21-59-06): exit=2, 21:59:14Z — Y HỆT attempt1.** S0 PASS 21:59:13.458Z; S1 FAIL 21:59:13.478Z (20 ms sau S0); Target crashed trên setInputFiles. Report n=2, ok_true=1, 1.511 B. Tái diễn XÁC ĐỊNH (cả 2 attempt cùng chữ ký, cùng khoảng thời gian ~10 s). Khác 236: attempt2 đợt 236 là S0 timeout 240 s (chế độ lỗi khác); đợt 240 cả 2 attempt cùng chế độ lỗi.
- **Chromium (pid 14719, stamp 21-59-14): exit=0, 22:00:05Z — 21/21 PASS, 0 fail.** S1 PASS ("checked=true → false, CDP mouse click lần 2"); S2–S7 PASS; E0 PASS (không lỗi JS/unhandledrejection). Report: `o8-chromium/o8-clicktest-report-2026-12-05T21-59-14-1dfd773f-pid14719.json` (21 results, ok_true=21, 12.400 B).
- **Probe S1 (PROBE-143T8): CHẠY nhưng CHẾT "không thấy vite" — KHÔNG chẩn đoán được (F-240-T8-10).** Driver chạy probe sau attempt1 FAIL (21:59:04Z); probe exit=2 sau 1 s: `[o8w] HARNESS LỖI: không thấy vite / Error: không thấy vite` (o8-s1-probe-240t8.mjs:263). Nguyên nhân: script O8 attempt1 tự tắt vite của nó khi thoát (exit=2) TRƯỚC khi driver chạy probe — probe cần vite :5560 còn sống nhưng vite đã chết. Khác 236 (probe không chạy do thiếu module eperm-retry.mjs): đợt 240 probe đã sửa module (chạy được tới bước kiểm vite) nhưng chết ở bước khác. **Kết quả: vẫn KHÔNG phân biệt được (a) renderer chết vs (b) label/checkbox vắng khỏi DOM** — khoảng trống chẩn đoán từ 236 CHƯA được lấp. Đề xuất đợt sau: chạy probe TRƯỚC khi attempt script tắt vite (giữ vite sống qua probe), hoặc probe tự khởi động vite riêng — cần parent duyệt vì đụng driver O8.
- **Screenshots:** WebKit attempt1/attempt2 có 9 file .png mỗi attempt + Chromium 9 file .png (trong /tmp — sẽ mất khi reboot; T10 lưu ý nếu cần đối chiếu ảnh thì phải lấy trước khi reboot) — KHÔNG stage (binary). Report JSON + log đã stage đủ (xem §11).
- **So với 236/237:** 236 WebKit FAIL (S1 + Target crashed / S0 timeout) trên #187 (cell trần); 237 WebKit 21/21 ×2 PASS trên #189 (cell khỏe, lib 6/6); 240 WebKit FAIL ×2 (S1 + Target crashed, cả 2 attempt) trên #192 (cell trần). **Tương quan cell trần ↔ O8 WebKit FAIL: 2/2 FAIL trên cell trần (#187, #192), 1/1 PASS trên cell khỏe (#189)** — ghi nhận làm giả thuyết (F-240-T8-6), CHƯA chứng minh nhân quả (không crash dump; dmesg EPERM; journalctl -k không entry). Harness headless WebKit 6/6 PASS trên cùng boot #192, cùng engine 27.2, cùng debroot → lỗi ở đường headed-O8 (Xvfb :189 + headed MiniBrowser 27.2 + setInputFiles), không phải lỗi WebKit nói chung; Chromium headed PASS S1 trên cùng DOM → không phải lỗi DOM/app (checkbox luôn render, MediaBin.tsx:581 — xem F-237-T8-6). **Chuỗi O8: 1 → 0.**
- **Phase-gate O8:** 12 kiểm (o8-acquire → o8-release + exit-flush) tất cả PASS, 0 hold, 0 mid-window (`phase-gate-240t8.log` 35 dòng — gồm harness 20 + O8 12 + driver-start/exit-flush; bản smoke đã đồng bộ từ /tmp sau gate-check 22:05:02Z).

## §4. Chuỗi kẹt live — phán tái diễn (đề xuất, parent quyết)

Nền (theo (j)-237 + T8-237 §4): #38 chain 3; #39 chain 0 (VỀ 0 đợt 237); #35 chain 16; #36 chain 7; 84l10 chuỗi sạch 3; 86n2-P1 chuỗi sạch 2; E4 GIỮ 20; kẹt cộng dồn GIỮ 41; O8 chain 1 (sau 237).

| Chuỗi | Tiêu chí | Bằng chứng đợt 240 | Phán đề xuất |
|---|---|---|---|
| #38 (84l10/sampleFor E4/playhead 0.733, 231) | W1 ×3 + W2 + E4 PASS | W1 ×3 + W2 + E4 PASS cả 2 engine trên #192; 84l10 webkit PASS trên #191 (W1×3 + W2 + E4) | KHÔNG tái diễn → **3 → 4** |
| #39 (86n2 P4 waitForPlaySync/playhead 0.233, 231) | P4-lần1 sync + P5/P6 | P4 ×3 PASS cả 2 engine trên #192 (lần1 sync: webkit ct=2.133, chromium ct=2.111); P6 KHÔNG-KẸT cả 2 engine; P5 chromium sạch (extraCount=0); P5 webkit +4 restart ended-at-duration — KHÔNG phải đóng băng waitForPlaySync (xem F-240-T8-6) | **KHÔNG tái diễn → 0 → 1** (parent phán, cân nhắc F-240-T8-6) |
| #35 (85m4 P3 waitForPlaySync 0.633) | P4 ×3 + P5 | P3 PASS cả 2 engine trên #192; P4 ×3 PASS cả 2 engine; P5 sạch cả 2 engine (extraCount=0, frozen 0) | KHÔNG tái diễn → **16 → 17** |
| #36 (84l10 W2-sampleFor V2) | W2 PASS | W2 PASS cả 2 engine trên #192; W2 PASS webkit #191 | KHÔNG tái diễn → **7 → 8** |
| 84l10 chuỗi sạch | 84l10 6/6 pha PASS | W1/W2/E4 PASS cả 2 engine #192; 84l10 webkit PASS #191 | **3 → 4** |
| 86n2-P1 chuỗi sạch | P1 PASS + pha hoàn thành | P1 PASS cả 2 engine #192, pha 86n2 hoàn thành 6/6 (khác 237: pha không hoàn thành trên #189 nên GIỮ 2) | **2 → 3** |
| E4 | Không stall E4 | E4 PASS cả 2 engine #192; E4 PASS webkit #191 | **GIỮ 20** |
| Kẹt cộng dồn | Không kẹt live mới | **0 kẹt live mới** (0 WATCHDOG-137, 0 exit 124, 0 live-diag trên cả 2 boot) | **GIỮ 41** |
| O8 | O8 xanh toàn bộ | WebKit FAIL ×2 trên #192 (S1 + Target crashed); Chromium 21/21 PASS | **1 → 0** |

### F-240-T8-6 — webkit 86n2 P5 CÓ-RESTART (+4): chi tiết + phán (T8 tự nêu, parent phán)

- **Số liệu:** P5 webkit 86n2 (21:47:xx–21:48:36Z): `extraCount=4`, `longestFrozenSeekSamples=3` (~0,6 s). 4 event đều `causeTag="ended-at-duration"`, `ct=30`, `dur=30` — clip chạm cuối 30 s rồi restart; `dtResetMs` = 31157 / 31728 / 33012 / 34236 (lần đầu 31,1 s sau reset; 3 lần sau trong ~3 s — bắn lặp, cùng mẫu chromium W1-lần2 +2). P5 chromium: extraCount=0, frozen 0. P5 85m4 cả 2 engine: extraCount=0, frozen 0. Script verdict: **ok=True** (`KẾT QUẢ: KHÔNG FAIL`).
- **Phân biệt với kẹt live:** 4 restart này là restart ở cuối clip (ended), KHÔNG phải đóng băng playhead trong waitForPlaySync (chữ ký #39: playhead đứng yên ~0,2–0,3 s, playing=true, HB128 elapsed tới 816 s). Không WATCHDOG-137, không timeout, không evaluate chết. Vì vậy T8 KHÔNG đếm là kẹt live mới (kẹt cộng dồn GIỮ 41) và đề xuất #39 KHÔNG tái diễn.
- **Nhưng T8 nêu rõ để parent phán:** P5 là pha "không restart dư trong 40 s sau reset" — +4 restart (dù là ended) không phải 0; đợt 237 webkit 86n2 P5 chỉ có frozen 2 mẫu, không ghi extraCount. Nếu parent coi +4 là P5 KHÔNG ĐẠT thì #39 không thăng (GIỮ 0) và 86n2-P1 có thể bị ảnh hưởng (P1 tự nó PASS, nhưng pha có điểm không sạch). T8 không tự kết luận.

## §5. Boot / POSTBOOT / waiter / reboot

- **F-240-T8-7: Reboot #191→#192 lúc 21:34:33Z** (btime 1796506473, boot_id `1dfd773f-9817-4575-93ec-6f84d5c759b1`; #191 sống 4.134 s = 1796506473 − 1796502339; KHÔNG lên kế hoạch, lần thứ 11 liên tiếp). Điều phối kiểm trực tiếp và thông báo giữa đợt — khớp từng số (giờ reboot, số lần, tuổi #191, btime/boot_id #192). Reboot xảy ra sau webkit 84l10 #191 xong (21:32:37Z) và giữa pha 85m4 (lock acquire 21:32:52Z) — giết driver harness (pid 68100) + waiter T8 (poll 47 cuối) + tiến trình giám sát (exec bị restart) — KHÔNG giết bằng chứng đã flush (summary + log 84l10 + selfcheck #191). /tmp bị xóa theo reboot (fixture + log /tmp mất, đã rebuild lại sau reboot).
- **Ghi chú đồng hồ:** wall clock chạy NHANH (tiền lệ (l)-235: ~33 s). Dấu hiệu đợt này: waiter poll 47 ghi "21:34:47Z" trong khi btime #192 = 21:34:33Z (uptime -s + /proc/uptime đều khớp 21:34:33Z) — poll 47 thực ra chạy trước reboot theo giờ thật, wall clock nhanh ~15–30 s. Mọi so sánh mtime xuyên luồng mang độ bất định này.
- **Boot #192 là CELL TRẦN (như #187 đợt 237):** selfcheck 21:41:12Z — lib 6/6 THIẾU, GST hệ thống 0 plugin, gst-inspect VANG, dpkg.log 2 dòng, apt cache 0 .deb, lists 3, Balloon 3.286.760 kB, avail 2.449 MB. Debroot còn nguyên (269 plugin GST) + Playwright browsers còn nguyên (chromium-1254, webkit-2388, firefox-1572, ffmpeg) + vite bin OK → harness WebKit chạy NHỜ debroot (tiền lệ F-197-T8-1 trên #187) và 6/6 PASS. POSTBOOT #192 không tồn tại trong đợt (thuộc T56-241; T56-240 chỉ làm POSTBOOT #188/#189/#190 — đều UNDETERMINED fail-closed, xem §9). T56-240: ENOSPC #191 thô 46 dòng @21:29:13Z (FINAL thuộc T2-240).
- **Boot #191 là cell khỏe:** selfcheck 21:29:06Z — lib 6/6 CÓ, gst-inspect 1.624 dòng, plugin dir 269 .so, dpkg.log 1.519 dòng, apt cache 175 .deb, lists 37, Balloon 4.205.632 kB, avail 772 MB. (T01-240 survey 12/12 nguồn khớp cho #191 — xem §9.)
- **F-240-T8-8: Lock vite cũ (xem §1).** T8 tự nhả 21:41:59Z (giữ 547 s) sau khi kiểm gate CLEAR + owner pid chết + không vite nào chạy + curl 000 cả 2 cổng.
- **Waiter 2 phiên:** phiên #191 (khởi động 20:48:45Z, pid 49034, deadline 23:00Z): poll 1–47 (20:48:45–21:34:47Z giờ tường), t4=0 suốt (T4 chưa nộp lúc đó), postboot240=0 suốt; **chết cùng reboot 21:34:33Z, trước deadline — KHÔNG in GATE-NOT-MET**. Phiên #192 (khởi động 21:41:41Z, pid 7987, deadline 23:00Z): poll 1 đã t4=1 (T4 nộp cờ trước reboot — .done còn trên đĩa sau reboot); postboot240=0 suốt (POSTBOOT #192 không tồn tại trong đợt — thuộc T56-241); 67 polls tới lúc extract (~22:01Z); **vẫn chạy lúc T8 đóng, deadline 23:00Z** — GATE-MET không bao giờ đạt trong đợt này (thiếu postboot); T10/parent đọc log cuối ở `smoke/wait-gate-240t8.log`. Các poll trong cửa DECODE được đệm trong bộ nhớ và xả khi marker vắng (cơ chế F-225-T8-9).
- **Harness #192 chạy sau xác minh độc lập (F-240-T8-9):** gate CLEAR 21:41:46Z + T4 .done đã có + boot #192 qua /proc trực tiếp (boot_id 1dfd773f, btime 1796506473) + vite lock TRỐNG (sau F-240-T8-8) + không process harness nào chạy.
- **Bootcheck driver:** BOOT-CHECK-OK cả 2 lần chạy harness (#191 + #192) và O8 (21:58:53Z, boot 1dfd773f).

## §6. Test suite — chạy trên #191, chạy lại trên #192 sau reboot

- **Trên #191 (20:44–20:48Z, gate CLEAR; trước khi DECODE #1 mở 20:48:22Z):** bootcheck 15/15 (20:46:05Z); waiter-glob 18/18 (boot test=360415f3); fail-loud 29/29; selfcheck-postboot #191 (xem §5); fixture rebuild rc=0 (21:29:20Z — SAU khi DECODE đóng; md5 khớp đợt 125: hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a` ×3 bản byte-identical, g-4s `a1fb8549`, blend `f1e277f0`/`f4c35a6a`); replay pre-check 4/4 ĐẠT (replay-1c C5.1 21:30:00Z; replay-f-fix V2+V4 15/15 FP 0; replay-wallclock V5 ĐẠT; planb-b2-offline 8/8 21:30:11Z). 0 `__pycache__`/`.pyc` sau các lần chạy replay (script replay chạy với PYTHONDONTWRITEBYTECODE=1).
- **Trên #192 (21:37–21:41Z, sau reboot, gate CLEAR):** bootcheck **15/15**; waiter-glob **18/18** (boot test=1dfd773f); fail-loud **30/30** (xem ghi chú dưới); fixture rebuild rc=0 (21:40:45Z; md5 Y HỆT #191); selfcheck-postboot #192 (xem §5 — cell trần). **Replay pre-check KHÔNG chạy lại trên #192** (phân tích log tĩnh cũ, kết quả không đổi theo boot; 4/4 ĐẠT từ #191 vẫn đứng — tiền lệ 236/237).
- **Ghi chú fail-loud 29 → 30:** trên #191 là 29/29, trên #192 là 30/30 (0 FAIL cả hai). Cùng mẫu 237 (#188: 29, #189: 30) — chênh 1 test chưa xác định nguyên nhân (có thể test phụ thuộc thời gian; script đếm test theo driver file, không đổi giữa 2 lần chạy). Không ảnh hưởng verdict (0 FAIL).
- **Sampler #192** (`smoke/ram-240t8-webkit.log`, n=33): balloon min 2.988.148 kB, max 5.080.876 kB (78,8% trần), mean 4.230.963 kB; avail min 940 MB, max 3.274 MB; pinned=0. (Thấp hơn #189 đợt 237 — 93,6% — vì #192 là cell trần, ít tiến trình nền.)
- **Lỗi relabel — KHÔNG CÓ đợt này.** Cây 240 copy từ 237 đã sửa đủ: TMP8 `/tmp/t8-240-run` đúng cả 2 lần chạy; nhãn log waiter "WAIT-GATE-240T8-START" đúng; O8 driver HF đã sửa sang goals path (lỗi suýt sót: bản copy ban đầu vẫn trỏ repo hidden_files — đã sửa trước khi chạy, xem §11).

## §7. W1/DECODE — cửa quan sát + kỷ luật ghi của T8

- **Cửa DECODE #1 (P2 volkey, theo P2-240 §3.9 + quan sát của T8): 20:48:22–~21:28:49Z (~40 phút).** P2 mở marker 20:48:22Z (volkey attempt 1 của P2 VOID vì chồng cửa từ 20:48:22Z); T8 phát hiện marker lúc gate-check selfcheck 20:48:23Z (FAIL lan1) và DỪNG ghi ngay — lần ghi cuối trước cửa là fail-loud xong 20:48:20Z (2 s trước khi marker mở). T8 KHÔNG ghi file nào trong cửa này (chỉ chờ + kiểm marker, read-only; waiter chạy nền, poll đệm trong bộ nhớ theo F-225-T8-9). Marker gỡ ~21:28:49Z (vòng chờ của T8 báo MARKER-CLEAR sau 81 poll × 30 s).
- **Cửa W1a của T4 (theo T4-240 §7.2): 21:25:08–21:28:41Z** (attempt1 yên #105, marker att1 21:25:08.884Z; attempt-done 21:28:41.735Z) — nằm trong đuôi cửa DECODE #1. T8 không ghi trong cửa này (đang chờ DECODE).
- **Trong lúc harness #191 (21:30:44–21:32:37Z) + harness #192 (21:42:02–21:58:07Z) + O8 (21:58:53–22:00:05Z):** 0 cửa DECODE/W1 nào mở tại biên pha (phase-gate kiểm 20 lần harness #192 + 12 lần O8, hold=0, mid-window=0). T4 đã nộp cờ trước khi T8 chạy lại harness (waiter poll 1 lúc 21:41:41Z đã t4=1); T4 quét W1 lần 2 sau reboot (21:35:52Z) là đọc mtime/birth trên đĩa, không mở marker. P2 đã nộp cờ (volkey xong trước 21:58Z — T8 không ghi trong lúc P2 đo).
- **T8 TỰ BÁO 0 VI PHẠM (F-240-T8-5):** mọi lần ghi của T8 trong đợt đều sau kiểm gate CLEAR, liệt kê đầy đủ:
  - 20:40–20:44Z (gate CLEAR): lập cây 240 (copy script + relabel + sửa O8 exception F-240-T8-1 + sửa HF sang goals + sửa EXPECT_BOOT #191).
  - 20:44:46–20:48:20Z (gate CLEAR lúc bắt đầu; DECODE #1 mở 20:48:22Z SAU khi xong): test suite #191 (bootcheck/waiter-glob/fail-loud).
  - 20:48:23Z: gate-check selfcheck FAIL (DECODE hiện) → DỪNG, không ghi (ghi nhận lần chặn này).
  - 20:48:45Z: khởi động waiter phiên #191 — lúc DECODE hiện nhưng waiter chỉ đệm poll trong bộ nhớ (F-225-T8-9), flush ra file khi marker vắng.
  - 21:29:06–21:30:11Z (gate CLEAR sau khi DECODE gỡ 21:28:49Z): selfcheck #191 + fixture rebuild + replay pre-check.
  - 21:30:36–21:30:40Z (gate CLEAR): xác minh độc lập + launch harness #191.
  - 21:36:47Z (gate CLEAR — kiểm sau reboot): sao lưu bằng chứng #191 → smoke-boot191/.
  - 21:37:00Z (gate CLEAR): đổi EXPECT_BOOT sang #192 + sửa comment (chỉ sửa file script của chính T8 trong cây goals).
  - 21:37:14–21:41:13Z (gate CLEAR từng khối): test suite #192 + fixture rebuild + selfcheck #192.
  - 21:41:41Z: khởi động waiter phiên #192 (deadline 23:00Z).
  - 21:41:59Z (gate CLEAR — kiểm trước khi nhả): nhả lock vite cũ (F-240-T8-8).
  - 21:42:02Z (gate CLEAR 21:41:46Z): launch harness #192.
  - 21:58:41Z (gate CLEAR): launch O8 driver.
  - 22:05:02Z (gate CLEAR): đồng bộ phase-gate log → smoke/ + copy o8 log.
  - 22:06:10Z (gate CLEAR): ghi LIMITS + .done + paths (sau kiểm md5 nền lần cuối).
- **Vi phạm của luồng khác T8 ghi nhận (đọc-only, parent/T10 phán):** P2-240 volkey attempt 1 VOID (chồng DECODE #1 — P2 tự ghi); T4-240 F-240-T4-16 (reboot giữa hậu xử lý — T4 tự ghi, không mất số đo). T8 không phán số của ai.

## §8. F-240-T8-1 — Ngoại lệ O8-GATE cho #192 (T8 tự quyết, parent phán) — KẾT QUẢ: GATE PASS POLL 1 (21:58:53Z) BẰNG THAY THẾ CHUẨN

- **Vấn đề:** O8-GATE yêu cầu POSTBOOT chứa boot hiện tại + gst_so ≥ 200. Trên #192, POSTBOOT KHÔNG THỂ có (thuộc T56-241 theo bàn giao đợt 240; T56-240 chỉ làm POSTBOOT #188/#189/#190). GST hệ thống = 0 (cell trần) nhưng GST qua debroot = 269 .so (đủ).
- **Quyết định của T8:** áp dụng ngoại lệ theo đúng tiền lệ F-236-T8-1/F-237-T8-1 (parent CHẤP NHẬN ở 236/237): khi O8_PB=0, chấp nhận thay thế bằng xác minh ĐO TRỰC TIẾP trên chính boot hiện tại: (a) harness 6/6 exit=0 trên CHÍNH boot này; (b) selfcheck-postboot cho boot này tồn tại. Cả 2 điều kiện đều thỏa ĐẦY ĐỦ trên #192 (khác 237, khi điều kiện (a) không thỏa và phải dùng thay thế MỞ RỘNG). Ghi rõ nguồn thay thế vào log: `postboot=harness-6/6-on-boot (F-240-T8-1)`.
- **Thay thế MỞ RỘNG F-240-T8-1b đã chuẩn bị nhưng KHÔNG dùng:** driver có sẵn nhánh broadened (harness đã chạy trên #192 + selfcheck #192 + 84l10 PASS #192, ghi rõ exit-code thật) phòng trường hợp harness không 6/6 — không kích hoạt vì harness 6/6. Ghi nhận để parent biết nhánh này tồn tại nhưng không dùng.
- **Phạm vi:** chỉ áp dụng khi POSTBOOT thật vắng; không sửa logic O8 gốc (script clicktest-87o8 gốc KHÔNG sửa); không bỏ qua BOOT-CHECK (vẫn BOOT-CHECK-OK trước gate); không tự viết POSTBOOT (T8 KHÔNG tạo file POSTBOOT nào cho #191/#192). **Đề xuất parent CHẤP NHẬN ngoại lệ này** (điều kiện chuẩn thỏa đầy đủ, không phải mở rộng như 237).

## §9. Đối chiếu chéo (chỉ đọc LIMITS luồng khác — T8 không sửa số của ai)

- **T01-240 (LIMITS + .done):** boot #191 xác nhận 12/12 nguồn khớp; #190 tái dựng (sống 10.257 s, reboot lần 9 → 10); GAP §166 (đợt 237) + §167 (238/239 mất lượt) đã append dạng section đầy đủ lúc 20:44:15Z → GAP 1.707.830 B / `74420718…`; marker đề xuất 127 → 129 (cách đọc A, dự phòng 128; #189 vẫn chưa được tính).
- **P1-240 (LIMITS + .done):** Verdict **CHẤP NHẬN CÓ ĐIỀU KIỆN** (nested clips phase 1 — nhiều lá bị chặn bởi 2 bug; verdict B: ĐẠT).
- **P2-240 (LIMITS + .done):** tone 0/56 ĐẠT (max 0,048686 dB — chuỗi 0/56 1 → 2, đợt sạch thứ 2 liên tiếp); vid 0/28 ĐẠT (max 0,047530 dB); volkey case A 2/2 ≤0,30 dB, max 0,225 dB — ĐẠT; case B (P1 kfvol237) max 0,075 dB; đồng hồ 0,57–1,00× — F-227-P2-2 GIỮ MỞ; (A) cơ chế ĐẠT lần 3, đồng hồ KHÔNG ĐẠT; volkey attempt 1 VOID (chồng DECODE #1); reboot #191→#192 giữa đợt 21:34:33Z.
- **P3-240 (LIMITS + .done):** CHẤP NHẬN CÓ ĐIỀU KIỆN; FULL PASS KHÔNG; J live ph1 29/29 rebuild, 0 trượt.
- **P4-240 (LIMITS + .done):** harness 55/56 ×3 (chỉ N2a, lần thứ 42, bit-identical với 206–237).
- **T2-240 (LIMITS + .done):** mù #79 / ENOSPC #188 FINAL + #189/#190/#191 / (m) #187/#188 FINAL / EPERM #155 / hole #35 / (m) #56 attempt 79 / evidence #102 (T8 không đối chiếu sâu từng số; T10/parent kiểm).
- **T4-240 (LIMITS + .done):** yên #105 **1/1 ĐẠT** (att1 hợp lệ ngay lần đầu); W1a 21:25:08–21:28:41Z; reboot #191→#192 sau khi đo xong (poller thoát 21:29:12Z, reboot 21:34:33Z — không mất số đo); header poller deadline ĐÚNG 22:30Z (đính chính F-237-T4-16).
- **T5-240 (LIMITS + .done):** Replay #187 — REPLAY KHÔNG CHẠY (0/172, không repair) — ĐỀ XUẤT, parent quyết CHÍNH THỨC hay KHÔNG ĐỦ DỮ KIỆN.
- **T56-240 (LIMITS + .done):** POSTBOOT #188/#189/#190 đều **UNDETERMINED** (fail-closed); quan sát #191 postboot check-only exit 0 lúc 20:47:16Z (KHÔNG phải POSTBOOT #191 chính thức — thuộc T56-241); điều tra watcher-236 ĐÃ ĐÓNG; ENOSPC #191 thô 46 dòng @21:29:13Z; DR chưa hồi sinh — bị chặn.
- **T7-240 (LIMITS + .done):** CA #69/#70/#71 ĐỀU KHÔNG TÍNH (đề xuất, NHẠY); OUTAGE MỚI #19.
- **T9-240: CHƯA NỘP CỜ lúc T8 đóng (22:09Z)** — T10 lưu ý.
- **Đồng hồ:** wall clock chạy NHANH ~15–33 s (xem §5) — mọi so sánh mtime xuyên luồng mang độ bất định này.

## §10. Provenance (T8 GHI LẠI, KHÔNG PHÁN nguồn gốc aggregate)

- **Nền 237 T8 tự kiểm:** agg-237 98.487 B / `53e243bd` lúc 20:40Z (KHỚP brief) và kiểm lại 22:06Z trước khi nộp cờ (KHÔNG ĐỔI). GAP đổi 20:44:15Z: 1.692.759 B / `dec055a5` → 1.707.830 B / `744207185bd9e69a1de02f709e7e8851` (T01-240 append §166/§167 — công việc theo bàn giao, hợp lệ; agg-234/235/236/237 KHÔNG đổi). T8 KHÔNG quan sát thấy lần lật aggregate nào trong đợt 240.
- **Hạn cứng đính chính:** brief ghi "23:35:51Z 06/12" là SAI ngày (T56-240 phát hiện, F-240-T56-8); hạn đúng **23:35:51Z 05/12/2026** (epoch 1796513751) = 06:35:51 +07 06/12 — điều phối xác nhận giữa đợt. T8 dùng hạn đúng từ đầu (kế hoạch nộp cờ ~23:00Z 05/12).
- **(q) neo cho đợt 240 (theo (q)-237 của parent + P4-237):** parent-231 = 1, T10-232 = 2, parent-232 = 3, T10-233 = 4, parent-233 = 5, T10-234 = 6, parent-234 = 7, T10-235 = 8, parent-235 = 9, T10-236 = 10, parent-236 = 11, T10-237 = 12, parent-237 = 13. **T10-240/parent phán chuỗi sau đợt này** (T8 không tự gán số (q) mới).

## §11. Trạng thái nộp cờ + bằng chứng (lúc T8 đóng, 22:09Z)

- **11/12 cờ đã nộp + T8 = 12/12 (đủ khi T9 nộp — T9 CHƯA NỘP lúc T8 đóng):** P1, P2, P3, P4, T01, T2, T4, T5, T56, T7 (LIMITS + .done) + T8 (LIMITS này). T9 CHƯA CÓ file `PHASE9_ROUND240_T9_LIMITS.md` — T10 lưu ý. T10 đang đóng.
- **F-numbers T8-240 (tóm tắt):** F-240-T8-1 (ngoại lệ O8-GATE #192 — thay thế CHUẨN, GATE PASS poll 1, xem §8; nhánh mở rộng F-240-T8-1b chuẩn bị sẵn nhưng KHÔNG dùng); F-240-T8-2 (harness 6/6 #192); F-240-T8-3 (harness #191: 84l10 PASS rồi chết theo reboot); F-240-T8-4 (O8 WebKit FAIL ×2, S1 + Target crashed; Chromium 21/21; O8 1→0); F-240-T8-5 (T8 0 vi phạm); F-240-T8-6 (webkit 86n2 P5 +4 restart ended-at-duration + tương quan cell trần ↔ O8 WebKit FAIL 2/2 vs 1/1); F-240-T8-7 (reboot #191→#192 21:34:33Z, lần 11 liên tiếp); F-240-T8-8 (tự nhả lock vite cũ 21:41:59Z); F-240-T8-9 (chạy harness #192 sau xác minh độc lập); F-240-T8-10 (probe S1 chạy nhưng chết "không thấy vite" — không chẩn đoán được (a)/(b)); F-240-T8-11 (cửa DECODE #1 ~40 phút làm T8 dừng ghi — ghi nhận, không phải vi phạm).
- **Đề xuất T10/parent khi đóng đợt 240 (phần T8):**
  - (a) Harness: 6/6 ĐẠT trên #192 (ALL DONE 21:58:07Z); trên #191 chỉ 84l10 webkit PASS rồi chết theo reboot (bằng chứng ở smoke-boot191/).
  - (b) O8: WebKit FAIL ×2 (S1 + Target crashed, tái diễn y hệt 236, cả 2 attempt) / Chromium 21/21 PASS trên #192 (O8 DONE 22:00:05Z); chuỗi O8 **1 → 0**; probe S1 chạy nhưng chết "không thấy vite" (F-240-T8-10).
  - (c) Chuỗi kẹt: #38 3→4, #39 0→1 (cân nhắc F-240-T8-6), #35 16→17, #36 7→8; 84l10 sạch 3→4; 86n2-P1 sạch 2→3; E4 GIỮ 20; kẹt cộng dồn GIỮ 41; O8 1→0.
  - (d) Phán F-240-T8-1 (ngoại lệ O8-GATE #192, thay thế CHUẨN — T8 đề xuất CHẤP NHẬN) + F-240-T8-9 (chạy harness sau xác minh độc lập) + F-240-T8-8 (tự nhả lock vite cũ).
  - (e) Phán F-240-T8-6: webkit 86n2 P5 +4 restart ended-at-duration có tính là P5 không sạch (ảnh hưởng #39/86n2-P1) hay chỉ là artifact test.
  - (f) Ghi nhận reboot #191→#192 (lần thứ 11 liên tiếp, #191 sống 4.134 s) + #192 là cell trần (POSTBOOT #192 thuộc T56-241) + waiter 2 phiên (phiên #191 chết theo reboot, phiên #192 vẫn chạy tới deadline 23:00Z).
  - (g) Ghi nhận tương quan cell trần ↔ O8 WebKit FAIL (2/2 FAIL trên #187/#192, 1/1 PASS trên #189) — giả thuyết, chưa chứng minh.
  - (h) Phán F-240-T8-10 (probe S1 chết "không thấy vite") + đề xuất sửa driver probe đợt sau (giữ vite sống qua probe).
  - (i) T9 CHƯA NỘP CỜ lúc T8 đóng — T10 xác minh trước khi đóng sổ.
- **Bằng chứng trong `hidden_files/round240-t8/` (goals; file text stage, KHÔNG stage png/mp4/chrome-userdata/.pyc):**
  - Script/driver: `run-webkit-240t8.sh`, `run-chromium-240t8.sh` (bản legacy, không dùng đợt này), `o8-driver-240t8.sh` (đã sửa F-240-T8-1 + HF goals + boot #192), `o8-s1-probe-240t8.mjs`, `eperm-retry.mjs`, `phase-gate-240t8.sh`, `marker-gate-240t8.sh`, `gate-check-240t8.sh`, `wait-gate-240t8.sh`, `check-fresh-240t8.py`, `extract-240t8.py`, `diag-stall-240t8.sh`, `rebuild-fixtures-240t8.sh`, `selfcheck-postboot-240t8.sh`, `test-bootcheck-waiter-240t8.sh`, `test-fail-loud-240t8.sh`, `test-waiter-glob-240t8.sh`, `replay-1c-240t8.py`, `replay-f-fix-240t8.py`, `replay-wallclock-240t8.py`, `planb-b2-offline-240t8.py`, `launch-test-webkit-240t8.mjs`.
  - smoke/: `run-webkit-summary.txt` (#192 — LƯU Ý: file này APPEND cả 2 lần chạy: phần #191 84l10 ở đầu (do trap flush #191 append) + toàn bộ #192 sau đó; extract đọc match ĐẦU TIÊN nên 84l10 webkit hiện giờ #191 — số #192 đúng là start 21:42:14Z exit 0 end 21:43:35Z, xem §2b), `phase-gate-240t8.log` (35 dòng, harness + O8), `wait-gate-240t8.log` (waiter phiên #192), `test-bootcheck-waiter-240t8.log`, `selfcheck-postboot-240t8-boot360415f3.txt` (#191) + `selfcheck-postboot-240t8-boot1dfd773f.txt` (#192), `ram-240t8-webkit.log` (#192, n=33), `extract-240t8-out.txt`, `attempt1/` (6 log pha #192 + summary), `o8-240t8.log` (ở root cây — xem dưới), `o8-lock.log` (ở root).
  - smoke-boot191/: `run-webkit-summary.txt` (chỉ phần #191), `run-webkit-84l10.log`, `wait-gate-240t8-boot360415f3.log` (47 polls), `phase-gate-240t8.log`, `selfcheck-postboot-240t8-boot360415f3.txt`.
  - Root cây: `o8-240t8.log`, `o8-lock.log`, `phase-gate-240t8.log` (35 dòng — bản đầy đủ), `o8-webkit/` (report attempt1/attempt2 + bridge + vite log), `o8-chromium/` (report + bridge + chrome + vite log), `o8-probe/` (fixture + report lỗi probe), `l10-scratch/` + `l10-scratch-chromium/` + `m4-scratch/` + `m4-scratch-chromium/` + `n2-hb128-scratch/` + `n2-hb128-scratch-chromium/` (report JSON + run log + dev-url.txt).
  - KHÔNG stage: `*.png` (screenshot pha + O8, 9 file/attempt), `*.mp4` (fixture), `chrome-userdata/`, `__pycache__`/`.pyc` (0 file — đã kiểm).
- **Nguồn:** GAP `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md` (trước append `dec055a5`; sau append §166/§167 `74420718…`); aggregate-237 `docs/PHASE9_ROUND237_LIMITS.md` (§14.2 parent, 98.487 B / `53e243bd`, 17 bullet — tự kiểm md5 2 lần); LIMITS T8-237 `docs/PHASE9_ROUND237_T8_LIMITS.md`; thư mục làm việc `~/workspace/goals/capcut-clone-video-editor/hidden_files/round240-t8/`.
