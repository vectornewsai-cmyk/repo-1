# T56-263 — POSTBOOT / HARNESS / STALE / WATCHER — ĐỢT 263

- Đợt mở: 02:35:51Z 09/12/2026 (09:35:51 +07). Hạn cứng: 05:35:51Z. Nộp: 04:3xZ (sau hạn nộp sớm ~04:35:51Z vài phút — do harness chạy lại lần 2 sau reboot #54 + chờ T8 xong).
- Boot lúc mở: #234 (btime 1796781794 = 02:03:14Z, boot_id 1590cd9a-...). Boot lúc nộp: **#235** (btime 1796788427 = 03:53:47Z, boot_id a7258278-...).
- Neo: r262 = 14/30/30/29; 204–262 = **748/3.163/2.970/2.926**; DECODE 129; STALE 24; Marker 153; (q) parent-262 = 59.
- Kit: `~/workspace/goals/capcut-clone-video-editor/hidden_files/round263-t56/` (xây từ round262-t56: 27 file script/py/mjs, không copy log/JSON/flag; bash -n 18/18, python ast 7/7, node --check 3/3).
- **TBD: 0.**

## §1. POSTBOOT — #232 FINAL, #233 CHƯA PHÁN, #234 FINAL, #235 PASS (chưa FINAL)

### #232 — PASS → FINAL
- Flag `POSTBOOT_PASS-f0926429` nguyên vẹn sau khi #232 chết: **1.080 B / md5 `0695831e`**.
- #232 chết 01:47:21Z (reboot #52, parent (b)-262 phán REBOOT THẬT) → **#232 = PASS FINAL**.

### #233 — CHƯA PHÁN (không có artifact)
- Không tồn tại artifact postboot-check nào cho boot_id `9ca26ded` (grep toàn bộ kit/docs round26[0-2] đều trống).
- #233 chết ~02:03:14Z (reboot #53 — parent CHƯA phán). Parent/T2-263 quyết.

### #234 — PASS → FINAL (có repair thủ công, tiền lệ boot #45)
- poll0 FAIL 02:45:04Z (boot+41m50s), exit 1: `t56-postboot-poll0-1590cd9a.log` **1.146 B / md5 `7188cfd7`** — thiếu 5 lib (libevent/libEGL/libavif/libdw/libevdev), GST 0 file, 13/13 gói apt thiếu, wrapper PASS; replay KHÔNG chạy (dpkg 2 dòng, không apt-get, cache 0, lists 3).
- recheck FAIL 03:35:35Z (boot+1h32m21s), **byte-identical poll0** (cùng md5) — file đổi tên `t56-postboot-recheck-1590cd9a.log` để khỏi nhầm với verify PASS.
- **Repair (manual --repair)**: gate CLEAR 03:35:59Z, rc=0, 03:35:59–03:39:11Z (**3m12s**): `apt-get update` OK + cài 13 gói; GST symlink → debroot (269 file); dpkg 2 → 889 dòng (md5 `9e189109`); cache 0 → 123; lists 3 → 75; gst 0 → 269; libc-bin cài 2.39-0ubuntu8.12 (lưu ý: #232 replay cài .13). Log: `t56-postboot-repair-1590cd9a.log` + bản copy apt `t5-postboot-repair-apt-1590cd9a.log` (57.905 B). Không có marker W1 trong lúc repair (kiểm trước và sau).
- verify PASS 03:39:21Z (boot+1h36m07s), exit 0: `t56-postboot-verify-1590cd9a.log` **907 B / md5 `21fcc1f3`** (wrapper/libs/GST/apt 13/13 PASS; KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit). poll2 03:39:27Z byte-identical verify.
- Selfcheck sau repair: 977 B (ghi đè file 990 B trước repair — cùng tên file theo boot_id theo thiết kế; số trước repair giữ trong LIMITS + selfcheck của T01/T8).
- Flag `POSTBOOT_PASS-1590cd9a` nguyên vẹn sau khi #234 chết: **1.489 B / md5 `02a7f4c0`**, viết 03:39:49Z sau gate CLEAR → **#234 = PASS FINAL**.

### #235 — PASS (chưa FINAL — còn sống lúc nộp)
- poll0 FAIL 03:56:44Z (boot+2m57s), exit 1: `t56-postboot-poll0-a7258278.log` **1.146 B / md5 `56398ed1`** — cùng dạng (5 lib thiếu, GST 0, 13/13 apt). Selfcheck trước replay: 992 B / md5 `51b4deff` (6/6 lib thiếu, GST 0, dpkg 2, cache 123, lists 3, MemAvailable 984 MB, Balloon 3.866.208 kB). **Replay ĐANG CHẠY lúc poll0**: `apt-get update` pid 843 từ 03:54Z (wrapper os-intent replay của Hatch, pid 822). Cache 123 .deb sống qua reboot (RV-backed `/var/cache/apt/archives` tồn tại qua reboot/rebuild rootfs).
- recheck FAIL 04:07:30Z (boot+13m43s), exit 1: `t56-postboot-recheck-a7258278.log` **869 B** — libs PASS 5/5 + GST PASS (269 file, thư mục THẬT từ apt), **chỉ thiếu libwebkitgtk-6.0-4 = 12/13**; replay vẫn chạy (dpkg 1.238 dòng, apt pid 15084).
- verify PASS 04:10:43Z (boot+16m56s), exit 0: `t56-postboot-verify-a7258278.log` **816 B / md5 `8c06e5f7`** (wrapper/libs/GST/apt 13/13 PASS; KẾT LUẬN: ĐỦ ĐIỀU KIỆN chạy WebKit).
- poll2 04:10:50Z, exit 0: `t56-postboot-poll2-a7258278.log` **byte-identical verify** (cùng md5 `8c06e5f7`).
- Watcher check-only: `t5-postboot-poll0-a7258278.log` **816 B / md5 `8c06e5f7` — byte-identical verify** (gen 8 chạy 04:11Z sau REPLAY_DONE).
- Selfcheck sau replay: 929 B (ghi đè file 992 B trước replay; MemAvailable 892 MB, Balloon 4.729.288 kB lúc ~04:10:50Z).
- Flag `POSTBOOT_PASS-a7258278`: **1.329 B / md5 `46300636`**, viết 04:11:15Z sau gate CLEAR (md5 ban đầu `e098a0b7` trước khi sửa 1 lỗi đánh máy "(k hac #234)" → "(khac #234)").
- **#235 = PASS, CHƯA FINAL** (còn sống lúc nộp). **KHÔNG repair** trên #235 — replay hệ thống tự hoàn thành (khác #234).
- Lưu ý chéo: T2-263 phán (m) #234 = 0 FINAL, (m) #235 RAW = 1 — (m) là chỉ số riêng, không phải POSTBOOT; không mâu thuẫn với POSTBOOT #234 = PASS FINAL ở đây.

## §2. CHUỖI BOOT — #232 → #233 → #234 → #235 (2 reboot trong đợt)

- Kernel giữ **7.0.0-56-generic** suốt đợt.
- **#232**: btime 1796774046 = 23:54:06Z 08/12, boot_id `f0926429-...`; chết 01:47:21Z (reboot **#52**, REBOOT THẬT per parent (b)-262); sống **6.795 s**.
- **#233**: btime 1796780841 = 01:47:21Z, boot_id `9ca26ded-...`; chết ~02:03:14Z (reboot **#53**, parent CHƯA phán); sống **953 s** (15m53s).
  - **ĐÍNH CHÍNH T01-263**: `gap190-draft.md` dòng 19 ghi #233 sống "5.833 s" — **SAI**, đã xác minh trực tiếp 953 s.
- **#234**: btime 1796781794 = 02:03:14Z, boot_id `1590cd9a-6ab3-4870-b090-83fc54fbc5d7`; chết **03:53:47Z** (reboot **#54**, phát hiện ~03:54:50Z sau một lần runtime restart; parent CHƯA phán); sống **6.633 s** (1h50m33s).
- **#235** (hiện tại): btime 1796788427 = 03:53:47Z, boot_id `a7258278-1fa8-4bb8-a2e3-01990d43d69f`; /proc/1 start 03:54:04Z (+17 s, cùng mẫu các boot trước); journal chỉ idx 0 = #235; wtmp bắt đầu 03:54:05Z; /tmp bị wipe; dpkg.log reset 2 dòng.
- Lệch đồng hồ giữa các boot tồn tại (đồng hồ boot cũ chạy nhanh ~29 s ở #52, ~30 s ở #54 — watcher poll cuối 03:54:17Z theo đồng hồ cũ vs btime 03:53:47Z theo đồng hồ mới).

## §3. REPLAY — #234 ĐÌNH TRỆ 92+ PHÚT (F-263-T56-1); #235 TỰ HOÀN THÀNH

### F-263-T56-1 (MỚI): replay #234 đình trệ — 0 hoạt động apt trong 92+ phút
- Từ poll0 (02:45:04Z) tới recheck (03:35:35Z): không apt-get nào, dpkg.log đóng băng 2 dòng. 2 dòng dpkg lúc 02:35:42Z là `dpkg --configure -a` (preflight của replay, boot+32m29s) rồi dừng — sau đó không `apt-get update`, không cài gói.
- Tệ nhất trong chuỗi gần đây (boot #53 15/11: đình trệ 65+ phút; boot #54: apt đầu tiên boot+47'14"). Cache bị dọn quanh lúc mở đợt (archives mtime 02:36:06Z, 0 .deb so với 192 ở #231/#232).
- ENOSPC #234: 3 lần @ ~02:39Z (T01); journal ghi "No space left on device" cho một inotify watch lúc 02:36:36Z; trần inotify 63.756.
- Khác biệt chưa rõ nguyên nhân: replay #235 bắt đầu boot+59s, #234 boot+32m29s (xem §3 dưới) — có thể do thời điểm reconcile trigger / áp lực ENOSPC trên #234.

### Replay #235 — tự hoàn thành, không repair
- 03:54:46–47Z (boot+59–60s): `dpkg --configure -a` (2 dòng đầu, md5 `79e0aab3`).
- `apt-get update` pid 843: 03:54–~04:04Z (**~10 phút**, mirror chậm — tiền lệ #47 ~12 phút).
- Cài gói 04:04–04:10:20Z: dpkg 2 → **1.569 dòng, md5 `f1997cad`** (trùng số dòng #232: 1.569); cache 123 → 180; lists 3 → 71; gst 0 → 269 (thư mục THẬT từ apt).
- Gói chốt: libgtk-4-media-gstreamer 04:05:23Z; gstreamer1.0-tools 1.24.2-1ubuntu0.2 04:10:15Z; **libwebkitgtk-6.0-4 2.52.6-0ubuntu0.24.04.2 04:10:20Z** (gói cuối); libc-bin 2.39-0ubuntu8.13 04:10:20Z.
- Poll theo dõi 03:58–04:07Z (10 phút, mỗi 60 s): dpkg 2 → 28 → 444 → 644 → 1.204 → 1.379 → 1.462 → 1.569; apt pid đổi 843 → 10414 → 11985 → 13347 → 14892 → 17589 → 20013 rồi hết (04:10:37Z REPLAY-QUIET).

### Balloon / MemAvailable (ghi từng lần đo theo giờ, không trung bình)
- T01 02:39:30Z: avail 652.444 kB / Balloon 6.068.084 kB (thấp nhất chuỗi; headroom ~375.740 kB dưới CEIL 6.443.824).
- T8 02:39:59Z: Balloon 5.313.016 kB.
- T56 02:45:04Z: avail 1.757 MB / Balloon 4.772.928 kB; 03:17:53Z: avail 696.124 kB / Balloon 4.700.708 kB; 03:28:15Z: avail 1.061.476 kB / Balloon 5.552.684 kB; sau repair #234: avail 1.267 MB / Balloon 5.179.632 kB; #235 sau replay (~04:10:50Z): avail 892 MB / Balloon 4.729.288 kB.

## §4. WATCHER — gen 6 chết cùng #52; gen 7 STALL-OBSERVED; gen 8 đang chạy trên #235

- **Gen 6** (pid 3615, trên #232): chết cùng #52; poll cuối 01:47:50Z theo đồng hồ cũ; log 164 dòng, 20.284 B, md5 `f901449a`; 0 dòng NEWBOOT/END/STOP.
- **Gen 7** (pid 154100, spawn 02:45:31Z trên #234, gate CLEAR 02:45:22Z): dòng START bị BỎ QUA đúng — marker DECODE xuất hiện 02:45:23.934Z, 1 s sau lần kiểm gate. Poll đầu tiên được ghi 03:25:39Z; **STALL-OBSERVED 03:25:39Z** (boot_age 4.945 s, đóng băng 2.996 s, dpkg 2 — MONITOR_ONLY, không repair, done=1 theo F-245-T56-18); **W1-SKIP-SUMMARY 161 dòng bị bỏ** trong cửa DECODE (~80 poll × 2 + dòng START); thêm **W1-SKIP-SUMMARY 7 dòng** trong cửa W1 (03:44:42Z); quan sát repair trực tiếp (03:38:41Z apt=[182839]; 03:39:11Z dpkg 889). Chết cùng #54; poll cuối 03:54:17Z theo đồng hồ cũ. Không ghi REPLAY_DONE (done=1 từ trước) — đúng theo tiền lệ 255.
- **Gen 8** (pid 2789, spawn 03:56:07Z trên #235, gate CLEAR): đang chạy; tái dùng `replay-watch-263.sh` nguyên trạng (header vẫn ghi #234 — đã ghi chú, không ảnh hưởng; LOG=$DIR nên log nằm trong kit round263-t56). START: boot a7258278, init dpkg 2 dòng md5 `79e0aab3`, cache 123, lists 3, gst 0. **REPLAY_DONE 04:11:14Z** (dpkg 1.569, gst 269, cache 180, lists 71) + chạy check-only (poll0) byte-identical verify (§1). Log: `replay-watch-263.log` **134 dòng / md5 `0e1cb1e1`** (lúc 04:33Z); poll mỗi 30 s; dpkg ổn định 1.569 md5 `f1997cad` từ ~04:10Z.

## §5. HARNESS — chạy 1 (#234) dở dang do #54; chạy 2 (#235) 5/5 KHÔNG FAIL

### Cửa đo trong đợt
- **DECODE S1-263**: mở 02:45:24Z (marker tại goal `hidden_files/DECODE-MEASURING`, mtime 02:45:23.934Z), **GO 03:25:11Z** (39m47s). Các pha: smoke 02:47, long 02:52, normal-a 03:06, normal-b 03:12, normal-c 03:19, normal-d 03:24. P3 giữ mốc chính thức. T56 không ghi gì vào repo-1/kit trong cửa (chỉ /tmp: poll0/selfcheck/bản nháp verify, rebuild fixture).
- **W1-263**: mở **03:40:49.6Z** (3 marker, cùng ms), đóng ~03:44:25Z (vite lock REL, hold_s=216; ~3m36s). Lần launch harness đầu tiên của T56 bị **BLOCK ĐÚNG** bởi gate-check lan2 FAIL lúc 03:40:50Z (driver không launch, không vi phạm, không tạo log harness). T4-263 attempt1 (vite port 5187).

### Chạy 1 — trên #234: 3/5 KHÔNG FAIL, bị #54 ngắt giữa chừng
- Driver pid 190446, launch 03:46:00Z (gate CLEAR 03:45:59Z; CHECK-FRESH-OK; BOOT-CHECK-OK; Xvfb:199 của T56). Thứ tự chạy TRƯỚC T8 (xem §10).
- wk 84l10 KHÔNG FAIL 03:48:18Z; wk 85m4 KHÔNG FAIL 03:51:59Z; cr 84l10 KHÔNG FAIL 03:53:31Z — cả 3 JSON ok=True.
- **Bị reboot #54 ngắt giữa cr 85m4** (bắt đầu 03:53:51Z theo đồng hồ cũ, ~26 s sau thì chết). cr 86n2 chưa chạy.
- JSON chạy 1 (giữ trong `smoke/attempt1/`, tiền tố boot1590cd9a): wk 84l10 **49.083 B**, wk 85m4 **98.997 B**, cr 84l10 **44.837 B** — đều ok=True.
- **MẤT BẢN TÓM TẮT chạy 1**: live summary chạy 1 (13.402 B) bị ghi đè khi chạy 2 bắt đầu (driver truncate $SUM lúc start); JSON chạy 1 vẫn giữ nguyên. Ghi nhận để các đợt sau biết: muốn giữ summary chạy trước thì copy ra trước khi chạy lại.

### Chạy 2 — trên #235: 5/5 KHÔNG FAIL, ALL DONE 04:31:57Z
- **F-263-T56-2 (MỚI): va chạm Xvfb :199 với T8.** Launch lần 1 lúc 04:12:09Z THẤT BẠI sạch: Xvfb :199 đang bị T8 giữ (driver T8 pid 10036, chạy từ 04:03:55Z) → "Server is already active for display 199" → "Xvfb :199 KHONG len" → driver exit 1. Không vi phạm, không phase nào chạy. T8 xong 04:16:44Z (4/5 KHÔNG FAIL — wk 84l10 FAIL E4, xem §6); T56 launch lại 04:18:43Z (gate CLEAR 04:18:39Z), driver pid 26344, Xvfb :199 pid 26290.
- **ALL DONE 04:31:57Z — 5/5 KHÔNG FAIL**, `ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0`:
  - wk 84l10 KHÔNG FAIL 04:21:33Z; wk 85m4 KHÔNG FAIL 04:24:15Z; cr 84l10 KHÔNG FAIL 04:25:30Z; cr 85m4 KHÔNG FAIL 04:27:49Z; cr 86n2 KHÔNG FAIL 04:31:48Z.
- JSON chạy 2 (tiền tố boota7258278, đều ok=True): wk 84l10 **35.314 B**, wk 85m4 **123.168 B**, cr 84l10 **47.362 B**, cr 85m4 **186.322 B**, cr 86n2 **222.134 B**. Log từng phase trong `smoke/attempt1/` (run-webkit-84l10.log 2.821 B, run-webkit-85m4.log 4.305 B, run-chromium-84l10.log 2.803 B, run-chromium-85m4.log 4.354 B, run-chromium-86n2-hb128.log 6.874 B).
- Live summary: `smoke/run-webkit-summary.txt` **37.792 B / md5 `b8a95041`**; snapshot trong attempt1: 23.144 B / md5 `25397d3a` (cùng ALL DONE + 5 dòng KHÔNG FAIL). Phase-gate: **17/0/0** (`smoke/phase-gate-263t56.log`, 20 dòng, kiểm cuối PASS 8/8 VANG).
- Vite hold: tất cả đã REL (REL cuối 04:31:57Z, hold_s=232, cr 86n2).
- Fixture rebuild trước chạy 2 (sau #54 wipe /tmp): md5 khớp kỳ vọng đợt 125 (hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy byte-identical); blend media nguyên (ocean-a50 `f1e277f0`, slov-a085 `f4c35a6a`).
- Driver re-baseline #234 → #235 trước chạy 2: EXPECT_BOOT/EXPECT_BTIME/JSON prefix + comment boot trong 4 script (`run-webkit-263t56-5pha.sh`, `run-webkit-263t56.sh`, `run-chromium-263t56.sh`, `o8-driver-263t56.sh`); bash -n OK; không còn sót `1590cd9a`/`1796781794`.
- P1-263 probe dùng Xvfb:196 (pid 190221) — không liên quan driver T56 (chỉ dùng :199 cho cả 5 pha); probe P1 chết cùng #54.

### Đối chiếu T8-263 (đã nộp LIMITS 04:24Z, 43.637 B / md5 `8c909205`)
- T8 trên #235: 4/5 PASS (04:04:00–04:16:44Z) — wk 84l10 **FAIL E4** (exit 1; ct=3,967, ended=false, restart 8→10); wk 85m4 + cr 84l10 + cr 85m4 + cr 86n2 đều exit 0.
- T8 launch 04:03:55Z — **TRƯỚC khi replay xong** (libwebkitgtk cài 04:10:20Z; verify PASS của T56 lúc 04:10:43Z). T56 launch lại 04:18:43Z — **SAU verify PASS** — wk 84l10 PASS.
- Mâu thuẫn cần parent phán (§6): cùng boot #235, cùng phase wk 84l10 — T8 FAIL, T56 PASS. Lưu ý trung thực: ct=3,967 của T8 cho thấy browser đã chạy và phát được khung hình (không phải lỗi launch thuần túy do thiếu lib), nên T56 không tự kết luận FAIL của T8 chỉ do thiếu lib; T8 là owner chẩn đoán E4.

## §6. CHUỖI (đề xuất — parent quyết)

- **86n2-clean: 8 → 9 (đề xuất)** — cr 86n2 PASS thật trên #235 ở CẢ T8 và T56 (P6 KHÔNG-KẸT, 0 restart). T8 đề xuất 8 → 9; T56 đối chiếu khớp.
- **Stall 85m4 (P1-phaseA): KHÔNG tái diễn — đợt sạch thứ 9 liên tiếp (đề xuất)** — P1 extraCount=0 ở cả 4 lần đo m4 trên #235 của T8 (wk + cr); T56 đối chiếu: wk 85m4 + cr 85m4 đều KHÔNG FAIL, JSON ok=True.
- **84l10-clean: TRANH CHẤP — T8 đề xuất 1 → 0 (GÃY lần 2); T56 đưa bằng chứng ngược, parent phán.**
  - T8 (owner): wk 84l10 FAIL E4 trên #235 → GÃY 1 → 0; T56 wk 84l10 PASS trên #234 (boot đã chết) ghi riêng, không phục hồi chuỗi (tiền lệ 261).
  - T56 (bằng chứng mới T8 chưa có lúc nộp 04:24Z): wk 84l10 **PASS trên #235 (boot đang sống, cùng boot với FAIL của T8)** — 04:21:33Z, JSON 35.314 B ok=True, sau verify PASS 04:10:43Z.
  - Phân biệt với tiền lệ 261: PASS ở 261 là trên boot ĐÃ CHẾT; PASS chạy 2 đợt này là trên boot ĐANG SỐNG, cùng boot với FAIL của T8. Parent cân: FAIL của T8 xảy ra lúc replay đang cài dở (lib chưa đủ tới 04:10:20Z); PASS của T56 xảy ra sau khi môi trường đã PASS đầy đủ. Nếu parent tính lần chạy lại sạch của T56 thì chuỗi GIỮ 1; nếu parent giữ verdict owner T8 thì GÃY 1 → 0.
- Các chuỗi khác theo §6 LIMITS-262 (7→8 / clean 8th round / 0→1) được thay bằng 3 đề xuất trên theo số liệu T8-263 §6 (T8 là owner chuỗi harness; T56 chỉ đối chiếu).

## §7. BỘ KIỂM (suites) — chạy trên #234, gate CLEAR từng lần

- fail-loud: **29 PASS / 0 FAIL / 0 SKIP**, rc=0 (03:28:38–03:28:42Z; chạy TRƯỚC harness theo F-262-T56-11). 29 không phải 30 vì T2 lấy nhánh "no prior summary" (1 check) thay vì 2 check live-summary-restore như lần chạy lại ở 262 — đã xác minh bằng diff script, không phải thiếu check. Bằng chứng: `smoke/test-fail-loud-263t56.out` (2.321 B / md5 `312e358a`).
- bootcheck-waiter: **16/0/0**; o8gate: **9/0**; waiter-glob: **21/0/0** (03:30–03:34Z). Log trong `smoke/` (`test-bootcheck-waiter-263t56.log` 1.755 B, `test-o8gate-glob-263t56.log` 3.533 B).
- Cell-health: xem §1 (libs/GST/dpkg qua postboot check) + §3 (Balloon/MemAvailable).

## §8. STALE / PRUNE — 24 → 25

- **STALE 24 → 25** (re-check `--stale-only` 04:32:54Z, sau harness chạy 2): ACQ **1.434**, REL **1.409**, orphans **25**, unmatched REL 0, possible running holds 1.
  - Neo lấy từ quyết (g) đợt trước (STALE 24 — parent-262), KHÔNG từ LIMITS của T56 (bài học 247).
  - Orphan mới duy nhất: **2026-12-09T03:53:51Z t56-round263 port=5490** — hold cr 85m4 của T56 chạy 1, bị #54 giết (đã dự báo trước chạy 2; P1 probe hold có thể cũng mồ côi nhưng không thấy trong danh sách orphan — P1 dùng port khác/đã REL).
  - Orphan mới nhất trước đó vẫn là t56-round260 17:49:18Z port 5390 (như 262).
  - 1 possible running hold (<1h, chưa REL lúc quét): không tính orphan; các ACQ cuối của T56 đều đã REL (REL cuối 04:31:57Z hold_s=232).
  - Bằng chứng: `stale263-check.txt` **1.442 B / md5 `86d51e17`** (viết lại 04:32).
- **Prune 132**: queue 70 trước/sau, 0 candidate (python + find đồng ý), 0 deleted, overdue >168h **GIỮ 35**. Lưu ý: lần chạy đầu fail assert `close-168h` của chính script — do HI date ghi sai (12-03, đúng là **12-02 05:35:51Z**); đã sửa HI + find bound + docstring, chạy lại OK. Assert (bài học F-247-T56-8) hoạt động đúng như thiết kế.

## §9. MARKER — 153 → 154

- **Marker 153 → 154** (chỉ +#234; #235 còn sống lúc nộp nên chưa đếm).

## §10. QUAN SÁT KHÁC

1. **Thứ tự chạy đảo (T56 trước T8 → T8 trước T56).** Chạy 1: T56 chạy trước T8 vì wait-gate của T8 bị kẹt ở T4-263 `.done` (t4=0 ở poll 68, 03:53:42Z) + postboot; driver T56 giữ phase theo marker (F-235-T8-1) nên W1 giữa chừng vẫn an toàn. Wait-gate T8 chấp nhận log poll của T56 làm bằng chứng postboot (F-251-T8-1); nó lên postboot263=1 ở poll 54 (03:39:41Z) qua log verify của T56. Chạy 2: T8 chạy trước (relaunch thủ công 04:03:55Z sau #54, không chờ T4 `.done`); T56 chờ T8 xong mới launch lại (F-263-T56-2).
2. **MEMORY.md bị sửa từ ngoài trong đợt này**: mục đợt 243 bị xóa (bảo trì bộ nhớ rút gọn về ngân sách 20.000 B — cùng mẫu đợt 247/255/261). T56 KHÔNG sửa MEMORY.md; ghi nhận làm quan sát.
3. **T01-263 sai số**: xem §2 (5.833 s → 953 s).
4. **T8 LIMITS đã xác minh chéo cờ POSTBOOT #230**: T8 đo trực tiếp 04:21:45Z — cờ POSTBOOT_PASS-6dba31e3 là 1.129 B / md5 `d6f5c57f` (parent (g)-261 ghi "956 B / 7d6115fa" là sai số/md5 của cờ POSTBOOT_PASS-86e54f40 #226); verdict POSTBOOT #230 = PASS không đổi. Khớp với quan sát của T56 ở đợt 262.
5. **Các luồng khác đã nộp** (lúc T56 nộp): P1 (04:02Z), P2 (04:33Z), P3 (03:38Z), T01 (02:42Z), T1 (02:40Z), T2 (03:59Z), T4 (03:56Z), T7 (02:41Z), T8 (04:24Z). T5 chưa nộp lúc này.
6. **Không có kit worker mạo danh đợt này** (khác 261/262 — không phát hiện file kit lạ; chỉ có MEMORY.md bị rút gọn ngoài như mục 2).

## §11. CHỈ MỤC BẰNG CHỨNG (kit round263-t56)

- Postboot #234: `t56-postboot-poll0-1590cd9a.log` 1.146 B / `7188cfd7`; `t56-postboot-recheck-1590cd9a.log` (byte-identical poll0); `t56-postboot-repair-1590cd9a.log`; `t5-postboot-repair-apt-1590cd9a.log` 57.905 B; `t56-postboot-verify-1590cd9a.log` 907 B / `21fcc1f3`; `t56-postboot-poll2-1590cd9a.log` (byte-identical verify); `POSTBOOT_PASS-1590cd9a` 1.489 B / `02a7f4c0`.
- Postboot #235: `t56-postboot-poll0-a7258278.log` 1.146 B / `56398ed1`; `t56-postboot-recheck-a7258278.log` 869 B; `t56-postboot-verify-a7258278.log` 816 B / `8c06e5f7`; `t56-postboot-poll2-a7258278.log` 816 B / `8c06e5f7` (byte-identical verify); `t5-postboot-poll0-a7258278.log` 816 B / `8c06e5f7` (watcher check-only, byte-identical verify); `POSTBOOT_PASS-a7258278` 1.329 B / `46300636`.
- Postboot #232: `POSTBOOT_PASS-f0926429` 1.080 B / `0695831e` (kit round262-t56).
- Selfcheck: `smoke/selfcheck-postboot-263t56-boot1590cd9a.txt` 977 B (sau repair); `smoke/selfcheck-postboot-263t56-boota7258278.txt` 929 B (sau replay).
- Harness: `harness-5pha-263.log` (chạy 2; chạy 1 bị ghi đè); `smoke/run-webkit-summary.txt` 37.792 B / `b8a95041` (chạy 2); `smoke/attempt1/` — JSON chạy 1 (boot1590cd9a: 49.083 / 98.997 / 44.837 B) + JSON chạy 2 (boota7258278: 35.314 / 123.168 / 47.362 / 186.322 / 222.134 B), đều ok=True + log từng phase + snapshot summary 23.144 B / `25397d3a`; `smoke/phase-gate-263t56.log` 20 dòng (17/0/0).
- Suites: `smoke/test-fail-loud-263t56.out` 2.321 B / `312e358a`; `smoke/test-bootcheck-waiter-263t56.log` 1.755 B; `smoke/test-o8gate-glob-263t56.log` 3.533 B.
- STALE: `stale263-check.txt` 1.442 B / `86d51e17`.
- Watcher: `replay-watch-263.log` 134 dòng / `0e1cb1e1` (lúc 04:33Z; gen 8 đang chạy, pid 2789).
- Kit build: `build-kit-263t56.sh`.

## §12. NỘP

- (a) POSTBOOT: #232 PASS FINAL; #233 CHƯA PHÁN; #234 PASS FINAL; #235 PASS (chưa FINAL).
- (b) Reboot: #52 REBOOT THẬT (parent-262); #53 CHƯA PHÁN; #54 CHƯA PHÁN (giữa đợt, giết harness chạy 1 của T56).
- (c) Harness: chạy 1 (#234) 3/5 rồi bị #54 ngắt; chạy 2 (#235) **5/5 KHÔNG FAIL**, ALL DONE 04:31:57Z.
- (d) STALE **25** (24 → 25, +1 orphan của chính T56 chạy 1).
- (e) Marker **153 → 154**.
- (f) F-263-T56-1: replay #234 đình trệ 92+ phút (đã repair thủ công xong). F-263-T56-2: va chạm Xvfb :199 với T8 lúc 04:12:09Z (launch lại 04:18:43Z sau khi T8 xong).
- (g) Chuỗi đề xuất: 86n2-clean 8 → 9; stall 85m4 đợt sạch thứ 9; **84l10-clean TRANH CHẤP — parent phán (§6)**.
- (h) TBD: **0**.
- (i) 3 cờ nộp: (1) `docs/PHASE9_ROUND263_T56_LIMITS.md` (file này); (2) `docs/PHASE9_ROUND263_T56_LIMITS.md.done` (0 byte, sau khi LIMITS chốt); (3) `~/workspace/repo-1-push/paths-loop/phase9-round263-t56.txt` (NUL-delimited, đường dẫn TƯƠNG ĐỐI, trailing NUL, chỉ 2 entry LIMITS + .done).
