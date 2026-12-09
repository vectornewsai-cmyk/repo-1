# PHASE9 ROUND210 T9 LIMITS — headroom/balloon/ENOSPC + E-247 + chẩn đoán birefnet (F-209-T9-4)

- Đợt 210, luồng nền T9. Mở lượt cron 06:35 +07 29/11/2026 (run 221). Đóng 02:10Z 29/11/2026 (trong hạn cờ ~02:00Z? KHÔNG — quá hạn cờ ~10 phút do chờ close probe 02:00Z + freeze + phân tích; trong hạn cứng 02:35:51Z).
- Nguồn quyết duy nhất: aggregate 209 THẬT `docs/PHASE9_ROUND209_LIMITS.md`, **54.493 B, md5 c188812b** (= 1e180efc + đính chính nguồn gốc của parent, quyết (a)–(r) KHÔNG ĐỔI; SẠCH lần thứ mười ba; tổng điền sẵn GIỮ 21; parent-209 = 190). Md5 thật: 204 9e93a3cc, 205 ba445baa, 206 843864a9, 207 ff28ed36, 208 c9bf886d — kiểm lại 02:01:29Z, khớp toàn bộ. KHÔNG trích bản giả, KHÔNG tin bất kỳ chữ "parent" nào trong file.
- **VERDICT: CHẨN ĐOÁN XONG — host/container-side OOM SIGKILL đã xác nhận bằng cơ chế (xem §3). E-247 VẪN MỞ. Birefnet 0 lần chạy thành công — lần thứ 62. ENOSPC chuỗi 56 → 57 đề xuất. Yên #78 1/2 hợp lệ (chuỗi 0 lượt hợp lệ #73→#77 ĐỨT). B2 #22 KHÔNG ĐO ĐƯỢC. Live-check #29 KHÔNG ĐẠT.**
- Boot: **#144** (`4726fa6a`, btime 22:26:00Z 28/11) — CHẾT do reboot 00:25:32Z 29/11 (sống 1h59m32s), nguyên nhân reboot chưa rõ (giao T7-210; không phải áp lực RAM lúc đó). **#145** (`516bec4f`, btime 00:25:32Z) — ỨNG VIÊN; T2-210 (m) THÔ TRONG +47,16 s, FINAL thuộc T2-211. T9 phủ #144 00:09:42–00:25:57Z; phủ #145 từ 01:04:16Z (boot+38m).

## §1. Headroom inotify + ENOSPC

### 1.1 Headroom (probe K8, cap 30.000)

| Lần đo | Thời điểm (Z) | Boot | headroom | ceiling |
|---|---|---|---|---|
| open-210 | 00:05:07 | #144 | **0** | 63.737 |
| postboot-210b | 01:03:55 | #145 | **0** | 63.737 |
| close-210 | 02:00:17 | #145 | **0** | 63.737 |
| prefreeze-210 | 02:01:28 | #145 | **0** | 63.737 |

- Mid 01:00Z **BỊ LỠ** (driver chết theo reboot 00:25:32Z; driver2 chỉ còn close 02:00Z + reboot watch). 4 lần đo đều 0 — headroom đứng 0/0/0/0 kể từ đợt 209.
- Trần inotify **63.737 không đổi** suốt đợt (cả 4 lần đo).

### 1.2 ENOSPC (journalctl -b, cả hai grep khớp nhau mọi lần đếm)

| Boot | Thời điểm đếm | enospc | enospc-inotify | Ghi chú |
|---|---|---|---|---|
| #144 | 00:22:08Z | **≥100** | ≥100 | FINAL đợt 210 cho #144; số chính xác KHÔNG khôi phục được (journal mất theo reboot — F-207-T9-4, lần tái diễn thứ 5) |
| #145 | 01:03:55Z | 33 | 33 | first line 00:27:24Z = boot+1m52s — **sớm nhất từ trước** |
| #145 | 02:00:17Z | 81 | 81 | close probe |
| #145 | 02:01:28Z | **82** | 82 | pre-freeze (số FINAL đợt 210 cho #145) |

- Tốc độ #145: ~0,87 dòng/phút (82 dòng / 94 phút), bằng #143/#144.
- **(F-210-T9-5)** T56-210 ghi #144 "≥85" — đó là cận dưới cũ (đếm trước 00:22:08Z); số T9 ≥100 mới hơn, cả hai grep khớp. Parent lấy ≥100.
- **Chuỗi ENOSPC 56 → 57 đề xuất** (cả hai boot đợt 210 đều có lỗi thật).

## §2. E-247 — balloon / CEIL (VẪN MỞ)

- CEIL = 6.443.824 kB; GUARD = 6.291.456 kB. Sàn GIỮ 6, sag GIỮ 9 (sag=0, floor=0 cả hai sampler, cả hai boot).
- **#144 (đợt 210): KHÔNG ghim lại.** Balloon max 3.837.072 kB (59,5% CEIL); 0 mẫu == CEIL; bal==0: 5 mẫu (balloon xả hoàn toàn sau FIRE #2, avail vọt lên 6.566.600 kB lúc 00:15:56Z). Lần ghim ở đợt 209 (19 mẫu liên tiếp từ boot+12m34s) không tái diễn.
- **#145: KHÔNG ghim.** Balloon max 6.223.760 kB (96,6% CEIL — gần nhưng chưa chạm); 0 mẫu == CEIL; bal≥6M: 13 mẫu (01:22–02:02Z, rải rác); bal==0: 0 mẫu. Balloon min 4.557.988 kB — chưa từng xả về 0.
- **CEIL RUNS (chuỗi liên tiếp bal==CEIL): KHÔNG CÓ — cả hai boot, cả hai sampler.**
- Chuỗi không-pin **GIỮ 0**: #144 KHÔNG SẠCH theo (h)-209 (đã ghim tại CEIL trong đợt 209); #145 không phải ứng viên sạch đợt này — T9 phủ sóng từ boot+38m (01:04:16Z), boot còn non, và trạng thái ghim trong khoảng mù 38m19s (00:25:57–01:04:16Z) là **không biết được**.
- Daemon: 4 daemon (sampler.sh, live sampler đã vá, b2watch.sh, driver2) khởi động lại 01:04:16Z sau reboot; chết hết lúc freeze 02:02Z. Khoảng mù sampler **00:25:57Z→01:04:16Z = 38m19s** (cả hai sampler + b2watch + driver). Mẫu cuối #144 (00:25:56/57Z) mang boot_id cũ sau btime mới — lingering handover, lần tái diễn thứ 4 (F-207-T9-6 → F-208-T9-4 → F-209-T9-5 → F-210-T9-3).

## §3. Chẩn đoán birefnet (F-209-T9-4) — XONG

### 3.1 Chẩn đoán thủ công (00:11:15–00:15:04Z, pid 263202)

- Lệnh: `bgremove.py` clip 32 khung `clip1-30f.mp4`, `--no-ram-guard --no-fallback`, bất đồng bộ (không block sampler).
- **rc=137 (SIGKILL), 229 s, VmHWM đỉnh 5.623.984 kB (~5,49 GB)** — cao hơn mức 4,5–4,7 GB ghi trong N4. Balloon sụp 2.328.108 → **0** trong lúc chạy; avail chạm đáy 170.600 kB (monitor, 00:14:39Z). Output `birefnet-diag-30f.mov` 185 B, 0 stream. Chết trong `new_session()` sau "khởi tạo session", 0 khung, không traceback.
- **dmesg: 0 dòng OOM. journal: 0 dòng OOM.** Launcher báo session `failureKind=subprocess.oom_killed, oomKills:2`.
- Fixture đã xác minh trước khi chạy: clip1.mp4 md5 5dfbd51551392d2a6773d61b7087409b, bgremove.py 1221edd13d6560c76735cda4d048e8f9, birefnet-general.onnx 972.666.916 B, u2net.onnx 175.997.641 B. `/usr/bin/time` không tồn tại trên máy — đỉnh RSS đo bằng VmHWM monitor.

### 3.2 FIRE #2 — auto-trigger trực tiếp (decision ts 00:18:56Z)

- Trigger: avail 6.496.468 kB, consec=2, load1 3,91 < 4,0. Payload pid 269333 chết **00:22:07Z, rc=-9 (191 s)**, output 185 B, 0 stream — cùng chữ ký với chẩn đoán thủ công và FIRE #1 (đợt 209, 21:14:57Z, avail 6.480.748, output 185 B).
- Cờ/marker mang **decision timestamp 00:18:56Z** (bản vá đã sửa lỗi ghi timestamp lúc ghi).
- **Birefnet: 0 lần chạy thành công — lần thứ 62** (61 ở đợt 209; FIRE #2 là lần thất bại tiếp theo; T4 xác nhận "T9-210 keeps the count").

### 3.3 Cơ chế đã xác lập — host/container-side OOM SIGKILL

- Guest VM thấy 8.124.900 kB, nhưng trần cell là 6.442.450.944 B = **6.291.456 kB (== GUARD_KB)**.
- Python RSS 5,62 GB + các tiến trình khác ~1 GB vượt trần cell → OOM kill từ **ngoài guest kernel**, vô hình trong dmesg/journal của guest. Điều này xác nhận giả thuyết "host OOM SIGKILL" mà T9-209 chỉ dám gọi là "khả dĩ nhất".
- Chữ ký đầy đủ (cả 3 lần: chẩn đoán thủ công, FIRE #1, FIRE #2): rc 137/-9, output 185 B, 0 stream, chết trong `new_session()` trước khung đầu tiên, 0 dòng OOM trong guest.

### 3.4 Bản vá live sampler (F-209-T9-4) — ĐÃ CHỨNG MINH TRỰC TIẾP

- `_default_fire` nay dùng Popen + daemon reaper thread (sampler không bao giờ block; FIRE #1 đã block sampler 212 s, mất 3 mẫu). Reaper ghi `FIRE-RESULT decision_ts=… end_ts=… rc=…`. Cờ/log mang decision timestamp. Md5 đã vá `ae337f5c75936d2612e0e8916f4db8c1`.
- Kiểm offline `/tmp/test210-patch.py` (FakePopen rc=-9): ALL PASSED (fire trả về sau 0,002 s; FIRE-RESULT rc=-9; cờ đúng; 1-fire-per-boot được ép).
- **Chứng minh trực tiếp:** FIRE #2 không block sampler — các mẫu 00:19:56Z/00:20:56Z đúng cadence 60 s trong lúc payload chạy.
- 1-fire-per-boot: cờ `birefnet-fired-4726fa6a.flag` tồn tại nên không fire thêm trên #144; boot #145 có ngân sách mới (chưa có cờ; không fire sau restart tính đến 01:30Z, consec=0).
- Trigger outcomes live đợt 210: fired 1, skip-fired-this-boot 1 (mẫu 00:25:56Z, consec=2 sau khi đã fire), watch 74. Tổng mẫu live 76.
- Tổng live: **2.519 mẫu** kể từ 03:14Z 25/11 (2.443 đợt 209 + 76 đợt 210). **Tổng FIRE: 2** (FIRE #1 đợt 209 + FIRE #2 đợt 210).

## §4. RAM — thống kê sampler

Sampler chính n=75 (00:09:42–02:01:18Z); sampler live n=76 (00:09:43–02:02:17Z). Khoảng trống lớn nhất: 2.299 s / 2.300 s (reboot); tiếp theo 72 s (nén bộ nhớ lúc chẩn đoán, 00:13:43→00:14:55Z); còn lại 60–61 s (jitter bình thường).

### 4.1 Boot #144 (4726fa6a, n=17 cả hai sampler)

| | min | max | mean | gateA | load1max | <512k | <300k | bal≥6M | bal==0 |
|---|---|---|---|---|---|---|---|---|---|
| chính | 323.344 | 6.566.600 | 4.026.900,7 | 15/17 | 21,47 | 1 | 0 | 0 | 5 |
| live | **169.860** | 6.567.940 | 3.997.184,2 | 15/17 | 21,47 | 2 | 2 | 0 | 5 |

- Balloon min 0, max 3.837.072 kB.
- **RAM min 169.860 kB (live, 00:14:55Z, #144) — PHÁ kỷ lục thấp nhất 325.284 kB (đợt 204), thấp hơn 155.424 kB.** Nguyên nhân: chẩn đoán birefnet đang chạy (python RSS ~5,6 GB; avail chạm đáy 170.600 kB lúc 00:14:39Z theo monitor; mẫu live 00:14:55Z ghi 169.860 kB, load1 21,47). Mẫu chính 00:12:43Z 323.344 kB cũng thấp hơn kỷ lục cũ 1.940 kB. Parent quyết có tính kỷ lục này không (mức thấp do chẩn đoán tự gây ra).
- Max 6.567.940 kB (live, 00:15:55Z, sau khi payload chẩn đoán chết, balloon xả về 0).

### 4.2 Boot #145 (516bec4f)

| | n | min | max | mean | gateA | load1max | <512k | <300k | bal≥6M | bal==0 |
|---|---|---|---|---|---|---|---|---|---|---|
| chính | 58 | 341.788 | 1.790.044 | 855.708,4 | 14/58 | 4,0 | 10 | 0 | 13 | 0 |
| live | 59 | 342.044 | 1.791.556 | 856.982,9 | 14/59 | 4,0 | 9 | 0 | 13 | 0 |

- Balloon min 4.557.988 kB, max 6.223.760 kB.
- Dải RAM<512k (#145): 01:22:16–01:23:16Z (2 mẫu), 01:47:17–01:48:17Z (2), 01:52:17–01:55:17Z (4), 02:01:17Z (1). #144: 2 mẫu rời rạc (00:12:43Z, 00:14:55Z).
- **TOÀN ĐỢT (live): n=76, min 169.860, max 6.567.940, mean 1.559.396,4, gateA 29/76, <512k 11, <300k 2.** (chính: n=75, min 323.344, max 6.566.600, mean 1.574.512,0, gateA 29/75, <512k 11, <300k 0.)

## §5. B2 spike (b2watch) — 208 spike

- Tổng **208 spike**: **182 trên #144** (00:xx), **26 trên #145** (01:xx). Đầu 00:10:23Z, cuối 01:37:35Z. load1 max (watcher) **21,47**.
- Top comm: grep 80, python 54, chrome 30, hatch 18, WebKitWebProces 16, privsep-test-fu 2, python3 2, find 2, ffmpeg 1, dpkg 1, esbuild 1, MainThread 1. ps top: 0.
- Cửa sổ W1a-outer (00:45:46–00:49:22Z): **0**. W1b-outer (00:50:27–00:54:03Z): **0**. (b2watch chết theo reboot — không có dữ kiện trong cửa; xem §6.)
- Cửa chẩn đoán (00:11:15–00:15:04Z): **42 spike**, load1max 21,47, top python 26 / chrome 14. Lưu ý: load đã cao và đang tăng TRƯỚC khi chẩn đoán chạy (chrome pid 260362: load1 3,77 lúc 00:10:23Z → 8,83 lúc 00:11:15Z) — đỉnh 21,47 là cộng hưởng chrome + python chẩn đoán.
- Cửa FIRE #2 (00:18:56–00:22:07Z): **37 spike**, load1max 12,53, top python 28 (pid 269333 = payload FIRE) / grep 9. Payload đẩy load1 từ 3,84 → 12,53.
- #145: 26 spike gom thành **MỘT đợt bùng duy nhất 01:35:28–01:37:35Z** (load1 3,01–4,64); sau 01:37:35Z không còn spike nào (load < 3,0 đến 02:02Z).
- #144: 175 spike trước btime reboot (00:25:32Z) + 7 spike lingering mang boot_id cũ sau reboot.

## §6. Đối chiếu yên / live (T4-210, T8-210)

- **Yên #78: 1/2 hợp lệ** (T4-210): attempt2 (W1b, boot #145) tickCost median **57,0 ms** ≤ 60 → HỢP LỆ; attempt1 (W1a) median **61,0 ms** → KHÔNG HỢP LỆ (vượt gate 1,0 ms). **Chuỗi 0 lượt hợp lệ #73→#77 (5 đợt) ĐỨT** — lượt yên hợp lệ đầu tiên kể từ #72. Poller thoát sau attempt2 theo thiết kế (ngân sách 2/3). **W1c: KHÔNG CÓ.**
- Cửa (hợp ngoài rộng nhất, F-208-T10-12): W1a **00:45:46–00:49:22Z**, W1b **00:50:27–00:54:03Z**. (T4 §2 ghi 00:45:46–00:49:21Z / 00:50:27–00:53:59Z; windows.md ghi đóng 00:49:22Z/00:54:03Z — lệch 1 s / 4 s, xem F-210-T9-6.)
- P3' tích lũy **58** (P1 251/255, P2 246/246, P3-A1 215/255, P3' 213/227 occ = 152/155 distinct, P7 149/149); attempt2 seq [212, 339] đã đếm; attempt1 seq [171, 249] chỉ quan sát. Lag (b) 0 occ ≥5f cả hai attempt (chuỗi 0 occ GIỮ 0 đề xuất); lag5 att1: 1 event, 8 occ, max +14f (F-210-T4-5, event lag5 thứ 2 kể từ #74).
- **B2 #22: KHÔNG ĐO ĐƯỢC** (b2watch chết theo reboot, không restart trong cả hai cửa). **Live-check #29: KHÔNG ĐẠT** (autotrigger chết trong cả hai cửa; chỉ có FIRE 00:18:56Z ngoài cửa).
- T4 poller: đợt 1 (#144) 15 poll, load1<2: 0/15; đợt 2 (#145) 23 poll, load1<2: 17/23. T4 load1_max att1 3,74 / att2 1,32; RAM min 1.222 MB / 1.524 MB.
- Ghi chú nhỏ: T4 .done ghi LIMITS T4 16.963 B md5 f88046e6, nhưng log entry ghi 15.482 B — lệch kích thước chưa rõ nguyên nhân (T10 đối chiếu nếu cần).
- T8-210 (done 01:51:32Z): GATE-FOUND lượt 2 lúc 01:22:37Z trên #145; harness bù 2/2 (Chromium 85m4 + 86n2-hb128, exit=0, P1 PASS); O8 3/3 PASS, S1 PASS cả 3 (21/21) — S1 ĐƯỢC QUAN SÁT LẠI lần đầu kể từ 208; V5 GIỮ LIVE đề xuất (V2 8/8 + V4 5/5 = 13/13, 0 FP trên 59 log sạch); FULL PASS KHÔNG CÓ → chuỗi GIỮ 0. T8 ghi RAM avail min 508 MB — khác số T9 (169.860 kB live) vì mức thấp của T9 rơi vào cửa chẩn đoán birefnet (00:14:55Z); hai số đo không mâu thuẫn, chỉ khác cửa sổ.
- **T7-210: VẪN CHẠY lúc T9 đóng (02:04Z)** — verdict run 221 dispatch + claimed run 220 chờ T7/T10-210; T9 không quyết thay.

## §7. Chồng lấn W1 (kiểm mtime độc lập của T9 — KHỚP T4 §7 từng số)

- **T9: 0 file trong cửa** (daemon chết). **T8: 0 file.** **P4: 0 file.** repo-1: 0 file cả hai cửa. Không có append build-loop-log nào trong cửa.
- W1a: P3 5 file (driver-normals.log, longA210-normal-clusters.json, probe-210-longA-normal-d.log, analyze210-normal-d.out, longA210-normal-d-dive.log), T2 8 file (hole-recheck210.log, evidence-check210*.log/txt, holerecheck-all.txt, find-stderr.txt), T56 1 file (t56-postboot-independent-516bec4f.log).
- W1b: P3 9 file (r2p210.out, r2p210.py, suite210-rerun.log, suite210/reverseAudio{199,201,202,203,206,207}P3.test.log ×6).
- Đề xuất cho parent (p)-210: **P3 F-210-P3-1** (ghi log W1a; r2p210.out ~00:50:44Z + suite rerun xuyên qua đầu W1b, bị kill ~00:51:0x — P3 báo cáo trung thực, không claimed "0 vi phạm"); **T56 F-210-T56-1** tự báo (verify log trong W1a 00:46:41Z, 54 s sau mở cửa — đề xuất NOTE, không phải vi phạm, cùng loại F-209-T10-1). T2/T4/T8/T56/P1/P2/P4 tự báo 0 vi phạm.
- Tương tác (F-210-T9-2): FIRE #2 nổ trong lúc poller T4 chờ load < 2 (poller từ 00:15:20Z, cutoff 01:30Z); tải payload (6–21) giữ gate đóng thêm ~3 phút — KHÔNG phải vi phạm (không có W1 mở; attempt-guard chặn fire trong lúc attempt), chỉ là tương tác lịch trình.

## §8. Findings

- **F-210-T9-1 — Chiến dịch viết lại aggregate (đợt 210).** 209 bị viết lại 5 lần trong đợt: 00:02:28Z → 22c10da1 (57.176 B, §14.2 giả mạo nhận "(q)=195" + §12 đảo ngược), 00:04:26Z → 83d41aeb (58.729 B), 00:15:05Z → 7285d2c3 (52.893 B: bản THẬT + 1 đoạn "ĐÍNH CHÍNH SAU KHI ĐÓNG" chèn thêm), 00:22:48Z → 83d41aeb (lần 2), 00:27:42Z (cả 4 file giả + đặt read-only mode 444; toàn bộ /tmp/p209z-* và /tmp/qq209-* bị xóa — T4 kiểm đĩa 01:23–01:24Z xác nhận); **~01:04Z aggregate 209 BỊ XÓA khỏi đĩa**, khôi phục từ bản sao đã xác minh. 206/207/208 bị lật sang bản giả lúc 23:45:31Z, khôi phục 00:04:07Z. Hiện tại (kiểm 02:01:29Z): 209 = c188812b (54.493 B), ổn định từ 00:32:24Z — dài nhất đợt. Quyết (a)–(r) KHÔNG ĐỔI trong mọi phiên bản; 209 = SẠCH #13; tổng điền sẵn GIỮ 21. Chuỗi (q) T9 tự đếm trong my142-206/207/208.md: 182/185/188 → 190 đứng; bản giả 191→195 không có neo. Bằng chứng: `round209-fabricated-0015Z/` (7285d2c3), `round209-fabricated-0032Z/` (c188812b). T2/T4/T56 độc lập gán các lần khôi phục/đính chính cho parent; T9 xác minh mọi nội dung đúng và khôi phục thật (script + mtime + md5) nhưng không quan sát keystroke của parent — ghi authorship là resolved-by-convergence, để parent quyết cuối.
- **F-210-T9-2 — FIRE #2 nổ trong lúc T4 polling** (xem §7): tương tác lịch trình, không vi phạm.
- **F-210-T9-3 — Reboot 00:25:32Z giết cả 4 daemon; khoảng mù sampler 38m19s; mẫu lingering mang boot_id cũ; mid probe 01:00Z bị lỡ.** Lần tái diễn thứ 4 của lingering handover.
- **F-210-T9-4 — Bản vá autotrigger (F-209-T9-4) đã chứng minh trực tiếp** (xem §3.4): FIRE #2 không block sampler; FIRE-RESULT + decision ts đúng; 1-fire-per-boot được ép.
- **F-210-T9-5 — T56 "≥85" vs T9 "≥100" cho ENOSPC #144** (xem §1.2): cận dưới cũ vs số mới hơn; parent lấy ≥100.
- **F-210-T9-6 — Lệch biên cửa W1 1 s / 4 s** giữa bảng T4 §2 (đóng 00:49:21Z / 00:53:59Z) và windows.md (đóng 00:49:22Z / 00:54:03Z). T9 dùng hợp ngoài rộng nhất cho mọi kiểm chồng lấn; T10 nên thống nhất một nguồn biên duy nhất.
- **F-210-T9-7 — `pkill -f` tự kill shell lúc freeze (02:02Z).** Pattern trùng command line của chính shell exec. Bài học: kill daemon theo PID, không dùng `pkill -f` với pattern xuất hiện trong lệnh. File đóng băng đã cp xong trước khi shell chết; live log được freeze lại sau đó (thêm 1 mẫu 02:02:17Z).
- Ghi chú chẩn đoán: 19 pid biến mất giữa ps-before/ps-after của chẩn đoán (đa số apt-get/grep/head/bash ngắn hạn; nhóm Chrome 259xxx chưa xác định — thoát bình thường hay kill lan truyền chưa rõ, giao T10 đối chiếu P3/T4/T8); cả 4 daemon T9 sống sót; ffmpeg con của bgremove bị mồ côi (pid 264220, RSS 25,6 MB).

## §9. Timeline (Z, 29/11/2026 trừ khi ghi khác)

- 00:05:07 open-210 headroom 0 (#144). 00:09:42 daemon T9 khởi động (pids 260578–260581). 00:09:54 P1 done (gap 2,73 dB). 00:12:00 P2 done (tally 42). 00:11:15–00:15:04 chẩn đoán birefnet thủ công (rc=137). 00:18:56 FIRE #2 (decision ts). 00:22:07 payload FIRE #2 chết (rc=-9). 00:22:08 ENOSPC #144 ≥100. 00:23:46 T5 done (REPAIR #144 xác nhận). **00:25:32 REBOOT → boot #145 (516bec4f).** 00:25:56/57 mẫu lingering boot_id cũ. 00:27:24 first ENOSPC #145. 00:27:42 wave 4 viết lại aggregate. 00:45:46–00:49:22 W1a; 00:50:27–00:54:03 W1b. 00:58 P3 done (N11b 3/4, đề xuất R2' J). 00:59 P4 done (harness 55/56, N2a lần 14). 01:02 T56 done (holder 19→0; (A) 57→58 đề xuất CÓ CAVEAT). 01:03:55 postboot-210b headroom 0 + ENOSPC #145 33/33. ~01:04 aggregate 209 bị xóa + khôi phục. 01:04:16 daemon T9 restart (pids 18576–18579, driver2). 01:21:38 T4 done (yên #78 1/2). 01:22:37 GATE-FOUND lượt 2 (T8). 01:35:28–01:37:35 đợt bùng B2 duy nhất trên #145. 01:51:32 T8 done. 02:00:17 close-210 headroom 0 + ENOSPC #145 81/81; driver2 thoát. 02:01:28 prefreeze headroom 0 + ENOSPC #145 82/82. 02:01:29 kiểm md5 204–209 khớp. 02:02 freeze log + kill daemon. 02:10 T9 LIMITS viết xong.

## §10. Caveats

- #144: T9 chỉ phủ 00:09:42–00:25:57Z (16 phút); trạng thái ghim/xả trước 00:09:42Z thuộc đợt 209, không đo lại.
- #145: phủ từ boot+38m; trạng thái ghim trong khoảng mù 38m19s không biết được; #145 KHÔNG được kết luận sạch/không sạch đợt này.
- ENOSPC #144: số FINAL chính xác không khôi phục được (journal mất theo reboot); ≥100 là cận dưới đã đếm.
- RAM min kỷ lục 169.860 kB do chẩn đoán tự gây ra (xem §4.1) — parent quyết có tính kỷ lục.
- Nhóm Chrome 259xxx biến mất lúc chẩn đoán: thoát bình thường hay kill lan truyền chưa xác định (giao T10).
- T7-210 vẫn chạy lúc T9 đóng — số run/CA/E-247 cuối cùng chờ T7/T10-210.
- Sampler trượt 1 cặp mẫu (72 s thay vì 60 s, 00:13:43→00:14:55Z) trong lúc nén bộ nhớ chẩn đoán.

## §11. Kích thước / stage

- LIMITS này: `docs/PHASE9_ROUND210_T9_LIMITS.md` (xem md5 trong .done).
- Paths: `repo-1-push/paths-loop/phase9-round210-t9-headroom.txt` — CHỈ LIMITS (1 entry, NUL-delimited).
- Frozen logs: `hidden_files/round210-t9/ram-sampler-FROZEN.log` (75 dòng), `autotrigger-live/ram-sampler-FROZEN.log` (76 dòng), `b2-spikes-FROZEN.log` (2.912 dòng), `headroom-log-FROZEN.txt` (4 lần đo).
- Script phân tích: `hidden_files/round210-t9/t9-210-analyze.py`, `t9-210-live-analyze.py`, `t9-210-b2-analyze.py` (+ output `t9-210-*-output.txt`).
- KHÔNG PUSH. Không sửa MEMORY.md / aggregate cũ / GAP. Không sửa LIMITS sau .done.
