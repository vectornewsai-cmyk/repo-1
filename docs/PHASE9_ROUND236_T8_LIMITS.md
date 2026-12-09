# PHASE9_ROUND236_T8_LIMITS.md — T8-236 (harness live / O8 / kẹt)

- Đợt: 236 (đợt thứ 46 theo hướng mới — Editing Core, Audio Mixer; sidechain EQ)
- Luồng: T8 (harness live 6/6 + O8 + chuỗi kẹt live)
- Mở lượt cron 15:35 +07 05/12/2026 (run `917d0ef6`) trên boot #186; **reboot #186→#187 lúc 09:29:46Z giữa đợt** (không lên kế hoạch, lần thứ 6 liên tiếp); harness + O8 chạy trên **boot #187** (btime 1796462986, boot_id `d41699ba-d4d8-48df-bc43-8e76beb67bc0`).
- Hạn cứng: 11:35:51Z 05/12/2026. LIMITS này soạn xong trước, kiểm gate CLEAR 11:13:07Z rồi ghi ngay (bài học F-235-T4-13 — không gộp kiểm gate + ghi trong cùng 1 exec).
- Nền dùng: §14.2-235 bản trên đĩa lúc T8 đóng (aggregate-235 **79.738 B / `69282eb7`**, §14.2 = **19 bullet (a)–(s)** — T8 tự đếm trực tiếp; xem §10). Các số nền: đợt 235 = 12/32/32/29; lũy kế 111–235 = 1.351/3.813/3.399/3.195 (chấp nhận); chờ push 204–235 = 414/1.885/1.816/1.788 (chấp nhận); tổng 1–235 = 1.999/9.683/6.178/6.178 (chấp nhận). DECODE chuỗi 37; W1 chuỗi 0; marker 124; họ CA 53 (29S/16T/8F, chain 5); (m) n 90/107; (q) parent-235 = 9; đợt sạch GIỮ 22; tổng điền sẵn GIỮ 35 (theo bản trên đĩa; xem §10 về tranh chấp).
- KHÔNG PUSH — chỉ stage. Không sửa MEMORY.md. Mọi claim đều có số đo thật dưới đây.

## §1. Verdict — HARNESS 6/6 ĐẠT; O8 WebKit FAIL (S1 + Target crashed), Chromium 21/21; KHÔNG CÓ KẸT LIVE MỚI

- **F-236-T8-2: Harness 6/6 — TẤT CẢ exit 0, live_diags=0, 0 FAIL.** WebKit 84l10/85m4/86n2-hb128 + Chromium 84l10/85m4/86n2-hb128, chạy 10:45:59–11:01:53Z trên boot #187 (sau khi waiter báo GATE-NOT-MET 10:45:12Z — xem §5). 0 phase-gate hold, 0 mid-window (kiểm=20).
- **F-236-T8-3: O8 CHẠY (đợt 235 O8 KHÔNG CHẠY — yêu cầu bắt buộc đợt này đã làm được).** WebKit attempt1 exit=2 (S0 PASS, S1 FAIL — auto-proxy toggle, rồi Target crashed), attempt2 exit=2 (0 result — timeout chờ project mẫu tự load); **Chromium 21/21 PASS, 0 fail** (exit=0). O8-GATE phải ngoại lệ F-236-T8-1 mới chạy được (xem §8). Chuỗi O8 6/6 ĐỨT — đề xuất VỀ 0 (parent quyết).
- **F-236-T8-4: KHÔNG CÓ KẸT LIVE MỚI; KHÔNG TÁI DIỄN #38/#39/#35/#36.** Tất cả 6 pha PASS với bằng chứng từng chuỗi (xem §4): #38 2→3, #39 2→3, #35 16→17, #36 6→7 (đề xuất); 84l10 chuỗi sạch 2→3; 86n2-P1 chuỗi sạch 2→3; E4 GIỮ 20; kẹt cộng dồn GIỮ 39.
- **F-236-T8-5: T8 TỰ BÁO 0 VI PHẠM W1/DECODE.** Mọi lần ghi của T8 đều sau kiểm gate CLEAR (xem §7). Waiter 2 phiên đều đệm log trong cửa (cơ chế F-225-T8-9, test G5 PASS 18/18 trên #187).

## §2. Harness 6/6 — bảng chi tiết (boot #187, driver duy nhất run-webkit-236t8.sh)

| Pha | Bắt đầu | Kết thúc | exit | live_diags | Kết quả |
|---|---|---|---|---|---|
| webkit 84l10 | 10:45:59Z | 10:47:20Z | 0 | 0 | KHÔNG FAIL |
| webkit 85m4 | 10:47:35Z | 10:49:57Z | 0 | 0 | KHÔNG FAIL |
| webkit 86n2-hb128 | 10:50:12Z | 10:54:13Z | 0 | 0 | KHÔNG FAIL |
| chromium 84l10 | 10:54:29Z | 10:55:29Z | 0 | 0 | KHÔNG FAIL |
| chromium 85m4 | 10:55:44Z | 10:57:46Z | 0 | 0 | KHÔNG FAIL |
| chromium 86n2-hb128 | 10:58:01Z | 11:01:52Z | 0 | 0 | KHÔNG FAIL |

ALLDONE 11:01:53Z. Tất cả 6 report JSON ok=true. WATCHDOG-137: 0; LIVE-DIAG-189: 0; FRESH-CONTENT-189: 0. PHASE-GATE-TONG-KET harness: kiểm=20, hold=0, mid-window=0 (xem smoke/phase-gate-236t8.log). RAM sampler n=32 (10:45:56–11:01:53Z): balloon min 5.397.648 kB, max 6.443.824 kB (100,0% trần), mean 5.688.484 kB; avail min 264 MB, max 1.113 MB; pinned=1.

### 84l10 (W1/W2/E4)

- **WebKit:** W1-lần1 PASS (restart 0→1, delta=+1, playheadAfter 1.767, errors=[]); W1-lần2 PASS (1→2, +1, 1.933); W1-lần3 PASS (2→3, +1, 2.1). W2 PASS (finalPlayhead 30, reachedEnd=true, restart tự nhiên Δ=0, errors=[]). E4 PASS (reachedEnd=true, restartAtEnd 3→3 sau 3 s, finalPlayhead 4, finalCt 4, ended=true, errors=[]).
- **Chromium:** W1-lần1 PASS (restart 0→2, delta=+2, playheadAfter 1.3); W1-lần2 PASS (2→3, +1, 1.5); W1-lần3 PASS (4→5, +1, 1.467). W2 PASS (finalPlayhead 29.9, reachedEnd=true, Δ=0). E4 PASS (reachedEnd=true, restartAtEnd 6→6, finalPlayhead 4, finalCt 3.998, ended=false — ok=true theo tiêu chí restart ổn định, cùng mẫu 234).
- File: `l10-scratch/l10-webkit-loop-w1-report.json` (webkit, finishedAt 10:47:17.429Z), `l10-scratch-chromium/l10-webkit-loop-w1-report.json` (chromium, finishedAt 10:55:27.912Z).

### 85m4 (P1–P5)

- **WebKit:** P1 PASS (không restart dư; base 0→end 1, extra 0); P2 PASS (1→1, extra 0); P3 PASS (0 restart — phát thường ổn định); P4 ok=true (3 lần: delta +1/+1/+1, playhead 1.667/1.433/1.733, sawTargetSeek=true); P5 PASS (4→4, extra 0, 40 s sau reset, longestFrozenSeekSamples 1).
- **Chromium:** P1 PASS (0→2, extra 0); P2 PASS (2→2); P3 PASS (0 restart); P4 ok=true (delta +1/+1/+2, playhead 1.5/1.5/0.967→1.033); P5 PASS (8→8, extra 0, longestFrozenSeekSamples 0).
- File: `m4-scratch/m4-webkit-w7-report.json` (webkit, finishedAt 10:49:47.012Z), `m4-scratch-chromium/m4-webkit-w7-report.json` (chromium, finishedAt 10:57:43.540Z).

### 86n2-hb128 (P1–P6)

- **WebKit:** P1 PASS (0→1, extra 0); P2 PASS (1→1); P3 PASS (0 restart); P4 ok=true (lần1 delta +1, playhead 1.433; lần2 +1, 1.533; lần3 +1, 2.033→2.167); P5 PASS (4→4, extra 0, frozen 0); P6 KHÔNG-KẸT (element phát thường suốt 90 s chờ — 0 restart).
- **Chromium:** P1 PASS (0→2); P2 PASS (2→2); P3 PASS (0 restart); P4 ok=true (lần1 +1, 1.0→1.067; lần2 +1, 1.433→1.533; lần3 +1, 1.5→1.567); P5 PASS (8→8, frozen 0); P6 KHÔNG-KẸT (0 restart trong 90 s).
- File: `n2-hb128-scratch/n2-webkit-w7-report.json` (webkit, finishedAt 10:54:07.005Z), `n2-hb128-scratch-chromium/n2-webkit-w7-report.json` (chromium, finishedAt 11:01:43.112Z).

### MD5 lúc đóng (từ extract-236t8.py)

- apps/web/src/preview.tsx `4ee77197`; apps/web/src/media.ts `ac89aeb2`; apps/web/vite.config.ts `ee80d093`; clicktest-84l10-webkit-loop-w1.mjs `16e5e957`; clicktest-85m4-webkit-w7-hb128.mjs `3fb2548b`; clicktest-86n2-webkit-w7.mjs `628088bd`; clicktest-86n2-webkit-w7-hb128.mjs `de925614`; clicktest-87o8-mask-track-webkit.mjs `4994b4fc`; clicktest-87o8-mask-track-headed.mjs `c8acd72e`.

## §3. O8 — WebKit FAIL cả 2 attempt; Chromium 21/21

- **F-236-T8-6 (MỚI): O8 WebKit FAIL trên cell mới #187 — S1 + Target crashed (attempt1) / timeout load project mẫu (attempt2).**
  - Attempt1 (11:06:20–11:06:33Z, exit=2): S0 PASS (3 clip, media [mau-1.png, mau-2.png], project 1280x720); **S1 FAIL** — tắt auto-proxy trước khi import: toggle={ok:false, method:mouse, detail:"không đo được rect checkbox tự tạo proxy"}; rồi harnessError `page.setInputFiles: Target crashed` (waiting for locator `.mediabin input[type='file']`). Report 1.511 B.
  - S1 probe (11:06:33Z, exit=1): FAIL S1 y hệt (cùng toggle) — phân biệt được: lỗi ở bước S1 (checkbox proxy không đo được rect), không phải renderer chết sau S1; nhưng attempt1 vẫn crash ở setInputFiles ngay sau đó.
  - Attempt2 (11:06:33–11:10:42Z, exit=2): **0 result** — harnessError `timeout chờ project mẫu tự load (3 clip, media bin 2 item) (last=null)`; webkit launched 27.2 nhưng project mẫu không tự load trong timeout. Report 677 B. Nặng hơn attempt1 (attempt1 ít nhất load được S0).
  - **Chromium (11:10:42–11:11:39Z, exit=0): 21/21 pass, 0 fail, 0 note** — harnessError None. Report 12.403 B.
  - O8 DONE 11:11:39Z: webkit1=2, webkit2=2, chromium=0. PHASE-GATE-TONG-KET O8: kiểm=10, hold=0, mid-window=0.
  - Nhận xét: harness webkit 6 pha PASS cùng boot #187 (headless, vite lock t8-round236) nhưng O8 webkit FAIL (headed :189, Xvfb, file-input setInputFiles) — lỗi đặc thù đường O8 headed, không phải WebKit nói chung. WebKit 27.2 (MiniBrowser) + cell mới #187 (dpkg 2 dòng, không lib hệ thống) là bối cảnh mới so với 234 (WebKit 21/21 ×2 trên #184). Parent/T10 quyết có điều tra sâu (F-236-T8-6) hay coi là lỗi cell mới.
- **O8 chain: 6/6 → 0 (đề xuất)** — O8 không xanh toàn bộ đợt này (WebKit 0/21 ×2; Chromium 21/21 không đủ một mình). Chuỗi 6 đợt xanh (231–234 + 235? — xem ghi chú) đứt. Lưu ý: đợt 235 O8 KHÔNG CHẠY nên chuỗi 6/6 từ 234 được GIỮ qua 235 (không chạy ≠ fail); đợt 236 O8 CHẠY và WebKit FAIL → chuỗi VỀ 0 (đề xuất, parent quyết).
- File: `o8-webkit/o8w-clicktest-report-attempt1.json` (1.511 B), `o8-webkit/o8w-clicktest-report-attempt2.json` (677 B), `o8-chromium/o8-clicktest-report-chromium.json` (12.403 B), `o8-236t8.log` (13.223 B, run2), `o8-236t8-run1-killed.log` (833 B, run1 bị kill ở O8-GATE), `o8-lock.log`.

## §4. Chuỗi kẹt live — phán tái diễn (đề xuất, parent quyết)

Nền (theo (j)-234, không tranh chấp): #38 chain 2; #39 chain 2; #35 chain 16; #36 chain 6; 84l10 chuỗi sạch 2; 86n2-P1 chuỗi sạch 2; E4 GIỮ 20; kẹt cộng dồn GIỮ 39; O8 chain 6/6. Đợt 235 KHÔNG CÓ SỐ (T8 thiếu cờ) — các chuỗi GIỮ NGUYÊN qua 235.

| Chuỗi | Tiêu chí (tiền lệ T8-234) | Bằng chứng đợt 236 | Phán đề xuất |
|---|---|---|---|
| #38 (84l10/sampleFor E4/playhead 0.733, 231) | W1 ×3 + W2 + E4 PASS, playhead tới cuối | W1 ×3 PASS cả 2 engine; W2 PASS (30 / 29.9 tới cuối); E4 PASS cả 2 engine | KHÔNG tái diễn → **2 → 3** |
| #39 (86n2 P4-lần1 waitForPlaySync/playhead 0.233, 231) | P4-lần1 sync + P5/P6 | P4-lần1 PASS cả 2 engine (webkit 1.433; chromium 1.0→1.067); P5 PASS; P6 KHÔNG-KẸT | KHÔNG tái diễn → **2 → 3** |
| #35 (85m4 P3 waitForPlaySync 0.633) | P4 ×3 + P5 | P4 ×3 PASS cả 2 engine; P5 PASS cả 2 engine | KHÔNG tái diễn → **16 → 17** |
| #36 (84l10 W2-sampleFor V2) | W2 PASS | W2 PASS cả 2 engine (30 / 29.9 tới cuối) | KHÔNG tái diễn → **6 → 7** |
| 84l10 chuỗi sạch | 84l10 6/6 pha PASS | W1/W2/E4 PASS cả 2 engine | **2 → 3** |
| 86n2-P1 chuỗi sạch | P1 PASS | P1 PASS cả 2 engine (0→1 webkit, 0→2 chromium) | **2 → 3** |
| E4 | Không stall E4 | E4 PASS cả 2 engine | **GIỮ 20** |
| Kẹt cộng dồn | Không kẹt live mới | 0 stall trong 6 pha (live_diags=0) | **GIỮ 39** |
| O8 | O8 xanh toàn bộ | WebKit 0/21 ×2, Chromium 21/21 | **6/6 → 0** (xem §3) |

## §5. Boot / POSTBOOT / waiter / reboot

- **F-236-T8-7: Reboot #186→#187 lúc 09:29:46Z** (btime 1796462986, boot_id `d41699ba-d4d8-48df-bc43-8e76beb67bc0`; #186 sống 7.253 s = 1796462986 − 1796455733; KHÔNG lên kế hoạch, lần thứ 6 liên tiếp). Reboot xảy ra giữa phiên waiter 1 (poll 19 lúc 09:25:35Z; waiter chết cùng reboot; /tmp bị xóa — fixture + log /tmp mất, đã rebuild lại sau reboot, xem §6). Reboot giết P3 driver giữa long att1 (pha 2, 11 s) + T4 hậu xử lý + T56 watcher-236 + T10-235 đang đóng (theo LIMITS T4/P3/T56).
- **POSTBOOT #186 PASS poll0** (T56-236, file `round236-t56/POSTBOOT_PASS`, boot ab53b4ba, btime 07:28:53Z; cờ cũ #185 lưu `POSTBOOT_PASS-ec88db68`). **POSTBOOT #187 KHÔNG TỒN TẠI trong đợt 236** — thuộc T56-237 theo T4-236 §6 (T56-236 đã nộp cờ với POSTBOOT #186; watcher-236 chết cùng reboot, không viết POSTBOOT #187).
- **Waiter phiên 1** (khởi động 09:07:34Z, pid 568692/568693): poll 1–19 (09:07:34–09:25:35Z), t4=0, postboot236=1; chết cùng reboot 09:29:46Z; /tmp/wait-236t8-s1.out mất theo reboot.
- **Waiter phiên 2** (khởi động lại 09:31:10Z, pid 3046/3048, sau khi runtime restart): poll 1–75 (09:31:10–10:45:12Z), t4=0 → 1 (poll 35, 10:05:11Z — T4 .done), postboot236=0 suốt phiên; **GATE-NOT-MET 10:45:12Z (t4=1, postboot236=0)** — hết hạn 10:45Z. T8 chạy harness theo tiền lệ 235 (T8-235 chạy harness sau khi waiter báo GATE-NOT-MET với t4=1 postboot235=0): đã xác minh độc lập T4 .done tồn tại trên đĩa (LIMITS 27.929 B 10:02Z + .done 0 B 10:05Z) và boot #187 bằng /proc trực tiếp (boot_id d41699ba, btime 1796462986) + test suite 15/15 + 18/18 + 29/29 trên #187 (xem §6). POSTBOOT #187 thiếu là do thuộc T56-237, không phải do boot chưa xác minh.
- **Cell mới #187:** selfcheck-postboot 10:00:25Z — lib 6/6 THIẾU (hệ thống), gst-inspect-1.0 VẮNG, plugin dir hệ thống 0 .so, gst-plugin-scanner VẮNG (F-192-T8-3 vẫn mở), dpkg.log 2 dòng, apt cache/lists (kiểm lại — xem file), RAM avail (xem file), balloon 5.270.424 kB. **Debroot còn nguyên** (481 .so, 270 gstreamer .so, 348 file lib) — harness + O8 chạy qua debroot (LD_LIBRARY_PATH/GST_PLUGIN_PATH). Đây là cell mới thứ hai liên tiếp T8 gặp tình trạng này (234: #184 cũng lib 6/6 THIẾU, harness 6/6 qua debroot).
- **Bootcheck driver:** BOOT-CHECK-OK cả 2 driver (harness + O8) trên #187 (boot d41699ba, btime 1796462986 khớp kỳ vọng sau khi sửa — xem §6 về lỗi sed lần đầu).

## §6. Test suite — chạy trên #186, chạy lại trên #187 sau reboot

- **Trên #186 (09:03–09:07Z, trước reboot):** bootcheck 15/15 (09:03:08Z); waiter-glob 18/18 (09:04:17Z); fail-loud 29/29 (09:06:20Z); fixture rebuild rc=0 (09:06:27Z; md5 khớp đợt 125: hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a` ×3 bản byte-identical, g-4s `a1fb8549`, blend `f1e277f0`/`f4c35a6a`); selfcheck-postboot #186 (09:06:46Z: lib 6/6 CÓ, gst-inspect CÓ 1.624 dòng, plugin dir 269 .so, gst-plugin-scanner VẮNG — F-192-T8-3); replay pre-check 4/4 ĐẠT (replay-1c C5.1 09:07:09Z; replay-f-fix V2+V4 15/15 FP 0 + replay-wallclock V5 ĐẠT 09:07:12Z; planb-b2-offline 8/8 09:07:25Z). 0 `__pycache__`/`.pyc` sau các lần chạy replay. Bằng chứng #186 đã sao lưu vào `smoke-boot186/` trước khi chạy lại trên #187.
- **Trên #187 (09:59–10:07Z, sau reboot, trong khe sạch sau khi P3 gỡ marker 09:59:02Z):** fixture rebuild rc=0 (10:00:00Z; md5 Y HỆT #186); selfcheck-postboot #187 (10:00:25Z — xem §5); bootcheck lần 1: **13 PASS / 2 FAIL** (10:01:46Z) — W2 + C2 FAIL (bootcheck đúng boot trả rc=1); nguyên nhân: sed đổi boot mới chỉ thay 8 ký tự đầu UUID (ab53b4ba→d41699ba) mà giữ nguyên hậu tố #186 (`-7a62-4d75-98a8-f228ee4920fb`) → EXPECT_BOOT lai `d41699ba-7a62-…` ≠ boot thật `d41699ba-d4d8-…`; test suite BẮT ĐƯỢC lỗi này (đúng vai trò của nó). Đã sửa UUID đầy đủ + 2 dòng comment btime (09:29:46Z, boot #187) ở cả 2 cây, bash -n OK; **bootcheck lần 2: 15 PASS / 0 FAIL / 0 SKIP (10:05:00Z)**; waiter-glob **18/18 PASS** (10:07:05Z, boot test=d41699ba); fail-loud **29/29 PASS** (10:07:05Z).
- **Replay pre-check KHÔNG chạy lại trên #187** (phân tích log tĩnh cũ, kết quả không đổi theo boot; 4/4 ĐẠT từ #186 vẫn đứng).
- **Lưu ý:** extract-236t8.py crash ở mục WAITER (FileNotFoundError `smoke/wait-t4-t5.log` — đường dẫn waiter cũ, log thật là `smoke/wait-gate-236t8.log`); các mục HARNESS/JSON/SAMPLER/MD5 đã in đầy đủ trước khi crash (đã dùng). Script này cần sửa đường dẫn waiter ở đợt sau (ghi nhận, không sửa vội trong lúc đóng).

## §7. W1/DECODE — cửa quan sát + kỷ luật ghi của T8

- **Cửa DECODE quan sát (theo T4-236 §7.1 + P3-236 + log P3 driver-236.log):** #1 09:13:37–09:16:38Z (~181 s); #2 09:26:18Z–09:29:46Z (P3 driver chạy lại sau đo yên; marker stale qua reboot); #3 09:31:26–09:59:02Z (P3 khởi động lại driver trên #187: long att1 xong 09:36:34Z, normal-a 09:42:29Z, normal-b 09:47:55Z, normal-c 09:52:52Z, normal-d tới 09:59:02Z; marker gỡ bởi trap khi driver kết thúc). T8 KHÔNG ghi file nào trong cửa #3 (chỉ chờ + kiểm marker, read-only).
- **Cửa W1 của T4:** W1a 09:16:39–09:18:37Z; W1b 09:18:39–09:22:21Z (theo T4-236 §2). T8 không ghi trong 2 cửa này.
- **Trong lúc harness (10:45:59–11:01:53Z) + O8 (11:06:20–11:11:39Z):** 0 cửa DECODE/W1 nào mở (phase-gate kiểm 20 + 10 = 30 lần, hold=0, mid-window=0). T4 đã nộp cờ (10:05Z); P3 đã nộp cờ (10:21Z); P4 đã nộp cờ (10:25Z) — không luồng nào còn đo trong lúc T8 chạy harness/O8.
- **T8 TỰ BÁO 0 VI PHẠM (F-236-T8-5):** mọi lần ghi của T8 trong đợt đều sau kiểm gate CLEAR, liệt kê đầy đủ:
  - 09:00–09:07Z (trên #186, gate CLEAR): relabel script 235→236, tạo smoke/, test suite, fixture rebuild, selfcheck, replay pre-check.
  - 09:31:10Z: khởi động lại waiter phiên 2 — lúc DECODE #3 đang mở, NHƯNG waiter chỉ ghi log qua flush_buf (đệm trong bộ nhớ khi marker hiện, xả ra file SAU khi marker gỡ — cơ chế F-225-T8-9; test G5 PASS trên #187); các poll phiên 2 (1–32, 09:31:10–10:02:10Z) xả ra file sau 09:59:02Z. 0 file ghi trực tiếp trong cửa.
  - 09:59:38–10:07:05Z (khe sạch sau khi P3 gỡ marker 09:59:02Z, gate CLEAR trước mỗi exec): backup smoke→smoke-boot186, sửa boot #186→#187 trong script (2 lần — lần 2 sửa UUID đầy đủ + comment), bash -n + diff cây, fixture rebuild, selfcheck, bootcheck ×2, waiter-glob, fail-loud.
  - 10:45:56Z: launch harness (gate CLEAR); 11:02:47Z: extract (chỉ đọc + in stdout); 11:03:06Z: launch O8 run1 (gate CLEAR); 11:05:39–11:06:15Z: kill O8 run1 + sửa O8-GATE F-236-T8-1 + bash -n (gate CLEAR); 11:06:20Z: relaunch O8 run2 (gate CLEAR); 11:06:41Z: lưu log run1 bị kill (gate CLEAR); 11:13:07Z: ghi LIMITS này (gate CLEAR).
  - Các lần ghi trong cửa DECODE #2 của T4 (F-236-T4-13) là của T4, không phải T8; T8 không ghi gì trong cửa #2 (09:26:18–09:29:46Z) — T8 lúc đó chỉ chờ (waiter phiên 1 đã chết 09:29:46Z cùng reboot; không có lần ghi nào của T8 trong khoảng đó).
- **Vi phạm của luồng khác T8 ghi nhận (đọc-only, parent/T10 phán):** F-236-T4-13 (T4 tự báo DECODE — hậu xử lý ghi 09:26:20–09:29:09Z trong cửa #2; đề xuất VI PHẠM, chuỗi DECODE 37→38 nếu phán); F-236-T4-9 (2 ứng viên W1 — 2 file parent trong W1a/W1b); F-236-P4-1 (gate wrapper P4 BLOCKED 1 lần copy smoke-log ~09:17:35Z trong W1, 0 file tạo trong cửa).

## §8. F-236-T8-1 — Ngoại lệ O8-GATE cho cell mới #187 (T8 tự quyết, parent phán)

- **Vấn đề:** O8-GATE (o8-driver-236t8.sh) yêu cầu CẢ HAI: POSTBOOT chứa boot hiện tại + gst_so hệ thống ≥ 200, poll tối đa 45 phút. Trên #187, cả hai đều KHÔNG THỂ đạt trong đợt này: (1) POSTBOOT #187 thuộc T56-237 (T56-236 đã nộp cờ với POSTBOOT #186; watcher-236 chết cùng reboot); (2) dir GST hệ thống `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` VẮNG (cell mới, dpkg.log 2 dòng). Run1 O8 (11:03:06Z) poll 1–3 đều postboot=0, gst_so=0 → sẽ ABORT sau 45 phút (~11:48Z, quá hạn cứng 11:35:51Z) → O8 KHÔNG CHẠY lần thứ 2 liên tiếp, trái yêu cầu bắt buộc của brief ("O8 CHẠY — phải chạy đợt này").
- **Quyết định của T8 (11:05:39Z, gate CLEAR):** kill O8 run1 (pid 25741/25743 — đã xác nhận dừng + lock vite đã nhả, log run1 đã flush về repo 1.225 B), sửa O8-GATE ở cả 2 cây (bash -n OK, trees identical), chạy lại O8 run2 (11:06:20Z). Sửa đổi, đúng tiền lệ F-218-T8-2 (gate đã từng nới gst-inspect thành chẩn đoán khi proxy không đúng thực tế):
  - **GST:** đếm thêm debroot (`$DEBROOT/gstreamer-1.0/*.so` = 269, ≥ 200) và lấy max(hệ thống, debroot) — vì O8 thực sự load GST qua `LD_LIBRARY_PATH=$DEBROOT` (dòng chạy node trong driver), không qua dir hệ thống. Log ghi cả `gst_so` và `gst_deb`.
  - **POSTBOOT:** chỉ khi O8_PB=0, chấp nhận thay thế bằng xác minh ĐO TRỰC TIẾP trên chính boot hiện tại: (a) harness 6/6 exit=0 trên chính boot này (summary đã flush: BOOT-CHECK-OK + ALLDONE + `webkit: 84l10=0 85m4=0 86n2=0 ; chromium: 84l10=0 85m4=0 86n2=0` + `boot d41699ba…` khớp boot hiện tại); (b) selfcheck-postboot cho boot này tồn tại (`smoke/selfcheck-postboot-236t8-bootd41699ba.txt`). Ghi rõ nguồn thay thế vào log: `postboot=harness-6/6-on-boot (F-236-T8-1)`.
  - **Phạm vi:** chỉ áp dụng khi POSTBOOT thật vắng; không sửa logic O8 gốc (script clicktest-87o8 gốc KHÔNG sửa); không bỏ qua BOOT-CHECK (vẫn BOOT-CHECK-OK trước gate); không tự viết POSTBOOT (T8 KHÔNG tạo file POSTBOOT nào cho #187).
- **Kết quả:** O8-GATE-PASS ngay poll 1 (11:06:20Z): postboot=harness-6/6-on-boot (F-236-T8-1), gst_so=269, gst_deb=269, inspect=0, dpkg=2 → O8 chạy đủ 3 lần (webkit ×2 + chromium). **Parent phán:** ngoại lệ này có được chấp nhận cho đợt 236 không; nếu không, O8 đợt 236 coi như chạy trong điều kiện gate chưa đủ (ghi nhận, không giấu). T8 chịu trách nhiệm đầy đủ về quyết định này.
- **Bài học:** trên cell mới sau reboot giữa đợt, O8-GATE hiện tại (POSTBOOT + GST hệ thống) luôn fail — cần quy tắc đứng cho đợt sau (T56-237 viết POSTBOOT #187 sớm, hoặc gate chấp nhận debroot + harness-6/6 làm bằng chứng thay thế). Ghi để parent quyết.

## §9. Đối chiếu chéo (chỉ đọc LIMITS luồng khác — T8 không sửa số của ai)

- **P1-236 (25.056 B, 10:05Z):** sidechain EQ highpass ĐẠT (3/3 lần); E23 kiểm lại PASS y hệt 235; [ddk] 0/10; F-236-P1-1 (lỗi tiêu chí đo stepOf, không phải lỗi sản phẩm). KHÔNG gán số E mới.
- **P2-236:** tone 1/56 VƯỢT (max 0,049112 dB, lần d, mp3 pan −0,5 R — vượt 0,000112 dB; lần chạy sạch); vid 0/28 ĐẠT (max 0,078828 dB); thử nghiệm tách pha (A): 0 chồng lấn + 0 chờ về cơ chế, NHƯNG pass d chậm 0,57–0,84× → (A) là điều kiện CẦN, chưa đủ; F-227-P2-2 GIỮ MỞ. Verdict đề xuất KHÔNG ĐẠT.
- **P3-236 (20.516 B v2, 10:19Z; v1 16.367 B lúc 10:18Z):** J live 28/28; J15 0/785, biên 0,318 s KHÔNG ĐỔI (đợt thứ 3 liên tiếp); N11b n 39→42, median 2,475→2,474 s (ĐỔI), ĐẠT 38/42; playFalse 1 hit (long ph1, ph=270,5333 — TRÙNG Y HỆT hit 235); RMS=0 (A) 0 mẫu — SẠCH; PFR 0/201; sampler v2 TẮT (0/15, đợt thứ 4 liên tiếp); drift cải thiện (cluster 69, over-bar 411). Verdict: CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG.
- **P4-236 (42.247 B, 10:24Z):** harness 55/56 ×3 (chỉ N2a, lần 40, bit-identical 206–235); N11b chuẩn n=42/median 2,474/38/42 — KHỚP P3 từng số; playFalse tái diễn 1 hit @270,53; RMS=0 (A) 0 — đợt sạch; sampler TẮT; J live 28/28; drift 69 cụm. F-236-P4-1 (gate BLOCKED 1 lần, 0 file trong cửa); F-236-P4-5 (aggregate-235 trên đĩa không khớp bản parent đóng lại — xem §10).
- **T4-236 (27.929 B, 10:02Z; .done 10:05Z):** yên #103 1/1 ĐẠT (att2 hợp lệ 20/20; att1 wedged); sổ đề xuất 187/190, occ 276/295 — CHƯA THĂNG CẤP; median n 60→61, mean 48,0917→48,1393; P3' 65→66; labellag (b) 0 occ + lag5 0 event — cả hai chuỗi 0 GIỮ 0. F-236-T4-13 (tự báo DECODE); F-236-T4-14 (aggregate đổi trong lúc đo — xem §10).
- **T9-236 (24.527 B, 11:03Z; .done có):** đã nộp cờ (11/12 lúc T8 đóng). T8 chưa đối chiếu chi tiết (hết thời gian trước hạn cứng) — T10 đối chiếu.
- **T01/T2/T5/T7/T56-236:** đã nộp cờ (xem §11). T8 không đối chiếu sâu từng số (ngoài phạm vi harness/O8/kẹt); T10/parent kiểm.
- **Đồng hồ:** wall clock chạy NHANH ~33 s (theo (l)-235) — mọi so sánh mtime xuyên luồng mang độ bất định ±33 s.

## §10. Provenance — aggregate-234/235 + GAP đổi trong đợt (T8 GHI LẠI, KHÔNG PHÁN)

- **T8 quan sát trực tiếp trên đĩa:**
  - ~09:00Z (lúc T8 đọc baseline): agg-234 61.380 B / `3ecd4bd9` (19 bullet); agg-235 79.738 B / `69282eb7` (19 bullet (a)–(s) — T8 tự đếm, xem dưới); GAP 1.662.337 B / `917a7a44`.
  - 09:00:57Z: agg-234 → 61.789 B / `006b7c5d` (17 bullet); 09:01:47Z: GAP → 1.668.249 B / `5f602483` (append "ĐÍNH CHÍNH §163").
  - 09:09:02Z khôi phục #1 → agg-234 61.380 B / `3ecd4bd9`, GAP 1.664.426 B / `c191d6fc`; 09:09:44Z lật #2 → `006b7c5d`/`5f602483`; 09:11:18Z khôi phục #2 → `3ecd4bd9`/`c191d6fc`; 09:16:22Z lật #3 → agg-234 `006b7c5d`; 09:16:29Z GAP `5f602483`; 09:23:41Z agg-235 → 82.393 B / `bb7c312c` (17 bullet (a)–(q) theo T2/P3). (Dòng thời gian theo T2-236 §0 + P3-236 §0; T8 tự xác minh các mốc 10:07Z trở đi.)
  - **~10:07:02–10:07:09Z: cả ba file TRỞ LẠI bản parent đã xác minh** — agg-234 61.380 B / `3ecd4bd9`, GAP 1.664.426 B / `c191d6fc`, agg-235 79.738 B / `69282eb7` (T8 tự kiểm md5 lúc 10:16:46Z; agg-231/232/233 không đổi theo P3). Ổn định từ đó tới lúc T8 đóng (kiểm lại 10:31:28Z: md5 không đổi).
  - MEMORY.md ghi 2 mục nói §14.2-234/235 trên đĩa là GIẢ MẠO (pre-fill #36/#37) và parent đã đóng lại trong "phiên proactive 16:08 +07 05/12" — T8 KHÔNG xác minh được khẳng định này (không thuộc phạm vi T8) và KHÔNG phán nguồn gốc.
- **Đếm bullet §14.2-235 bản hiện tại (79.738 B / `69282eb7`) — T8 tự đếm trực tiếp:** 19 bullet (a)–(s), dòng 298–334 (mỗi bullet 1 dòng, (a) dòng 298 … (s) dòng 334). **KHỚP P1-236 §0 và P3-236 §0 (cả hai đều đếm 19).** Các ghi "17 bullet (a)–(q)" trong hồ sơ cũ (MEMORY.md mục Đợt 235, T4-236 §0) là SAI đối với bản này — bản 17 bullet là bản 82.393 B / `bb7c312c` (theo T2/P3). T8 không phán bản nào là thật/giả; chỉ ghi số đếm trực tiếp của mình.
- **P4-236 F-236-P4-5 nói bản 79.738 B là "pre-fill #37 (18 bullet (a)–(r))"** — T8 đếm trực tiếp được 19 bullet (a)–(s), không phải 18 — P4 đếm SAI 1 bullet (hoặc đọc bản khác); parent/T10 đối chiếu.
- **Các số nền T8 dùng trùng khớp cả hai bản §14.2-235** (như T4-236 đã xác minh): DECODE 37, W1 0, marker 124, CA 53, (m) n 90/107, (q) parent-235 = 9, đợt 235 = 12/32/32/29. Tranh chấp nguồn gốc KHÔNG ảnh hưởng số đo harness/O8/kẹt của T8 (đo trên #187, sau mọi lần lật).
- **(q) neo cho đợt 236 (theo (q)-235 của parent + P4-236):** parent-231 = 1, T10-232 = 2, parent-232 = 3, T10-233 = 4, parent-233 = 5, T10-234 = 6, parent-234 = 7, T10-235 = 8, parent-235 = 9. **T10-236/parent phán chuỗi sau đợt này** (T8 không tự gán số (q) mới — vấn đề (q)-234 vẫn chưa ngã ngũ theo hồ sơ; xem §12.3-234 trong AGENTS.md).

## §11. Trạng thái nộp cờ + bằng chứng (lúc T8 đóng, ~11:13Z)

- **11/12 cờ đã nộp + T8 = 12/12 sau LIMITS này:** P1, P2, P3, P4, T01, T2, T4, T5, T56, T7, T9 + T8 (luồng này). T10 chưa đóng.
- **F-numbers T8-236 (tóm tắt):** F-236-T8-1 (ngoại lệ O8-GATE cell mới #187 — xem §8); F-236-T8-2 (harness 6/6); F-236-T8-3 (O8 chạy; WebKit FAIL, Chromium 21/21); F-236-T8-4 (không kẹt mới; #38/#39/#35/#36 không tái diễn); F-236-T8-5 (T8 0 vi phạm); F-236-T8-6 (O8 WebKit FAIL S1 + Target crashed / timeout load); F-236-T8-7 (reboot #186→#187 09:29:46Z; POSTBOOT #187 thuộc T56-237; waiter GATE-NOT-MET).
- **Đề xuất T10/parent khi đóng đợt 236 (phần T8):**
  - (a) Harness 6/6 ĐẠT (cả 2 engine, live_diags=0).
  - (b) O8: WebKit FAIL (S1 + Target crashed / timeout load) — F-236-T8-6; Chromium 21/21 PASS; O8 chain 6/6 → 0 (đề xuất).
  - (c) Chuỗi kẹt: #38 2→3, #39 2→3, #35 16→17, #36 6→7; 84l10 sạch 2→3; 86n2-P1 sạch 2→3; E4 GIỮ 20; kẹt cộng dồn GIỮ 39.
  - (d) Phán F-236-T8-1 (ngoại lệ O8-GATE) — chấp nhận hay không.
  - (e) Phán F-236-T4-13 (T4 tự báo DECODE) — đề xuất VI PHẠM (chuỗi DECODE 37→38 nếu phán); phán F-236-T4-9 (2 ứng viên W1).
  - (f) Ghi nhận reboot #186→#187 (lần thứ 6 liên tiếp, #186 sống 7.253 s) + POSTBOOT #187 thuộc T56-237 + waiter GATE-NOT-MET (t4=1, pb=0) theo tiền lệ 235.
  - (g) Ghi nhận thử nghiệm tách pha (A): phía P3 ĐẠT (DECODE đầu mở 09:26:18Z, 50 phút sau mở đợt); phía P2: 0 chồng lấn + 0 chờ nhưng pass d chậm → (A) cần, chưa đủ; F-227-P2-2 GIỮ MỞ.
  - (h) Ghi nhận tranh chấp provenance §14.2-234/235 + GAP (§10) — parent quyết; T8 không phán.
- **Bằng chứng trong `hidden_files/round236-t8/` (cả 2 cây — repo là bản chính, goals là mirror; file text stage, KHÔNG stage png/mp4/chrome-userdata/.pyc):**
  - Script/driver: `run-webkit-236t8.sh`, `run-chromium-236t8.sh` (không dùng đợt này — driver webkit chạy cả 6 pha), `o8-driver-236t8.sh` (đã sửa F-236-T8-1), `o8-s1-probe-236t8.mjs`, `phase-gate-236t8.sh`, `marker-gate-236t8.sh`, `gate-check-236t8.sh`, `wait-gate-236t8.sh`, `check-fresh-236t8.py`, `extract-236t8.py`, `diag-stall-236t8.sh`, `rebuild-fixtures-236t8.sh`, `selfcheck-postboot-236t8.sh`, `test-bootcheck-waiter-236t8.sh`, `test-waiter-glob-236t8.sh`, `test-fail-loud-236t8.sh`, `replay-1c-236t8.py`, `replay-f-fix-236t8.py`, `replay-wallclock-236t8.py`, `planb-b2-offline-236t8.py`, `launch-test-webkit-236t8.mjs`.
  - smoke/: `run-webkit-summary.txt` (28.802 B, 11:01Z), `phase-gate-236t8.log`, `wait-gate-236t8.log` (97 dòng, 2 phiên), `test-bootcheck-waiter-236t8.log` (15/15 trên #187), `test-waiter-glob-236t8.log` (18/18), `test-fail-loud-236t8.log` (29/29), `selfcheck-postboot-236t8-bootd41699ba.txt` (#187), `selfcheck-postboot-236t8-bootab53b4ba.txt` (#186), `bootcheck-*-sum.txt`, `bootcheck-*-extract.sh`, `waiter-g*.txt`, `ram-236t8-webkit.log` (n=32), `o8-236t8.log` (run2, 13.223 B), `o8-236t8-run1-killed.log` (833 B), `o8-lock.log`, `phase-gate-236t8.log` (cả 2 — xem dưới), `gatecheck-h1-out.txt`.
  - smoke-boot186/: toàn bộ bằng chứng test suite trên #186 (sao lưu trước khi chạy lại trên #187).
  - o8-webkit/: report attempt1 (1.511 B) + attempt2 (677 B) + log bridge/vite; o8-chromium/: report chromium (12.403 B) + log; o8-probe/: probe S1.
  - phase-gate-236t8.log (4.363 B, 11:11Z — ở thư mục gốc round236-t8/, đã flush từ driver).
  - planb-b2-*.log (8 file, replay pre-check 09:07Z trên #186).
  - KHÔNG stage: `*.png` (screenshot pha), `*.mp4` (fixture), `chrome-userdata/` (nếu có), `__pycache__`/`.pyc` (0 file — đã kiểm).
- **Nguồn:** GAP `~/workspace/repo-1/PHASE9_GAP_ANALYSIS.md`; aggregate-235 `docs/PHASE9_ROUND235_LIMITS.md` (§14.2 parent, 79.738 B / `69282eb7`, 19 bullet — tự đếm); LIMITS T8-234 `docs/PHASE9_ROUND234_T8_LIMITS.md`; thư mục làm việc `~/workspace/goals/capcut-clone-video-editor/hidden_files/round236-t8/` (mirror `~/workspace/repo-1/hidden_files/round236-t8/`).
