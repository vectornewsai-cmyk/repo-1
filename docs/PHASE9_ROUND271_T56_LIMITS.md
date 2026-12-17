# T56-271 — POSTBOOT #251/#252 FINAL / watcher gen 22 / harness + STALE / F-271-T56-1 — ĐỢT 271

# Nộp: ~16:12Z 10/12/2026. Đợt mở 14:35:51Z 10/12/2026 (21:35:51 +07); hạn cứng 17:35:51Z; hạn nộp cờ ~16:35:51Z (FREEZE).
# Boot lúc mở đợt: #253, btime 1796913106 = 14:31:46Z, boot_id ce8080be-2d4a-4c26-98f1-917a37bf4c2a (reboot #72 ~4m05s TRƯỚC khi đợt mở; T01-271 + T9-271 + T56-271 xác minh trực tiếp, KHỚP brief).
# Reboot TRONG đợt: KHÔNG CÓ reboot nào trong đợt tới lúc nộp (boot vẫn #253 lúc 16:11:02Z — kiểm trực tiếp; #72 xảy ra TRƯỚC khi đợt mở).
# Cách đánh số CHUẨN (parent (g)-269, (p)(11)-270): #247 = 9018aeb3, #248 = be72c7f7, #249 = bb895581, #250 = 398d5f2e, #251 = 39eb89b3, #252 = 0a46ad2b, #253 = ce8080be.
# DECODE-271: cửa smoke (marker DECODE-MEASURING) [14:51:12.59Z, ~14:54:1xZ]; driver-271 bắt đầu 14:55:44Z, GO 15:32:33Z. P3-271 ĐÃ quét chính thức sau GO (15:33:13–15:35:08Z, 262.541 file): DECODE 270 → 291 (21 F = S1 19 + G1 1 + D1a 1) — xem §7. (Nháp viết lúc DECODE mở ghi "P3 chưa quét" — ĐÃ LỖI THỜI, bản này là bản chốt.)
# BẢN NHÁP viết ở /tmp trong lúc DECODE mở (tiền lệ T5-269 §6a / T56-270) — chỉ nộp sang docs/ SAU GO + gate CLEAR.

## §1. Verdict (tóm tắt — MỘT BẢN DUY NHẤT, không header stale; bài học (p)-268 (22))

- **POSTBOOT #251 = PASS FINAL** (T56-271 phán: cờ 1.397 B / `0a305971` / 09:34:01Z, #251 đã chết theo #71 → FINAL-eligible theo (g)-270; xem §2).
- **POSTBOOT #252 = PASS FINAL** (T56-271 phán: theo check-only T4 poll #145 10:47:04Z, postboot_exit=0, giữ 0 tới poll #162; KHÔNG có cờ file nào trên đĩa — xem §2).
- **POSTBOOT #250 = KHÔNG PASS, ĐÃ ĐÓNG** (parent (g)-270; T56/T5 đồng ý; không mở lại).
- **POSTBOOT #253 = PASS (chưa FINAL — #253 còn sống)** (watcher gen 22 poll0 exit 0, 14:50:38Z; cờ + poll2 + selfcheck sau GO; T56-272 phán FINAL).
- **Watcher gen 22 (pid 23264, spawn 14:50:37Z trên #253) ĐANG CHẠY** — gen 22 THẬT ĐẦU TIÊN (T01-270 gọi watcher #251 là "gen 22" là SAI — không bằng chứng đĩa; parent (p)(11)-270). Gen 21 chết theo #71. Khoảng không-watcher ~4h20m (10:29:52Z → 14:50:37Z).
- **STALE GIỮ 29** (đếm lại 3 lần bằng đúng phương pháp 270: thô 29 → 30 → 30, mỗi lần trừ 1 running hold của chính đợt → thật 29; xem §8).
- **F mới đợt này: F-271-T56-1 (T56 tự báo — 3 file kit ghi trong cửa smoke DECODE).** F-268-T56-1/2 KHÔNG tái phát; F-269-T9-1/2/3 KHÔNG tái phát trong S1.
- **O8 cross-check trên #253: 3/3 PASS (webkit att1 + att2 + chromium, 21/21 mỗi lần)** — bundle DSS_eF7i KHÔNG ĐỔI (1.861.653 B / `2fd52e17`); NHƯNG tree preview.tsx đã đổi (md5 `e7075341`, mtime 14:51:55Z trong cửa smoke) mà dist CHƯA rebuild → harness đo trên bundle CŨ (xem §5.1).
- **Harness 5 pha (T56): 0/5 pha — KHÔNG CHẠY** (claim :199 timeout 600 s vì T8-271 đang chạy harness trên :199; T56 dừng đúng giao thức, không khởi động Xvfb thứ hai — xem §5.3). Không phải lỗi sản phẩm; cross-check O8 3/3 là bằng chứng harness trên #253.
- **Suites: fail-loud 30/0/0, waiter-glob 21/0/0, bootcheck-waiter 16/0/0, o8gate-glob 9/0/0** (xem §6).
- **T5-271 ĐÃ NỘP (49.123 B / mtime 15:35:58Z + .done) — ĐỒNG THUẬN TUYỆT ĐỐI về POSTBOOT #251/#252 FINAL** (xem §2, §10). **T8-271 CHƯA NỘP lúc chốt** (harness xong ~16:05Z, đang viết LIMITS — đối chiếu bundle với T8 thuộc T10). **P3-271 ĐÃ NỘP** (DECODE 291). **T9-271 ĐÃ NỘP** (F-271-T9-1). **P2/P4-271 chưa nộp lúc chốt.**

## §2. POSTBOOT — #251 PASS FINAL, #252 PASS FINAL, #250 KHÔNG PASS, #253 PASS (chưa FINAL)

### #251 — PASS FINAL (T56-271 phán; (g)-270 giao)
- Cờ `round270-t56/POSTBOOT_PASS-39eb89b3` — **1.397 B / md5 `0a305971abc13fcc7b41b34adca600af`, mtime 09:34:01Z** (T56-271 kiểm trực tiếp trên đĩa lúc ~14:42Z: size/md5/mtime KHỚP từng số với neo (g)-270). Nội dung cờ: PASS, poll0/poll2 816 B / `88a970aa` exit 0, selfcheck 929 B / `f644a7d8`, replay DONE 08:40:34Z, watcher gen 21 REPLAY_DONE 08:50:34Z.
- #251 đã chết: reboot #71, btime #252 1796898592 = 10:29:52Z; #251 sống 7.291 s (08:28:21Z → 10:29:52Z, theo btime ghi sổ; T5-271 ước "thật" ~7.308 s do lệch đồng hồ xuyên-boot ~37 s — cùng hiện tượng, khác mốc đo). Boot hiện tại #253 (boot_id `ce8080be…`, kiểm trực tiếp) xác nhận #251 đã chết → **FINAL-eligible → FINAL**.
- T5-270 đã kiểm độc lập cờ này KHỚP từng số (aggregate §12-270). T01-271 §2 ghi "#251: POSTBOOT PASS FINAL theo parent (g)-270" — ĐÍNH CHÍNH câu chữ: parent (g)-270 phán PASS + FINAL-eligible và giao T56-271/T5-271 phán FINAL; verdict FINAL chính thức là ở đây (nội dung/số không đổi).
- File verdict: `round271-t56/POSTBOOT_FINAL-39eb89b3-T56-271.txt` — **1.368 B / md5 `0fe3e40c805ded6d4fce8f40f0bead85`**, mtime 15:35:55Z.

### #252 — PASS FINAL (T56-271 phán; theo check-only T4)
- **KHÔNG CÓ cờ file `POSTBOOT_PASS-0a46ad2b` nào trên đĩa** (T56-271 find toàn hidden_files + repo-1/hidden_files lúc ~14:42Z; T01-271 find độc lập 14:42Z cùng kết quả; T56-270 không viết cờ cho #252 vì nộp trước #71; T5-271 kiểm lại lúc 14:55Z cùng kết quả).
- Bằng chứng PASS duy nhất: `round270-t4/poll-t4.log` — **76.304 B / md5 `99a0bfb3c137054d140ca7f52e4739a1`, mtime 11:00:37Z** (T56-271 đọc trực tiếp). Poll #145 **10:47:04Z: postboot_exit=0, gate0=T4-check-only, dpkg_lines=1569, apt=0, RAMavail 708 MB, load1 0,51**; exit=0 GIỮ LIÊN TỤC poll #145 → #162 (10:47:04Z → 10:59:52Z, 18 poll). Trước đó exit=1 ở #125–#144. dpkg_lines: 2 (#125–#134) → 531 (#140) → 1.436 (#141) → 1.569 (#142) → ổn định 1.569 tới #162; apt=0 từ #142. tree=YES md5 `fde1482c` ở mọi poll.
- Log gate0wait của T4: **5 log liên tiếp byte-identical, 816 B / md5 `c1d0b08ce3f0e2fe5a54e95da896a081`** — i2-145 (10:47:04Z), i2-149 (10:50:05Z), i2-153 (10:53:05Z), i2-157 (10:56:06Z), i2-161 (10:59:07Z) — KẾT LUẬN "DU DIEU KIEN chay WebKit (boot 2026-12-10 10:29:52)" (T56-271 md5sum trực tiếp cả 5 lúc 15:39Z; T5-271 §1c ghi cùng 5 log + log #141 md5 `965a15fc` "CHUA DU" — FAIL cuối trước khi lật; T5 đếm 141 dòng `postboot_exit=0` trong poll-t4.log cả hai boot). KHỚP T5-271 từng số.
- #252 đã chết: reboot #72, btime #253 1796913106 = 14:31:46Z; #252 sống 14.514 s (10:29:52Z → 14:31:46Z). Boot hiện tại #253 xác nhận #252 đã chết → **FINAL-eligible → FINAL**.
- File verdict: `round271-t56/POSTBOOT_FINAL-0a46ad2b-T56-271.txt` — **2.142 B / md5 `d6b0d58275ea9cda9d6606f85c4648e3`**, mtime 15:35:55Z — ghi rõ: verdict dựa trên poll log check-only của T4 (không phải cờ POSTBOOT do T56 chạy), để T10/parent đối chiếu.
- Phối hợp T5-271: **KHÔNG XUNG ĐỘT.** T5-271 §1b/§1c (nộp 15:35:58Z) phán #251 PASS FINAL + #252 PASS FINAL với cùng cơ sở, cùng số cờ/log; T5 ghi rõ "nếu T56-271 đổi ý, parent quyết theo bản sau" — T56-271 không đổi ý: verdict file viết 15:35:55Z, CÙNG verdict. Đồng thuận tuyệt đối.

### #250 — KHÔNG PASS, ĐÃ ĐÓNG (không mở lại)
- Parent (g)-270 phán; T56/T5 đồng ý ở 270; T2-271 §2 xác nhận lại bằng 3 bằng chứng độc lập (không driver, 0 mẫu sampler, không watcher/replay/cờ) — KHỚP. Không có dữ kiện mới đợt này.

### #253 — PASS (chưa FINAL — #253 còn sống lúc nộp)
- Watcher gen 22 check-only poll0: `round271-t56/t5-postboot-poll0-ce8080be.log` — **816 B / md5 `5eb27311cf2544fc2c411fc954d16199`, exit 0**, 14:50:38Z, KẾT LUẬN "DU DIEU KIEN chay WebKit (boot 2026-12-10 14:31:46)".
- Replay #253: dpkg.log **1.569 dòng / md5 `bf23f424`**, mtime cuối 14:42:28Z (replay xong); cache 180 .deb, lists 37, GST 269 .so. T01-271 đo lúc 14:41:19–14:42:00Z replay CHƯA xong (1.527 dòng / `24b703a5`, cache 176) — KHỚP: replay xong trong khoảng 14:42:00Z → 14:42:28Z. Số dòng cuối (1.569) bằng #251/#252.
- poll2 + selfcheck + cờ sau GO: `t56-postboot-poll2-ce8080be.log` **816 B / md5 `5eb27311…`, exit 0, mtime 15:34:08Z — byte-identical poll0**; `smoke/selfcheck-postboot-271t56-bootce8080be.txt` **929 B / md5 `0bb43eb464b97abacce44f7a671f8f28`, mtime 15:34:34Z** (6/6 lib, GST 1624/269, libgst\* 79, dpkg 1569, cache 180, lists 37, MemAvailable 746 MB, Balloon 4.903.192 kB); cờ `POSTBOOT_PASS-ce8080be` **1.379 B / md5 `f4461fdc08dbf97800add351a599aa89`, mtime 15:35:55Z** (gate-check 15:35:20Z PASS 2/2). Lần thử poll2 đầu 14:51:18Z bị gate-check chặn ĐÚNG vì cửa smoke DECODE vừa mở (xem §7).
- #253 còn sống lúc nộp (watcher poll 16:10:32Z, boot ce8080be) → CHƯA FINAL; T56-272 phán FINAL.

## §3. Watcher replay-271 (kit round271-t56; MONITOR-ONLY; gen 22)

- **Spawn gen 22: pid 23264, 14:50:37Z trên #253** (nohup, stdout→/dev/null — bài học F-268-T56-1; kiểm ps trước khi spawn: không còn watcher nào). START line: `REPLAY-WATCH-271-START 2026-12-10T14:50:37Z pid=23264 boot=ce8080be btime=2026-12-10 14:31:46Z end=2026-12-10T17:35:51Z interval=30s ... init_lines=1569 init_md5=bf23f424 init_mtime=14:42:28Z cache=180 lists=37 gst_sys=269`.
- Script `replay-watch-271.sh` (17.442 B): header viết lại HOÀN TOÀN cho 271 (F-244-T56-9); body giữ nguyên logic 270 (chỉ đổi round/boot/hạn/W1_PATHS); `bash -n` OK. W1_PATHS đủ đường đợt hiện tại (round271-t4/round271-p3) + lịch sử (round270/268/265/264).
- **REPLAY_DONE 14:50:37Z** (dpkg ổn định 1.569 từ 14:42:28Z, 0 apt/dpkg) → check-only poll0 exit 0 (14:50:38Z) → OBSERVE-ONLY logged. Không repair (MONITOR_ONLY=1).
- **Gen 21 chết theo #71:** poll cuối 10:30:14Z (đồng hồ #251) trong khi btime #252 = 10:29:52Z — trùng +22 s biểu kiến do lệch đồng hồ xuyên-boot (tiền lệ F-265-T56-1; aggregate (g)-270 ghi VM lag ~37 s). Log gen 21: 124 dòng (1 START + 1 MONITOR + 122 poll); 2 khe nuốt theo thiết kế W1-skip: 08:51:35Z → 08:55:08Z (213 s, S1-270) + 08:55:38Z → 09:33:26Z (2.268 s, cửa 2) ≈ 6 + 74 poll bị nuốt (khớp cờ POSTBOOT #251).
- **Khoảng không-watcher: ~10:29:52Z → 14:50:37Z = 4h20m45s** — bao phủ toàn bộ #252 (không có quan sát STALL/REPLAY nào cho #252) + đầu #253 (14:31:46Z → 14:50:37Z = 18m51s; T01 survey + sampler T9 phủ một phần đầu #253). (T5-271/T9-271 ghi "~4h17m" tới ~14:47Z — mốc cuối khác: lúc T56 bắt đầu chuẩn bị spawn; T56 ghi mốc START line 14:50:37Z chính xác hơn. Không xung đột.)
- **Đánh số gen — DỨT ĐIỂM TRANH CÃI T01-270:** chỉ có ĐÚNG 1 START line gen 21 (pid 70420) trong `replay-watch-270.log`; script + cờ POSTBOOT #251 đều ghi gen 21; không có file/START line/log nào cho "gen 22" trên #251 (T01-270 chỉ ghi trong draft GAP, không bằng chứng đĩa; parent (p)(11)-270). **Gen 22 THẬT ĐẦU TIÊN là spawn này, trên #253.** T01-271 không lặp lại gọi "gen 22" cho #251 (ghi "T56-271 spawn + đánh số gen").
- Cửa smoke 271: watcher nuốt 6 poll, `W1-SKIP-SUMMARY 14:54:40Z` — cơ chế skip hoạt động đúng. Cửa driver 271: nuốt 73 poll, `W1-SKIP-SUMMARY 15:32:57Z`; poll tiếp tục sau GO (15:33:27Z+).
- Log gen 22 lúc chốt: `replay-watch-271.log` **10.895 B / md5 `98e35ccdb125868865446eade703c70b`** (đo 16:11:02Z); watcher còn sống (pid 23264, poll mới nhất 16:10:32Z, dpkg 1569 ổn định, GST 269).
- Bối cảnh T9-271 (START-271.txt): lan 270b CHẾT GIỮA ĐỜI #252 ~12:02:13–12:02:35Z, KHÔNG chết theo #72 (mẫu "chết không do reboot" tái phát lần thứ 3 sau lan 268f/lan 4; journalctl/dmesg 12:00–12:10Z: 0 dòng OOM/kill — nguyên nhân CHƯA RÕ). Ghi nhận làm bối cảnh cho khoảng trống quan sát trên #252; không thuộc lane T56.

## §4. Cơ chế báo hiệu trước khi chiếm Xvfb :199 — GIỮ LÀM CHUẨN

- **T56-271 KHÔNG BAO GIỜ chiếm được :199 đợt này.** Harness 5 pha bắt đầu claim 15:47:32Z; holder là T8-271 (`claim-t8-270-ce8080be.txt`, thread `t8-270` — nhãn round stale của T8, file tạo 15:41Z; Xvfb :199 pid 51653, `run-webkit-271t8-5pha.sh` pid 51558 chạy từ ~15:41Z). T56 chờ đúng 600 s (log claim mỗi 60 s, 15:47:32Z → 15:57:35Z) rồi **TIMEOUT — DỪNG, không chạy pha nào, không khởi động Xvfb** (giao thức chống xung đột 20:01–20:03Z đợt 268). Claim file T8 đã gỡ lúc ~16:05Z; Xvfb :199 không còn lúc 16:05:47Z (T8 harness xong, đang viết LIMITS).
- Không có xung đột kiểu 268 (không có 2 Xvfb :199 cùng lúc; không có claim đè). T8-271 kit đã dựng đúng (round271-t8, o8-driver-271t8.sh EXPECT_BOOT ce8080be/BTIME 1796913106 — đúng #253); T8 chạy trước vì claim :199 lúc 15:41Z trong khi T56 còn làm poll2/selfcheck/cờ POSTBOOT #253 + kit-adapt. Thứ tự claim là nguyên nhân duy nhất khiến harness T56 0/5 pha.
- Neo 270: T56 claim 09:35:13Z + release 09:53:51Z; T8 claim sau đó. Đợt 271 đảo thứ tự — T8 trước, T56 sau và timeout.

## §5. O8 cross-check + harness 5 pha (T56)

### §5.1 O8 cross-check (T56) — 3/3 PASS
- Bundle: `dist/assets/index-DSS_eF7i.js` **1.861.653 B / md5 `2fd52e1706bd350bf65c1642c08ed715`**, mtime 08:48:21Z — GIỐNG HỆT bundle cuối đợt 269/270. Lần thứ hai T56 đối chiếu trên CÙNG bundle với T8 (nếu T8-271 đo trên DSS_eF7i — T8 chưa nộp lúc chốt, đối chiếu thuộc T10).
- **CẢNH BÁO TREE/BUNDLE LỆCH:** `apps/web/src/preview.tsx` md5 hiện tại **`e70753417b4b8a3aa00958f67267b528`**, mtime **14:51:55Z** (TRONG cửa smoke DECODE) — KHÁC tree-md5 `fde1482c` của đợt 270 (file `round271-t4/tree-md5.txt` vẫn ghi `fde1482c` — stale, copy từ kit 270). Người sửa: **P1-271, rect-fix (a)** (implement 14:51Z, thêm `PREVIEW_FIXED_BACKING_W = 1280`; P1-271 LIMITS 9.337 B nộp 14:55Z). dist CHƯA rebuild (mtime bundle 08:48:21Z) → **harness đợt này đo trên bundle CŨ, không phản ánh source hiện tại.**
- Gate O8: PASS poll 1, 15:40:30Z (cờ POSTBOOT #253, gst_so=269, inspect=1624, dpkg=1569). Vite lock acquire `t56-round271` port 5560 lúc 15:40:30Z, release 15:46:55Z (curl 5560/5554 = 000000 sau release). Xvfb :189/:197 (O8 dùng :189/:197, không chạm :199). P1-271 từng chạy vite trên 5560 (pid 45409, 15:37Z, rect-verify) nhưng đã thoát trước khi O8 claim lock (15:39:45Z: không còn listener 5560/5554) — P1 KHÔNG giữ vite lock (P1 chạy vite ngoài cơ chế lock; T56 claim lock thành công nhưng port có thể bị P1 chiếm lại bất cứ lúc nào — rủi ro ghi nhận, lần này không xảy ra).
- **Kết quả: webkit att1 exit=0, 21/21 pass (15:40:31–15:43:15Z); webkit att2 exit=0, 21/21 pass (15:43:15–15:45:31Z); chromium exit=0, 21/21 pass (15:45:31–15:46:53Z). O8 DONE 15:46:54Z. Phase-gate 8/0/0 (kiểm=8, hold=0, mid-window=0).** Tốt hơn 270 (2/3, att2 E0 fail).
- S2: `trackPanel=true, maskPanel=true` trong att1 VÀ chromium (F-268-T8-4 VẪN ĐÃ SỬA trên DSS_eF7i). S0: 3 clip, project 1280x720, bootId ce8080be trong cả 3 JSON.
- Log: `o8-271t56.log` **21.196 B / md5 `fc5f12a12571057a27a138d0b2019b2b`**; JSON att1 **10.304 B**, att2 **10.300 B**, chromium **12.631 B** (xem §11).

### §5.2 T8 (owner) — CHƯA NỘP lúc chốt
- T8-271 harness chạy 15:41Z → ~16:05Z trên :199 (pid 51558); LIMITS chưa nộp lúc T56 chốt (~16:12Z). Đối chiếu bundle DSS_eF7i + kết quả O8/harness T8 thuộc T10-271 (khi T8 nộp). T56 không suy diễn kết quả T8.

### §5.3 Harness 5 pha (T56) — 0/5 pha, KHÔNG CHẠY (claim :199 timeout)
- **Khôi phục fixtures:** wipe /tmp #19 xóa fixtures cũ; rebuild `rebuild-fixtures-271t56.sh` chạy 15:37:03–15:38:25Z, rc=0, gate PASS. Kiểm trực tiếp md5: clip h `fbaa3d1a5b32301c78a07221315382c0` byte-identical ở cả 3 thư mục (/tmp/l10, /tmp/m4, /tmp/n2); clip g `a1fb8549165c526cf89b69e6cdcfeba3` (/tmp/l10). (Script rebuild chỉ log ra stdout, không ghi file log riêng — bằng chứng là md5 trực tiếp trên đĩa.)
- **Chạy 15:47:31–15:57:38Z:** CHECK-FRESH-OK (smoke: maxspan=0s wd=0 maxgap=0s); BOOT-CHECK-OK (boot ce8080be btime 1796913106 khớp kỳ vọng, F-226-T8-10); RAM sampler pgid=63357 (balloon 4.287.304 kB lúc start). Sau đó claim :199 chờ 600 s → TIMEOUT (xem §4) → **DỪNG, 0 pha chạy** (không webkit 84l10/85m4, không chromium 84l10/85m4/86n2-hb128). Không retry: T8 release ~16:05Z, chạy lại 19 phút sẽ chạm FREEZE 16:35:51Z, không còn giờ viết LIMITS; chạy song song trên display khác sẽ làm nhiễu phép đo nhạy tải (84l10/85m4) — T56 chọn không chạy thay vì chạy số nhiễu.
- Summary: `smoke/run-webkit-summary.txt` **3.236 B / md5 `6b4915a6588f43208af0f585b7fb0a96`** (ghi đủ 11 dòng claim-wait + TIMEOUT). `smoke/phase-gate-271t56.log` 1.774 B (bản harness); `phase-gate-271t56.log` gốc kit 1.195 B / md5 `5d54eec6`.

## §6. Suites (chạy sau GO, trên #253)

- **fail-loud: 30 PASS / 0 FAIL / 0 SKIP** (chạy lại có log 16:05:38Z). Lần chạy đầu 15:59:11Z là **29/1/0 — FAIL duy nhất là T2 (Xvfb :199 vẫn chạy sau khi driver dừng)** — đây là FP đã biết: T8 đang giữ :199 lúc đó (giống 270). Chạy lại sau khi T8 release :199 → T2 PASS, 30/0/0. Log: `smoke/test-fail-loud-271t56.log` **2.364 B / md5 `183b63c1d972f944b8a97aa45a94852e`** (bản chạy lại; lần đầu chỉ pipe stdout, không lưu file riêng — kết quả lần đầu ghi ở đây làm bằng chứng).
- **waiter-glob: 21 PASS / 0 FAIL / 0 SKIP** (boot test=ce8080be; W8a/W8b/W8c PASS). Không có file log riêng (bằng chứng: `smoke/waiter-g1..g6-out.txt` + stdout); kết quả ghi ở đây.
- **bootcheck-waiter: 16 PASS / 0 FAIL / 0 SKIP** (M1a/M1b marker-gate PASS; MARKER-HOLD 16:04:35Z chặn đúng). Log: `smoke/test-bootcheck-waiter-271t56.log` **1.755 B** (16:04Z).
- **o8gate-glob: 9 PASS / 0 FAIL** (G1..G8, G3/G4 thay bằng G3'/G4' iso khi POSTBOOT thật tồn tại; G7/G8 PASS). Log: `smoke/test-o8gate-glob-271t56.log` **3.851 B** (16:05Z).
- Tổng suites: **76/76 PASS** (30+21+16+9), 0 FAIL thật (1 FAIL lần đầu là FP theo thiết kế, đã giải thích).

## §7. DECODE-271 + F-271-T56-1 (T56 tự báo) + theo dõi F-269-T9/T4 + F-268-T56

- Cửa smoke 271: marker đặt **14:51:12.596Z** (cả 2 đường: goals hidden_files + repo-1, cùng giây — script `run-smoke271.sh` của P3); đóng trong (14:54:08Z, 14:54:40Z] (watcher poll ghi được 14:54:40Z sau 6 poll bị nuốt; W1-SKIP-SUMMARY 14:54:40Z). Cửa driver-271 mở **14:55:44Z** (marker đặt lại khi driver bắt đầu, gỡ khi toàn bộ driver xong); GO **15:32:33Z**.
- **P3-271 ĐÃ quét chính thức với ĐÚNG cửa 271** (đính chính nháp: lúc viết nháp T56 thấy `decode-scan271.py` vẫn giữ cửa 270 — đó là bản template chưa cập nhật lúc kiểm; bản quét chính thức chạy 15:33:13–15:35:08Z dùng S1 [14:51:12Z, 14:53:28Z] + D1a [14:55:44Z, 15:32:33Z], 262.541 file): **DECODE 270 → 291 (21 F) = S1 19 + G1 1 + D1a 1** (P3-271 LIMITS 22.592 B / md5 `15d766d13215b04da34a98e327d83d7b`). P3 §13: repo-1 đổi trong cửa DECODE = 3 file (preview.tsx S1, T1 LIMITS S1, P1 LIMITS G1).
- **F-271-T56-1 (T56 TỰ BÁO — 3 file trong cửa smoke):** `gate-check-271t56.sh`, `marker-gate-271t56.sh`, `selfcheck-postboot-271t56.sh` — mtime **14:51:18.91Z**, ~6 s SAU khi marker mở (14:51:12.59Z). Nguyên nhân: T56 viết 3 script gate/selfcheck (adapt từ kit 270) mà KHÔNG gate-check NGAY TRƯỚC lần ghi — lần gate-check gần nhất là 14:50:31Z (trước khi spawn watcher), cửa mở trong khoảng trống ~40 s sau đó. Gate-check chạy ngay sau đó (14:51:18Z, cùng lệnh exec) đã chặn ĐÚNG lần chạy poll2 (không tạo file poll2 — xem dưới), nhưng 3 file script đã ghi trước đó trong cùng lệnh. Đây là lỗi cùng loại F-269-T56-1 (ghi trong cửa) và vi phạm bài học đứng "gate-check NGAY TRƯỚC MỖI lần ghi (kể cả sửa LIMITS)". T56 báo đủ cả hai mốc (mtime file + mốc marker) để parent phán; không giấu nửa nào.
  - Sạch: watcher script (14:50:05Z) + poll0 log (14:50:38Z) + watcher log poll cuối trước cửa (14:51:08Z) đều TRƯỚC khi marker mở. Mọi ghi kit khác của T56 đều TRƯỚC cửa smoke hoặc SAU GO.
  - Gate-check 14:51:18Z BỊ CHẶN ĐÚNG — script từ chối chạy poll2 trong cửa, T56 KHÔNG ép (khác lỗi trên: lần này gate có điều kiện, dừng thật).
  - 3 file này nằm trong kit hidden_files (round271-t56), KHÔNG nằm trong repo-1 — không có trong đếm "3 file repo-1 đổi trong cửa DECODE" của P3 (§13). Không đếm trùng.
- **F-268-T56-1: KHÔNG tái phát** — spawn gen 22 stdout→/dev/null, không tạo file spawn log nào (ls round271-t56: không có spawn log).
- **F-268-T56-2: KHÔNG tái phát** (dạng sửa script trong cửa): không sửa script có sẵn nào trong cửa smoke — watcher script viết xong 14:50:05Z (trước cửa); 3 file ở F-271-T56-1 là file MỚI, đã đếm dưới F-271-T56-1, không đếm trùng.
- **F-269-T9-1/2/3: KHÔNG tái phát trong S1** — START-271.txt birth 14:44:15Z + toàn bộ kit T9-271 birth 14:44:29Z (b2watch-gated-271.sh, marker-watch-271.sh, t9-271-driver-253.sh, driver-253.out, headroom-253-log.txt, probe-once.py) đều TRƯỚC cửa smoke 14:51:12Z; 0 file T9 mới trong cửa. (marker-watch.log mtime 14:53:30Z là append-live của daemon, birth 14:44:29Z — cùng loại caveat như b2-spikes.log đợt 270; P3 quyết.)
- Quét độc lập của T56 trong cửa smoke: T56 không chạy quét file toàn diện (P3 là owner DECODE); kiểm trực tiếp từng file liên quan: preview.tsx mtime 14:51:55Z (trong S1 — P1 rect-fix (a)); 3 script kit T56 mtime 14:51:18.91Z (F-271-T56-1); T1 LIMITS + P1 LIMITS trong cửa theo P3 §13. KHỚP P3: 3 file repo-1 + 3 file kit T56.

## §8. STALE / prune — STALE GIỮ 29; PRUNE 140 deleted []

- Đếm lại bằng ĐÚNG phương pháp 270 (pair ACQ→REL cùng thread, hold_s ±1 s; read-only khi đếm, file chỉ ghi sau GO + gate CLEAR). Ba lần đếm trong đợt, tất cả cho **STALE thật = 29**:
  - Lần 1 (~15:35Z, in-memory): **ACQ 1.525, REL 1.496, ACQ-REL 29, orphans thô 29, unmatched REL 0, running holds 0** — hold `t8-round270` 10:15:29Z port 5490 đã RELEASED 10:20:12Z (hold_s=283). So với 270: ACQ +1, REL +2 — 1 ACQ + 2 REL mới đều của t8-round270 (ACQUIRED 5560 10:21:13Z → RELEASED 10:26:54Z hold_s=341).
  - Lần 2 (15:43:11Z, script, `stale271-check.txt`): ACQ 1.526, REL 1.496, orphans thô 30, running holds 1 — hold mới là **lock O8 của chính T56** (t56-round271 ACQUIRED 5560 15:40:30Z, chưa release lúc đếm) → thật 30−1 = **29**.
  - Lần 3 (16:06:23Z, script, prune chạy kèm): ACQ 1.532, REL 1.502, orphans thô 30, running holds 1 — hold mới là **lock của T8-271** (t8-round271 ACQUIRED 5560 16:05:54Z; newest REL t8-round271 hold_s=234, 15:59:54Z) → thật 30−1 = **29**.
  - Danh sách orphan y hệt 270 trừ hold đã release (cũ nhất s3-round116 14/11; mới nhất t8-round268 09/12 19:25:22Z). File đếm: `stale271-check.txt` **1.689 B / md5 `cce395014a8de7135a0ebaa422bb49f7`** (ghi lần 2; lần 3 khớp số, không ghi lại).
- **Prune 140** (chạy 16:06:24Z, sau GO, gate CLEAR; script `verify-prune-stale-271.py` có gate-check riêng lúc start): bounds OK (cửa 271 [14:35:51Z, 17:35:51Z] → mtime [03/12 14:35:51Z, 03/12 17:35:51Z]); queue before 86; candidates python [] + find []; overdue (>168h) 35 (không nằm trong cửa); **deleted []**; queue after 86. Evidence: `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt`.

## §9. Reboot #72 (+ #71 nếu có) + lệch đồng hồ + /tmp wipe (T56 KHÔNG phán THẬT/KHÔNG)

- **#72 (#252→#253, 14:31:46Z):** ~4m05s TRƯỚC khi đợt mở; #252 sống 14.514 s. T01-271 xác minh trực tiếp 14:41:19Z (btime + boot_id + kernel KHỚP brief); T9-271 START-271.txt khớp (ghi 14:44Z); T56-271 kiểm trực tiếp (boot_id ce8080be, btime 1796913106, uptime ~8m lúc 14:40Z). THẬT/KHÔNG: parent quyết (tiền lệ #58–#71). Kernel GIỮ 7.0.0-56-generic xuyên suốt #247–#253 (T01-271 kiểm trực tiếp #253; parent (b)-270 cho #251/#252).
- **Lệch đồng hồ:** poll cuối gen 21 ghi 10:30:14Z (đồng hồ #251) trong khi btime #252 = 10:29:52Z — cùng hiện tượng lệch ~16–40 s đã ghi ở (b)-269 / F-265-T56-1; timestamp xuyên-boot không so sánh được ở độ chính xác ~16–40 s. Không suy diễn số lệch.
- **/tmp WIPE #19 sau #72** — T01-271 đếm trực tiếp: birth /tmp 14:32:09.78Z = boot+23,8 s; T9-271 START: /tmp chỉ còn 4 thư mục socket, 0 file tiền-boot. T56 ghi nhận: fixtures /tmp mất sau wipe (rebuild sau GO — xem §5.3).
- **#71 (#251→#252, 10:29:52Z):** THẬT theo parent (b)-270 (T01 chỉ ghi nhận). Giết gen 21 + session T4/T8/T9 + poller i1 (aggregate §14.1-270).

## §10. Tham chiếu chéo + đính chính

### §10.1 T01-271 / T9-271 / T2-271 / T1-271 / T5-271 / P3-271 (đã đọc; T8/P2/P4 chưa nộp lúc chốt)
- **T01-271** (đã nộp LIMITS 16.626 B + .done, 14:47:56Z): survey #253 12/12 KHỚP T56 từng số (btime/boot_id/kernel; replay CHƯA xong lúc đo 14:41:19–14:42:00Z: dpkg 1.527 / `24b703a5`, cache 176 — T56 đếm lại sau khi xong: 1.569 / `bf23f424`, cache 180, xong 14:42:28Z); survey #252 12/12 từ hồ sơ KHỚP (sống 14.514 s; POSTBOOT #252 PASS check-only T4, KHÔNG cờ — KHỚP T56); #72 chỉ BÁO CÁO SỰ KIỆN (parent quyết); GAP §197 append TRƯỚC S1 (không tóm tắt DECODE-271 — lựa chọn đúng, tránh F kiểu F-270-T01-1). ĐÍNH CHÍNH câu chữ: T01 §2 "#251: POSTBOOT PASS FINAL theo parent (g)-270" — parent (g)-270 phán PASS + FINAL-eligible, giao T56-271/T5-271 phán FINAL (xem §2).
- **T9-271** (đã nộp LIMITS 51.340 B + .done): RAM-min 270 ĐẦY ĐỦ = 341.796 main / 394.392 live (166/166) — KHỚP T5-271 tuyệt đối; B2 #80 = 598; live #88 KHÔNG ĐẠT tổng 9.710; birefnet 270 = 0 WOULD-FIRE. ENOSPC #252 = 0 FINAL, #253 = 0, #250 = NO DATA — KHỚP T2-271. b2watch gate 271: 0 cửa W1 tới 15:34:51Z ("0 lọt, CHƯA chứng minh chặn thành công" — lần kiểm chứng chặn-thành-công gần nhất vẫn 266, 81 poll). **F-271-T9-1 (tự báo):** `t9-271-live271.out` viết 15:25:32Z trong D1a. **F-271-T9-2:** script full270 v1 dùng END = giờ FREEZE nên chỉ đếm số đóng băng — đã sửa END = 11:35:51Z, chạy lại v2 15:36:54Z, KHỚP T5-271 từng số. Khe mù gộp 12:02:13Z → 14:44:29Z = 9.736 s nominal; khoảng không-watcher ~4h17m (mốc cuối ~14:47Z — xem §3).
- **T2-271** (đã nộp LIMITS 12.233 B + .done, 14:47:15Z): **(m) #250 = 1 FINAL** (triple eids 14685/14686/14687, legs 40.098/40.177/40.284 s, run 269 a683f8d1 SUCCEEDED cf 8 s; n 134/160 → 135/161); ENOSPC #250 = NO DATA, #252 = 0 FINAL (3/3); **OUTAGE #28 + #29 đề xuất** (gap 2.523,420 s + 7.682,164 s trong cửa liên-đợt sau hạn cứng 270; tổng 27 → 29; gap max toàn cục GIỮ 10.206,039 s #27). KHÔNG xung đột với lane T56 (T2 trích T56-270 §12 đồng ý POSTBOOT #250 KHÔNG PASS).
- **T1-271** (đã nộp LIMITS 28.745 B, 14:52:45Z — chưa thấy .done lúc T56 kiểm): trio 0/3 (99f456df ĐÃ BỊ PRUNE — **F-271-T1-1**; backfill không còn kiểm chứng được); phantom 5 → 3; sub-60 W271 = 44/529 (mới: 8b061543 cf 12 SUCCEEDED — ứng viên CA #106); **đính chính neo: (h)-270 sub-60 W270 = 42/509 SAI → 43/517 (F-271-T1-2)** — a683f8d1 cf 8 bị rơi trong phép (p)(24)-270 (487+9+13 thay vì 487+8+9+13); T10/parent quyết. Spawn 271 = 14 spawn, sid 3002–3015.
- **T5-271** (đã nộp LIMITS 49.123 B / mtime 15:35:58Z + .done): **POSTBOOT #251 PASS FINAL + #252 PASS FINAL — KHỚP T56 TUYỆT ĐỐI** (cùng cờ 1.397 B / `0a305971` / 09:34:01Z; cùng 5 log gate0wait T4 byte-identical 816 B / `c1d0b08c`; cùng kết luận không có cờ #252). T5 bổ sung: Replay #251 FULL FINAL (chuỗi 14 → 15); pin #251 KHÔNG GHIM FINAL; E-247 +2 → 23 (đề xuất); RAM-min 270 đầy đủ 341.796/394.392 (KHỚP T9-271); gen 22 pid 23264, REPLAY-WATCH-271-START 14:50:37Z. KHÔNG XUNG ĐỘT — đồng thuận tuyệt đối.
- **P3-271** (đã nộp LIMITS 22.592 B / md5 `15d766d13215b04da34a98e327d83d7b`): DECODE 270 → 291 (21 F = S1 19 + G1 1 + D1a 1); smoke S1 [14:51:12Z, 14:53:28Z], D1a [14:55:44Z, 15:32:33Z]; **F-271-P3-1 (tự báo):** watcher early-rate chết lặng → sampler lỡ pass b; quyết CHẠY sampler v2 lúc 15:20:54Z (long 10/11 + a 4/6 = 14/17 = 82,4%). Re-decode [270,300]: 196/260. **ĐÍNH CHÍNH SỐ CỦA P3 (T56 phát hiện, T10 lưu ý):** P3 §14 viết "T56 còn POSTBOOT_FINAL cho #251 (`0a46ad2b`) và #252 (`39eb89b3`)" — **ĐẢO boot_id: đúng là #251 = 39eb89b3, #252 = 0a46ad2b** (verdict files §2 + cờ #251 39eb89b3). Các số khác của P3 về cờ #253 (1.379 B / `f4461fdc` / 15:35:55Z, poll0 = poll2 = `5eb27311`) KHỚP T56.
- **P1-271** (đã nộp LIMITS 9.337 B, 14:55Z — chưa thấy .done lúc T56 kiểm): arm M = J + gaussian; rect-fix (a) implement 14:51Z (= preview.tsx 14:51:55Z, xem §5.1); verdicts arm M đang chờ (rep1/rep2 chạy lúc nộp).
- **T8-271 / P2-271 / P4-271:** chưa nộp lúc T56 chốt (~16:12Z). T8 harness xong ~16:05Z (release :199); P2/P4 không có LIMITS lúc chốt. T10-271 đối chiếu khi các lane nộp.

### §10.2 Đính chính của T56 đợt này
- (a) **F-271-T56-1** — 3 file kit ghi trong cửa smoke DECODE (xem §7). Lỗi cùng loại F-269-T56-1; T56 tự báo đủ mốc.
- (b) **Harness 5 pha 0/5** — do claim :199 timeout vì T8 chạy trước (xem §4/§5.3), không phải lỗi sản phẩm; không retry vì sát FREEZE + tránh nhiễu phép đo nhạy tải. O8 cross-check 3/3 PASS là bằng chứng harness trên #253.
- (c) **P3-271 §14 đảo boot_id #251/#252** — đúng: #251 = 39eb89b3, #252 = 0a46ad2b (xem §10.1).
- (d) T9-271 ghi "S1 mở 14:51:45Z" vs P3 marker 14:51:12Z — khác mốc quan sát (T9 poll thấy marker lúc 14:51:45Z), không phải xung đột; T56 dùng mốc marker 14:51:12.59Z.
- (e) Nháp T56 lúc DECODE mở ghi "P3 chưa quét chính thức / decode-scan271.py giữ cửa 270" — ĐÃ LỖI THỜI: bản quét chính thức dùng đúng cửa 271 (xem §7). T56 đính chính ở bản chốt này, không giấu nháp cũ.

## §11. Evidence index (kit round271-t56; mọi file text)

- `POSTBOOT_FINAL-39eb89b3-T56-271.txt` — **1.368 B / `0fe3e40c805ded6d4fce8f40f0bead85`** (#251 PASS FINAL).
- `POSTBOOT_FINAL-0a46ad2b-T56-271.txt` — **2.142 B / `d6b0d58275ea9cda9d6606f85c4648e3`** (#252 PASS FINAL theo check-only T4).
- `POSTBOOT_PASS-ce8080be` — **1.379 B / `f4461fdc08dbf97800add351a599aa89`, mtime 15:35:55Z** (#253 PASS, chưa FINAL).
- `t5-postboot-poll0-ce8080be.log` — **816 B / `5eb27311cf2544fc2c411fc954d16199`** (exit 0, #253, 14:50:38Z).
- `t56-postboot-poll2-ce8080be.log` — **816 B / `5eb27311…`, mtime 15:34:08Z** (exit 0, #253, byte-identical poll0).
- `smoke/selfcheck-postboot-271t56-bootce8080be.txt` — **929 B / `0bb43eb464b97abacce44f7a671f8f28`, mtime 15:34:34Z** (#253).
- `replay-watch-271.log` — **10.895 B / `98e35ccdb125868865446eade703c70b`** (gen 22; REPLAY_DONE 14:50:37Z; 2 W1-SKIP-SUMMARY; poll mới nhất 16:10:32Z).
- `replay-watch-271.sh` — watcher gen 22/#253 (header viết lại hoàn toàn; bash -n OK).
- `o8-271t56.log` — **21.196 B / `fc5f12a12571057a27a138d0b2019b2b`** (O8 3/3 PASS, DONE 15:46:54Z) + `o8-lock.log` (vite lock acquire/release 5560).
- `o8-webkit/o8w-clicktest-report-attempt1.json` — **10.304 B** / `attempt2.json` — **10.300 B** / `o8-chromium/o8-clicktest-report-chromium.json` — **12.631 B** (21/21 mỗi lần; S2 trackPanel+maskPanel=true).
- `smoke/run-webkit-summary.txt` — **3.236 B / `6b4915a6588f43208af0f585b7fb0a96`** (harness 5 pha: claim :199 timeout 600 s, 0 pha).
- `smoke/phase-gate-271t56.log` — 1.774 B (bản harness); `phase-gate-271t56.log` — **1.195 B / `5d54eec65d4ca401869c5942cfc88570`** (O8 phase-gate 8/0/0).
- `smoke/test-fail-loud-271t56.log` — **2.364 B / `183b63c1d972f944b8a97aa45a94852e`** (30/0/0, chạy lại).
- `smoke/test-bootcheck-waiter-271t56.log` — **1.755 B** (16/0/0).
- `smoke/test-o8gate-glob-271t56.log` — **3.851 B** (9/0).
- waiter-glob 21/0/0: không có file log riêng (`smoke/waiter-g1..g6-out.txt` + stdout).
- `stale271-check.txt` — **1.689 B / `cce395014a8de7135a0ebaa422bb49f7`** (ACQ 1.526 / REL 1.496 / thô 30 incl. hold O8 T56 → thật 29).
- `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt` — prune-140, 16:06:24Z, deleted [].
- `verify-prune-stale-271.py` — bounds + nhãn 140 đã sửa (stale271-check.txt); python ast OK.
- `run-webkit-271t56.sh` / `run-chromium-271t56.sh` / `run-webkit-271t56-5pha.sh` / `o8-driver-271t56.sh` — đã re-baseline #253 (ce8080be/1796913106) + nối claim :199, bash -n OK.
- `gate-check-271t56.sh` / `marker-gate-271t56.sh` / `selfcheck-postboot-271t56.sh` — 3 file trong cửa smoke (F-271-T56-1); nội dung đúng, chỉ sai thời điểm ghi.

## §12. Nộp

- LIMITS này: `docs/PHASE9_ROUND271_T56_LIMITS.md` + `.done` 0 B (tạo SAU khi LIMITS chốt) + `~/workspace/repo-1-push/paths-loop/phase9-round271-t56.txt` (NUL-delimited, chỉ file text).
- Nộp TRƯỚC hạn mềm ~16:35:51Z (FREEZE); TRƯỚC hạn cứng 17:35:51Z.
- Kiểm cuối trước khi nộp: gate CLEAR (marker-gate rc=0); boot lúc nộp #253 (kiểm trực tiếp); MEMORY.md KHÔNG sửa (T56 không đụng MEMORY.md); watcher gen 22 còn sống.

### §12.1 Số nộp
- Giờ nộp: **~16:12Z**; boot lúc nộp **#253** (ce8080be-2d4a-4c26-98f1-917a37bf4c2a, btime 1796913106 — kiểm trực tiếp 16:11:02Z, watcher poll 16:10:32Z).
- LIMITS: `docs/PHASE9_ROUND271_T56_LIMITS.md` — **xem md5 + size ở báo cáo nộp của T56-271** (file không tự ghi md5 của chính nó).
- .done: `docs/PHASE9_ROUND271_T56_LIMITS.md.done` — **0 B**, tạo SAU lần sửa LIMITS cuối.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round271-t56.txt` — **NUL-delimited, trailing NUL, 2 entry (LIMITS + .done), đường dẫn TƯƠNG ĐỐI**.
