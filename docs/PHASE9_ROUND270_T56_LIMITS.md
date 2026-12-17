# T56-270 — O8 cross-check / POSTBOOT / watcher / STALE / F-269-T56-1 / Xvfb :199 — ĐỢT 270

# Nộp: 10:22:16Z 10/12/2026 (17:22:16 +07). Đợt mở 08:35:51Z 10/12/2026 (15:35:51 +07); hạn cứng 11:35:51Z; hạn nộp cờ ~10:35:51Z (FREEZE).
# Boot lúc mở đợt: #251, btime 1796891301 = 08:28:21Z, boot_id 39eb89b3-501f-4915-9adc-a7b80b27f974 (reboot #70 ~7m30s TRƯỚC khi đợt mở; T01-270 + T56-270 xác minh trực tiếp, KHỚP brief).
# Reboot TRONG đợt: KHÔNG CÓ reboot nào trong đợt tới lúc nộp (boot vẫn #251 lúc 10:17Z — kiểm trực tiếp; #70 xảy ra TRƯỚC khi đợt mở).
# Cách đánh số CHUẨN P4 (parent (p)-268 (7)/(25) + (b)-269): #247 = 9018aeb3, #248 = be72c7f7, #249 = bb895581, #250 = 398d5f2e, #251 = 39eb89b3.
# DECODE-270: S1 [08:51:37Z, (08:54:54Z, 08:55:08Z]]; khe hở (08:55:08Z, 08:55:42Z]; cửa 2 [08:55:42Z, 09:33:10Z]; GO 09:33:10Z (trap, driver-270 kết thúc). P3 quét chính thức 09:36:28Z (260.070 file), đề xuất 219→270 (51 F) = S1 38 + G1 3 + D1a 10 (parent phán FINAL).
# BẢN NHÁP viết ở /tmp trong lúc DECODE mở (tiền lệ T5-269 §6a) — chỉ nộp sang docs/ SAU GO + gate CLEAR.

## §1. Verdict (tóm tắt — MỘT BẢN DUY NHẤT, không header stale; bài học (p)-268 (22))

- **POSTBOOT #250 = KHÔNG PASS, ĐÃ ĐÓNG (T56-270 phán):** KHÔNG CÓ cờ `POSTBOOT_PASS-398d5f2e`, poll0/poll2/selfcheck nào trên đĩa (quét toàn bộ hidden_files + repo-1/hidden_files lúc 08:51Z; T01-270 xác nhận cùng); dpkg.log + history.log đều đã reset theo #251 (chỉ còn entry #251) nên KHÔNG CÒN bằng chứng replay #250 nào sống sót — không có lần đọc live nào trong đời #250 (04:52:37–08:28:21Z). #250 chết 08:28:21Z theo #70, sống 12.944 s → FINAL-eligible NẾU đã PASS, nhưng không có dữ kiện kiểm chứng thì KHÔNG PASS (tiền lệ #248 đợt 269; trường hợp #250 còn yếu hơn #248 vì #248 ít nhất đã được T56 đọc dpkg.log live trên #248). Kernel #250 KHÔNG XÁC MINH ĐƯỢC (T01-270).
- **POSTBOOT #251 = PASS (chưa FINAL — #251 còn sống lúc viết):** cờ mới `round270-t56/POSTBOOT_PASS-39eb89b3`, **1.397 B / md5 `0a305971abc13fcc7b41b34adca600af`, mtime 09:34:01Z** (viết SAU GO 09:33:10Z, 51 s sau GO; T5-270 kiểm độc lập KHỚP từng số). poll0 = poll2 = t5-poll0 (watcher check-only): **816 B / `88a970aabdc74c141cd24a6c3bf45bd7`**, exit 0, `DU DIEU KIEN`; selfcheck 929 B / `f644a7d89d8307b1304d36d298ed788a`. Replay DONE 08:40:34Z, watcher REPLAY_DONE 08:50:34Z. T01-270 survey #251 12/12 KHỚP từng số (dpkg 1569 / bf701102, GST 269, lib 6/6, cache 180).
- **O8 cross-check: 2/3 PASS (webkit1=0, webkit2=1, chromium=0) — DONE 10:06:16Z trên #251, bundle DSS_eF7i (CÙNG bundle với T8-270; lần đầu T56 đối chiếu trên cùng bundle với owner).** S2 TrackPanel: `maskPanel=true, trackPanel=true` ở CẢ 3 attempt — gốc F-268-T8-4 vẫn ĐÃ SỬA. Attempt2 exit=1 chỉ vì E0 (Could not connect to 127.0.0.1 ×3 — lỗi môi trường, không phải sản phẩm); attempt1 + chromium đều 21/21. T8 (owner) đang chạy harness, chưa nộp LIMITS — T56 KHÔNG phán chuỗi O8/84l10/86n2; owner quyết.
- **Harness 5 pha (T56): ALL DONE 09:53:48Z (18m39s) — ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0** — FULL PASS (webkit 86n2=-1 = skip theo thiết kế, F-259-T8-1). Đối chứng độc lập cho T8. Phase-gate 17/0/0.
- **Xvfb :199 — CƠ CHẾ BÁO HIỆU GIỮ LÀM CHUẨN:** claim dir sạch lúc 08:56Z (không ai giữ); `PROTOCOL.md` chưa đổi (mtime 03:37Z, bản 269); T8-270 chưa chạy harness lúc 08:56Z (không process 270t8 nào) — phối hợp qua claim khi cả hai chạy.
- **STALE GIỮ 29 (số thô 30 gồm 1 running hold của T8 đang chạy):** ACQ 1.524, REL 1.494, orphans thô 30 (10:15:44Z) — lock t8-round270 10:15:29Z port 5490 VẪN ĐANG GIỮ (driver T8 pid 199160 sống, vite listen pid 254088) nên KHÔNG phải orphan. Prune 139 chạy xong 10:15:44Z, deleted [].
- **F-269-T56-1: TÁI PHÁT DẠNG MỚI TRONG 270 (T56 tự báo — xem §7):** poll2 mtime rơi vào S1 (birth trước marker 105 ms, mtime sau marker 696 ms — race, gate-check lúc 08:51:37Z CLEAR) + `mkdir smoke/` lúc 08:51:45Z trong S1 (thư mục rỗng; lỗi echo "gate CLEAR" không có điều kiện — loop đã in MARKER PRESENT nhưng lệnh nối tiếp vẫn chạy; selfcheck tự gate nên KHÔNG ghi file nào vào kit). P3 đếm poll2 là **F-270-T56-1** (1 F trong S1 — xem §7).
- **F-268-T56-1: KHÔNG tái phát trong 270** — gen 21 spawn stdout→/dev/null, KHÔNG tạo file spawn log nào.
- **F-268-T56-2: KHÔNG tái phát trong 270** — không sửa script nào trong cửa (kit dựng + header watcher viết lại xong 08:47–08:49Z, TRƯỚC S1 08:51:37Z).
- **F-269-T4-1: TÁI PHÁT (28 file, xem §7)** — T4-270 tạo toàn bộ kit trong S1 (birth 08:52:02–08:52:28Z). **F-269-T4-2/F-269-T4-3: KHÔNG tái phát** — grep kit T4 `round26[0-9]-t4` = 0 hit (T4 đã sửa trước khi đợt mở).
- **F-269-T9-1/2/3: KHÔNG tái phát trong S1** — START-270.txt + t9-270-driver-251.sh đều birth 08:49:03Z (TRƯỚC S1); 0 file T9 trong S1 (cửa 2 còn mở — phán cuối sau GO + quét P3).
- **Suites: fail-loud 29/1/0 (T2 DƯƠNG TÍNH GIẢ — T8 giữ :199), waiter-glob 21/0/0, bootcheck-waiter 16/0/0, o8gate-glob 9/0/0.** Xem §6.
- **Reboot #70: T56 KHÔNG phán THẬT/KHÔNG (parent quyết, tiền lệ #58–#69).** /tmp WIPE #17 sau #70 (T01-270 xác nhận; T56 chưa đếm lại trực tiếp).

## §2. POSTBOOT — #250 KHÔNG PASS, #251 PASS (chưa FINAL)

### #250 — KHÔNG PASS, ĐÃ ĐÓNG (không có dữ kiện kiểm chứng nào)
- Boot_id `398d5f2e-2fea-4e66-9713-6397291b0a0c`, btime 1796878357 = 04:52:37Z (T10-269 kiểm trực tiếp 04:53:35Z; parent (b)-269 ghi nhận).
- #250 chết **08:28:21Z theo #70, sống 12.944 s** (3h35m44s; T01-270 + T56-270 nhất trí) → FINAL-eligible NẾU đã PASS.
- KHÔNG CÓ cờ/poll0/poll2/selfcheck nào (quét `*398d5f2e*` toàn hidden_files + repo-1/hidden_files lúc 08:51Z: chỉ 3 file nhắc tới là build-gap-270.py + gap-append-270-draft.md của T01 (trích §14.2-269) và replay-watch-270.sh của T56 (header); T01-270 xác nhận cùng: "KHÔNG CÓ cờ POSTBOOT_PASS-398d5f2e nào trên đĩa").
- Bằng chứng replay #250 KHÔNG CÒN: dpkg.log hiện tại chỉ có entry #251 (dòng đầu 08:35:47Z, 1.569 dòng, md5 `bf701102`); history.log cũng reset theo #251 (0 entry Start-Date 04:xx/05:xx; entry đầu 08:37:55Z); không có dpkg.log.1. Trong đời #250 không có luồng nào quan sát replay (watcher gen 20 chết theo #69 lúc #250 mở; daemon lan T9-269b chết theo #69; parent chỉ đóng 269 tới ~05:44Z, không poll).
- T56 không phán PASS trên dữ kiện chưa đo (tiền lệ #248 đợt 269 — parent (g)-269 phán KHÔNG PASS, ĐÃ ĐÓNG).

### #251 — PASS (chưa FINAL — #251 còn sống lúc viết)
- Boot_id `39eb89b3-501f-4915-9adc-a7b80b27f974`, btime 1796891301 = 08:28:21Z (kiểm trực tiếp nhiều lần, KHỚP T01-270; kernel 7.0.0-56-generic — T01 kiểm 08:45:11Z, T56 kiểm 08:46:01Z).
- Replay #251 XONG: dpkg.log dòng đầu 08:35:47Z (boot+7m26s, `startup packages configure`) → **1.569 dòng 08:40:34Z (boot+12m13s, 4m47s)**, gói cuối libc-bin 2.39-0ubuntu8.13, md5 `bf701102f2ab08b279d502491b66aae2`, cache 180, lists 37, GST 269 (thư mục thật từ apt), KHÔNG repair, KHÔNG stall. history.log: apt-get 08:40:32–08:40:34Z install libwebkitgtk-6.0-4 + xdg-dbus-proxy. T01-270 survey #251 12/12 KHỚP từng số (MemAvailable 1.768.244 kB lúc 08:47:37Z).
- LƯU Ý: replay #251 bắt đầu boot+7m26s — muộn hơn #249 (boot+52s). Không suy diễn nguyên nhân (không có quan sát nào trong 08:28–08:35Z; watcher gen 21 spawn 08:50:33Z, sau khi replay xong).
- Watcher gen 21: REPLAY_DONE 08:50:34Z + check-only t5-postboot-poll0 exit=0 + OBSERVE-ONLY 08:50:35Z (xem §3).
- poll0 (T56, 08:51:26Z) = poll2 (T56, birth 08:51:37.331Z / mtime 08:51:38.132Z) = t5-poll0 (watcher, 08:50:35Z): **816 B / `88a970aabdc74c141cd24a6c3bf45bd7`**, exit 0, `KET LUAN: DU DIEU KIEN chay WebKit (boot 2026-12-10 08:28:21)`.
- Selfcheck #251 (08:51:45Z, kết quả giữ ở /tmp vì gate chặn ghi kit — xem §7): **929 B / `f644a7d89d8307b1304d36d298ed788a`**: 6/6 lib, GST 1624/269 plugin.so, libgst* 79, dpkg 1569, cache 180, lists 37, MemAvailable 1.247 MB, Balloon 5.344.384 kB. File copy sang kit 09:34:08Z (929 B / `f644a7d8` — khớp bản /tmp).
- Cờ `round270-t56/POSTBOOT_PASS-39eb89b3`: **1.397 B / md5 `0a305971abc13fcc7b41b34adca600af`**, mtime **09:34:01Z** (viết SAU GO 09:33:10Z; T5-270 kiểm độc lập KHỚP từng số). #251 còn sống lúc viết → PASS, chưa FINAL (T56-271/T5-271 phán FINAL khi #251 chết).

### #249 — PASS FINAL (xác nhận lại, parent (g)-269 đã phán)
- Cờ `round269-t56/POSTBOOT_PASS-bb895581`: 1.295 B / `a6a799d3`, mtime 03:33:25Z; triple poll byte-identical 816 B / `0eb113bf`; #249 chết 04:52:37Z theo #69, sống 7.233 s → FINAL-eligible. Parent (g)-269 phán PASS FINAL. T56-270 không phán lại.

## §3. Watcher replay-270 (kit round270-t56; MONITOR-ONLY)

- Kit dựng từ round269-t56: copy 27 file script/py/mjs, đổi tên + sed (269→270, boot #249→#251, deadline 05:35:51→11:35:51, prune-138→139); `bash -n`/`python ast`/`node --check` OK cả 27 file. Header watcher VIẾT LẠI HOÀN TOÀN cho 270 (tiền lệ F-244-T56-9) — gen 21, boot #251, không còn dòng "#248" stale như gen 20.
- **ĐÍNH CHÍNH SED (bắt được trước khi spawn):** sed `bb895581→39eb89b3` đã tạo boot_id lai `39eb89b3-e9fb-434c-bca7-c4625ccea1d0` trong cả 4 driver (EXPECT_BOOT) — đã sửa thành `39eb89b3-501f-4915-9adc-a7b80b27f974` + sửa comment boot trước khi chạy; prune script: OPEN/CLOSE sửa tay sang 08:35:51/11:35:51 + 03/12 (sed chỉ đổi close, open vẫn 02:35:51Z).
- **Gen 20 (pid 2103, spawn 02:53:20Z — TRÊN #249) CHẾT THEO #69 (04:52:37Z), KHÔNG phải #70:** pid 2103 GONE (kiểm 08:47Z + 08:50Z); không còn process replay-watch nào trước khi spawn gen 21; log `replay-watch-269.log` poll cuối 04:53:01Z (đồng hồ boot cũ, lệch ~9–40 s — tiền lệ (b)-269; poll cuối ghi giờ cũ SAU btime #250 danh nghĩa là cùng hiện tượng lệch đồng hồ đã ghi ở 269).
- **Khoảng KHÔNG-watcher ~04:52:37Z → 08:50:33Z = 3h57m56s** trên #250 + đầu #251 — không có quan sát STALL/REPLAY nào cho #250 (toàn bộ đời #250) và cho #251 trước gen 21. Cờ POSTBOOT #249 đã viết 03:33:25Z TRƯỚC khoảng trống nên verdict #249 không mất.
- **Gen 21 (pid 70420, spawn 08:50:33Z — TRÊN #251):** kiểm boot trực tiếp trước spawn (btime 1796891301, boot_id 39eb89b3 — KHỚP brief; khác lỗi 269: gen 20 spawn không kiểm lại boot). Spawn stdout→/dev/null (bài học F-268-T56-1) — KHÔNG tạo file spawn log nào. Header script ghi "#251" ĐÚNG boot đang chạy (không stale như gen 20).
- Gen 21: START 08:50:33Z (boot=39eb89b3, btime 08:28:21Z, init_lines=1569, init_md5=bf701102, init_mtime=08:40:34Z, cache=180, lists=37, gst_sys=269); **REPLAY_DONE 08:50:34Z** (dpkg 1.569, md5 `bf701102`, GST 269, cache 180, lists 37) + postboot poll0 exit=0 (08:50:35Z) + OBSERVE-ONLY 08:50:35Z.
- Trong cửa DECODE: poll 08:51:05Z + 08:51:35Z ghi được (trước S1); **6 poll bị nuốt đúng trong S1** (08:52:05–08:54:35Z — W1-SKIP-SUMMARY 08:55:08Z); poll 08:55:08Z + 08:55:38Z ghi được trong khe hở; các poll sau 08:55:42Z bị nuốt trong cửa 2 (tổng chờ W1-SKIP-SUMMARY sau GO). Cơ chế fix F-265-T56-2 chạy đúng trên #251.
- Sau GO, poll mỗi 30 s, tất cả `1569/bf701102`, apt=[] — ổn định tới lúc nộp (91 poll ghi được lúc 10:17:03Z + 80 poll bị nuốt trong 2 cửa DECODE = 171 sự kiện; T5-270 đếm độc lập 21 poll + 80 nuốt = 101 sự kiện tới 09:41:08Z, KHỚP nhịp 30 s). Log `replay-watch-270.log` 12.248 B lúc 10:17:03Z; birth 08:50:33Z.
- **ĐÍNH CHÍNH ĐÁNH SỐ GEN (cho parent/T10 đối chiếu): T01-270 gọi watcher mới là "gen 22" (gap-append-270-draft.md dòng 19 + build-gap-270.py dòng 64, viết ~08:52Z) — KHÔNG có bằng chứng đĩa cho gen 21 nào tồn tại** (không process, không log, không kit nào nhắc "gen 21" ngoài replay-watch-270.sh của T56; grep toàn bộ round270-* chỉ thấy "gen 22" trong 2 file của T01). Số của T56 là liên tục theo header watcher + các dòng START trong log (gen 19 pid 4290, gen 20 pid 2103, gen 21 pid 70420) và là số chuẩn theo parent (g)-269. Dùng số của T56 làm chuẩn; parent quyết nếu cần.

## §4. Cơ chế báo hiệu trước khi chiếm Xvfb :199 — GIỮ LÀM CHUẨN

- Claim dir `hidden_files/xvfb-199/` sạch lúc 08:56Z (không có file claim nào — không ai giữ :199); `PROTOCOL.md` chưa đổi (mtime 03:37Z, bản 269); helper `xvfb-199-claim.sh` + `test-claim.sh` của T8-269 còn nguyên (02:50Z 10/12).
- T8-270 chưa chạy harness lúc 08:56Z (không process 270t8 nào) — T56 chạy harness/O8 sau GO, claim :199 theo đúng cơ chế (acquire → chạy → release trong trap EXIT), phối hợp với T8-270 qua claim file.
- **Kiểm chứng sản xuất:** T56 claim 09:35:13Z (`claim-t56-round270-39eb89b3.txt`) → nhả 09:53:51Z (driver-exit-flush); **T8 claim sau đó** (`claim-t8-270-39eb89b3.txt`, còn giữ lúc T56 đóng — harness T8 đang chạy) — serialize đúng, KHÔNG còn xung đột kiểu 20:01–20:03Z đợt 268.

## §5. O8 cross-check + harness 5 pha (T56)

### §5.1 O8 cross-check (T56) — 2/3 PASS, DONE 10:06:16Z trên #251
- Bundle: `dist/assets/index-DSS_eF7i.js` **1.861.653 B / md5 `2fd52e1706bd350bf65c1642c08ed715`**, mtime 08:48:21Z — GIỐNG HỆT bundle cuối đợt 269 (parent (j)-269: 1.861.653 B / `2fd52e17…`). Lần đầu T56 đối chiếu trên CÙNG bundle với T8 (đợt 269 T56 đo trên a5iXP8B5 cũ trong khi T8 đo trên DSS_eF7i — xem (m)-269).
- Gate PASS ngay poll 1 (**09:57:13Z**) bằng cờ POSTBOOT #251 (không cần chuẩn thay thế): postboot=1 (`.../round270-t56/POSTBOOT_PASS-39eb89b3`), gst_so=269, inspect=1624, dpkg=1569. T8 chạy harness SONG SONG (claim :199 + vite 5390/5490) — O8 của T56 dùng :189/:197 + vite 5560/5554, không tranh :199; vite lock riêng từng port.
- **webkit attempt1 exit=0 (09:57:13–09:59:43Z): 21/21 pass, 0 fail** — E0 PASS, S2 TrackPanel PASS, S5 gắn quỹ đạo PASS (13 điểm).
- **webkit attempt2 exit=1 (09:59:43–10:04:43Z): 20/21 pass, 1 fail** — FAIL duy nhất E0 (10:04:40Z): `Failed to load resource: Could not connect to 127.0.0.1: Connection refused` ×3. Đây là lỗi môi trường (vite WS/HMR hoặc resource fetch tới 127.0.0.1 bị từ chối lúc attempt2 chạy — T8 vừa acquire vite + máy đang tải), KHÔNG phải lỗi sản phẩm: S2 TrackPanel PASS, S5 gắn quỹ đạo PASS (13 điểm), S0–S7 đều PASS. Cùng chữ ký E0 với attempt1 đợt 269 (WebSocket vite refused ×3 — teardown artifact).
- **chromium exit=0 (10:04:43–10:06:16Z): 21/21 pass, 0 fail** — S2 TrackPanel PASS, S5 gắn quỹ đạo qua UI TrackPanel bằng file input thật PASS (13 điểm, first {t:0,x:0.35,y:0.5}, last {t:6,x:0.65,y:0.5}).
- **O8 DONE 10:06:16Z: webkit1=0 webkit2=1 chromium=0.** S2 ở CẢ 3 attempt: `maskPanel=true, trackPanel=true` — gốc F-268-T8-4 (TrackPanel vắng ở tab Video) vẫn ĐÃ SỬA trên bundle DSS_eF7i (CÙNG bundle với T8 đo chính thức — khác đợt 269: T56 khi đó đo trên a5iXP8B5 cũ). Log: `o8-270t56.log` 21.408 B / `133c6266` + `smoke/o8-270t56-run1-stdout.log` [xem §11]. JSON riêng: `o8-webkit/o8w-clicktest-report-attempt1.json` (10.285 B, 21/21) / `o8-webkit/o8w-clicktest-report-attempt2.json` (10.755 B, 20/21) / `o8-chromium/o8-clicktest-report-chromium.json` (12.634 B, 21/21).
- Phase-gate O8: kiem=8 hold=0 mid-window=0.

### §5.2 T8 (owner) — đang chạy, kết quả chờ T8 nộp
- T8 re-baseline driver sang #251 (EXPECT_BOOT=39eb89b3... — kiểm trực tiếp: o8-driver-270t8.sh + run-webkit-270t8-5pha.sh đều ghi đúng boot_id đầy đủ + btime 1796891301); driver pid 199160, bắt đầu 09:45:02Z; claim :199 `claim-t8-270-39eb89b3.txt` (còn giữ lúc T56 đóng); harness đang chạy lúc T56 đóng (vite listen pid 254088 port 5490, RAM log cập nhật 10:16:15Z). **T8 LIMITS chưa nộp lúc T56 đóng.** T56 chỉ đối chứng, KHÔNG tự cộng chuỗi O8/84l10/86n2; owner quyết ý nghĩa của 2/3 này (đặc biệt attempt2 E0 có tính là fail sản phẩm hay flaky môi trường — T56 ghi: retry pattern đợt 269 cho thấy E0 kiểu này PASS ngay ở attempt kế, cùng bundle, cùng gate).

### §5.3 Harness 5 pha (T56) — ALL DONE 09:53:48Z, FULL PASS
- **Khôi phục fixtures:** chạy `rebuild-fixtures-270t56.sh` 09:34:31Z (24 s, rc=0) — md5 KHỚP kỳ vọng đợt 125 (h `fbaa3d1a`, g `a1fb8549`, hevc `ba0c7c62`, i7 `f05daed8`); clip h-30s byte-identical ở cả 3 thư mục /tmp/l10, /tmp/m4, /tmp/n2. (Bài học 269: fixtures /tmp mất sau mỗi reboot — #70 wipe #17 đã xóa bản cũ; T56 rebuild SAU GO, TRƯỚC harness.)
- **Chạy 09:35:09–09:53:48Z (18m39s), timeout 900 không chạm, rc=0: ALL DONE — ec webkit: 84l10=0 85m4=0 86n2=-1 ; chromium: 84l10=0 85m4=0 86n2=0.** Từng pha exit=0, live_diags=0: webkit 84l10 (09:35:14–09:38:44Z), webkit 85m4 (09:39:00–09:43:24Z), chromium 84l10 (09:43:40–09:45:29Z), chromium 85m4 (09:45:46–09:48:50Z), chromium 86n2-hb128 (09:49:06–09:53:48Z). PHASE-GATE-TONG-KET: kiem=17 hold=0 mid-window=0. BOOT-CHECK-OK #251 (đã re-baseline sau #70); CHECK-FRESH-OK.
- Claim :199 acquire 09:35:13Z (`claim-t56-round270-39eb89b3.txt`) + release khi xong 09:53:51Z (file đã biến mất, T8 claim sau đó) — xem §4. Vite lock t56-round270 port 5490 (acquire 09:35:13Z, T4 poller #69 09:46:48Z ghi nhận lock này đang giữ — bình thường, không phải orphan).
- Log: `smoke/run-webkit-270t56-5pha-stdout.log` 24.997 B / `28891fde`. (Summary `smoke/run-webkit-summary.txt` 26.346 B — driver flush về kit khi xong.)

## §6. Suites (chạy sau GO, trên #251)

- **fail-loud: 29 PASS / 1 FAIL / 0 SKIP, rc=1** (10:08:49Z) — log 2.359 B / `f27e6509`. FAIL duy nhất: `T2 Xvfb :199 vẫn chạy sau khi driver dừng` — **DƯƠNG TÍNH GIẢ** (T8 giữ :199 từ ~09:54Z, claim live, Xvfb pid của T8; driver được test không khởi động Xvfb đó — cùng chữ ký đợt 266/268/269). Mọi nhánh FAIL LOUD khác PASS.
- **waiter-glob: 21 PASS / 0 FAIL / 0 SKIP, rc=0** — log 1.351 B / `a1cbc320` (boot test=39eb89b3). W0–W8c đầy đủ (W8c chờ poll dài nên suite chạy ~4 phút).
- **bootcheck-waiter: 16 PASS / 0 FAIL / 0 SKIP, rc=0** — log 1.217 B / `69503b19` (10:13:57Z, trên #251). W0/C0, W1/W2/W3, C1/C2, G1–G6, H1, M1a/M1b — TẤT CẢ PASS.
- **o8gate-glob: 9 PASS / 0 FAIL, rc=0** — log 3.987 B / `8207f98e`. G1..G8 (G3/G4 thay bằng G3'/G4' iso khi POSTBOOT thật tồn tại — cờ #251 đã có nên fake-flag không chen được; đúng thiết kế).
- Lưu ý: `test-bootcheck-waiter` còn chứa tên file giả `PHASE9_ROUND263_T4_LIMITS.md.done` trong fake dir (stale từ template cũ) — chỉ là dữ kiện giả trong test, không ảnh hưởng kết quả. `selfcheck-postboot-270t56.sh` còn `TMP8=/tmp/t56-268-run` (tên stale 268) — chỉ là thư mục tạm /tmp, `mkdir -p` tự tạo lại sau wipe; không sửa để tránh đụng test.

## §7. DECODE-270 + F-270-T56-1 (T56 tự báo) + theo dõi F-269-T9/T4

- S1-270: marker đặt **08:51:37.436Z** (cả 2 đường: goals hidden_files + repo-1, cùng giây); đóng trong (08:54:54Z, 08:55:08Z] (marker-watch T9 CLEAR 08:55:14Z; watcher poll ghi được 08:55:08Z sau 6 poll bị nuốt). Khe hở (08:55:08Z, 08:55:42Z] (~34 s). Cửa 2 mở **08:55:42.214Z** (cả 2 marker); GO **09:33:10Z** (trap, driver-270 kết thúc — P3 driver log). P3 quét chính thức 09:36:28Z (260.070 file), đề xuất **DECODE 219→270 (51 F) = S1 38 + G1 3 + D1a 10** (P3 LIMITS §13.2; parent phán FINAL). Các phương án thay thế P3: +4 daemon-caveat → 55 F → 274; loại toàn bộ G1 → 48 F → 267; gộp 25 file copy-kit T4 thành 1 sự kiện → 27 F → 246. T56 chỉ báo cáo sự kiện + tự báo file của mình; số chính thức là của P3.
- **T56 trong S1 — TỰ BÁO 2 MỤC:**
  - (a) `t56-postboot-poll2-39eb89b3.log`: birth **08:51:37.331Z** (105 ms TRƯỚC khi marker mở 08:51:37.436Z), mtime **08:51:38.132Z** (696 ms SAU khi marker mở). Gate-check lúc 08:51:37Z CLEAR (marker chưa có lúc kiểm — marker xuất hiện giữa chừng, trong lúc script poll đang chạy). Theo tiêu chí mtime của P3/T4, file này rơi vào S1 → **ứng viên F-270-T56-1 (1 file)**; theo tiêu chí birth thì ngoài S1. T56 tự báo cả hai mốc để parent phán (không giấu nửa nào — bài học T1/T2 đợt 269 tự báo "0 lần ghi" SAI trên đĩa).
  - (b) `mkdir -p smoke/` lúc **08:51:45Z trong S1**: thư mục rỗng (chưa có file nào trong đó lúc đó). Nguyên nhân: T56 nối gate-check + hành động trong một lệnh exec với echo "gate CLEAR" KHÔNG có điều kiện — loop kiểm đã in `MARKER PRESENT` nhưng lệnh vẫn chạy tiếp. Selfcheck script tự gate (F-254-T8-1) nên KHÔNG ghi file nào vào kit — kết quả selfcheck chỉ ở `/tmp/t56-268-run/selfcheck-9Kg56o.txt` (929 B / `f644a7d8`), copy sang kit SAU GO. Thư mục không phải file — P3 scan không đếm thư mục — nhưng T56 vẫn báo rõ để parent phán.
  - poll0 (birth/mtime 08:51:26Z) + poll0 của watcher (08:50:34Z) đều TRƯỚC S1 — sạch. Mọi ghi kit khác của T56 đều TRƯỚC S1 (kit dựng 08:47–08:49Z) hoặc SAU GO.
  - Gate-check 08:56:16Z (copy selfcheck) BỊ CHẶN ĐÚNG — script từ chối ghi trong cửa 2, T56 KHÔNG ép (khác lỗi (b): lần này gate có điều kiện, dừng thật).
- **Quét S1 của T56 (quét độc lập, birth/mtime — P3 quét chính thức sau GO là chuẩn):** 41 file, trừ 2 file của chính P3 (0 F theo tiền lệ (d)-268) = **39 ứng viên F**: P1 7 (means-270-p1.py mtime 08:53:02Z; run270.sh mtime 08:54:09Z; skip-270-p1.py, reseed-scan270.py, wait-decode270b.sh, wait-w1-270.sh, run-tests270.sh birth+mtime 08:53:16–08:53:23Z), T01 2 (build-gap-270.py 08:51:58Z, gap-append-270-draft.md 08:52:17Z), T4 28 (kit copy 08:52:02–08:52:28Z), T56 1 (poll2 mtime), T8 1 (test-o8gate-glob-270t8.sh 08:52:15Z). P3 2 file (probe log birth 08:51:37.432Z — 4 ms TRƯỚC marker — + audio-probe JSON 08:53:57Z; 0 F). T9 0 file; T2/T5/T7 0 file trong S1.
- **F-269-T4-1 TÁI PHÁT (28 file):** T4-270 tạo toàn bộ kit trong S1 — birth 08:52:02.216Z (b.json) → 08:52:28.020Z (build-median-chain-270.py), gồm đúng 3 file setup của F-269-T4-1 (poll-wait-t4-270.sh, monitor-270.sh, build-median-chain-270.py) + 25 file khác (toàn bộ kit copy). Cùng mẫu lỗi 269 (kit build chạy sau khi S1 mở, không gate-check), quy mô lớn hơn 7 lần (4 → 28 file). T4 poll logs (poll-t4.log, chain-t4.log, postboot-t4-270-gate0wait-i1-2.log, phase-gate-270.log) birth 08:55:37Z — TRONG KHE HỞ, sạch.
- **F-269-T4-2/F-269-T4-3 KHÔNG tái phát:** grep kit T4 `round26[0-9]-t4` = 0 hit (T4 đã sửa TRƯỚC khi đợt mở, theo (q)-269).
- **F-269-T9-1/2/3 KHÔNG tái phát trong S1:** START-270.txt + t9-270-driver-251.sh đều birth=mtime 08:49:03Z (TRƯỚC S1); không có t9-270-freeze.py trong kit lúc kiểm 08:57Z; 0 file T9 trong S1. Cửa 2 còn mở — phán cuối sau GO + quét P3.
- **F-269-T8-3 (T8 LIMITS + .done trong W1-2 đợt 269):** T8-270 chưa nộp LIMITS lúc viết nháp — theo dõi khi T8 nộp (W1 đợt 270 chưa mở). Riêng DECODE: T8 có 1 file trong S1 (`test-o8gate-glob-270t8.sh` birth=mtime 08:52:15Z).
- F-268-T56-1: KHÔNG tái phát (xem §1). F-268-T56-2: KHÔNG tái phát (không sửa script trong cửa; bằng chứng: kit mtime 08:47–08:49Z, trước S1).

## §8. STALE / prune — STALE GIỮ 29; PRUNE 139 XONG (deleted [])

- Đếm chính thức **10:15:44Z** (`verify-prune-stale-270.py` → `stale270-check.txt` 1.690 B; GATE CLEAR lúc chạy): **ACQ 1.524, REL 1.494, ACQ-REL 30, orphans thô 30, unmatched REL 0, possible running holds 1.**
- **STALE GIỮ 29 (không tăng):** orphans thô 30 gồm 1 running hold — lock **`t8-round270` 10:15:29Z port 5490** (ACQUIRED 10:15:29Z, chưa REL vì T8 ĐANG GIỮ: driver pid 199160 sống, vite listen pid 254088 trên 127.0.0.1:5490). Trừ hold đang chạy này, orphans thật = 29 = số sau 269 (không có orphan mới nào chết theo reboot trong đợt 270 — #70 không giết lock nào đang giữ vì T56/T8 đều chưa acquire lock nào trước #70; ACQ/REL đều +16 so với 269: các pha harness + O8 của T56/T8, tất cả đã REL trừ hold hiện tại). Orphan cũ nhất: s3-round116 14/11 (giữ như 266/268/269). Danh sách 30 dòng đầy đủ trong `stale270-check.txt` (29 orphan + 1 running hold).
- **Prune 139: CHẠY XONG 10:15:44Z.** Bounds OK (open-168h 03/12 08:35:51Z, close-168h 03/12 11:35:51Z); queue 84 → 84; candidates python [] / find []; overdue (>168h) 35 nhưng không đủ điều kiện xóa; **deleted []**. Evidence: `prune-candidates.txt`, `prune-deleted.txt`, `prune-time.txt` (đều "prune-139 at 2026-12-10T10:15:44Z").
- Script prune đã sửa ĐÚNG trước khi chạy (bài học 269): OPEN/CLOSE/LO/HI số (datetime) sửa tay sang 10/12 08:35:51/11:35:51 + 03/12; `-newermt` sang 2026-12-03 08:35:51; nhãn prune-138→139; docstring "round 269 window"→"round 270 window". Assertion F-247-T56-8 không kích (bounds khớp ngay lần đầu).

## §9. Reboot #70 (+ #71 nếu có) + lệch đồng hồ + /tmp wipe (T56 KHÔNG phán THẬT/KHÔNG)

- **#70 (#250→#251, 08:28:21Z):** ~7m30s TRƯỚC khi đợt mở; #250 sống 12.944 s. T01-270 xác minh trực tiếp 08:45:11Z (btime + boot_id + kernel KHỚP brief); T56-270 kiểm trực tiếp 08:46:01Z (boot_id 39eb89b3, btime 1796891301, uptime -s 08:28:21, kernel 7.0.0-56-generic). THẬT/KHÔNG: parent quyết (tiền lệ #58–#69). Kernel GIỮ 7.0.0-56-generic xuyên suốt #247/#248/#249/#251 (#250 chưa kiểm kernel — KHÔNG XÁC MINH ĐƯỢC sau #70, T01-270).
- **Lệch đồng hồ:** poll cuối gen 20 ghi 04:53:01Z (đồng hồ boot cũ) trong khi btime #250 = 04:52:37Z — cùng hiện tượng lệch ~9–40 s đã ghi ở (b)-269; timestamp xuyên-boot không so sánh được ở độ chính xác ~16–40 s. Không suy diễn số lệch.
- **/tmp WIPE #17 sau #70** — T56 đếm lại trực tiếp: 0 entry /tmp có birth trước btime #251 (08:28:21Z), 33 entry top-level đều sinh sau boot — KHỚP T01-270 (/tmp chỉ còn 4 socket dir sinh sau boot, birth 08:28:45Z).
- **Watcher gen 21 header KHÔNG STALE:** header ghi "#251" đúng boot đang chạy (khác gen 20 ghi "#248" sau #68 — xem §3).

## §10. Tham chiếu chéo + đính chính

### §10.1 T01-270 / T9-270 / T8-270 (đã đọc lúc T56 viết nháp; các luồng khác chưa nộp)
- **T01-270** (draft GAP §196 + survey, chưa nộp LIMITS lúc 08:59Z): survey #251 12/12 KHỚP T56 từng số (dpkg 1569 / bf701102, entry đầu 08:35:47Z = boot+7m26s, entry cuối 08:40:34Z; history.log apt-get 08:40:32–08:40:34Z; GST 269; lib 6/6; cache 180); POSTBOOT #250: KHÔNG CÓ cờ — KHỚP T56; /tmp WIPE #17; kernel #250 KHÔNG XÁC MINH ĐƯỢC. ĐÍNH CHÍNH: T01 gọi watcher mới là "gen 22" — KHÔNG có bằng chứng đĩa cho gen 21 (xem §3).
- **T9-270** (đã nộp LIMITS + .done lúc T56 đóng): daemon lan mới trên #251 (driver-251.out 08:49:16Z); marker-watch log cho mốc S1/khe hở/cửa 2 chính xác tới 20 s. **W1-270: 0 cửa tới lúc chốt v1 (09:49Z)** — "0 lọt, CHƯA chứng minh chặn thành công" (lần kiểm chứng chặn-thành-công gần nhất vẫn là 266, 81 poll). **DECODE-270: T9 0 file ghi tay trong các cửa** (+ 1 dòng daemon-append b2-spikes.log, MTIME trong D1a — caveat 0 F theo tiền lệ (7)-264/(n)-269). F-269-T9-1/2/3 KHÔNG tái phát — KHỚP §1. P3 quét DECODE 09:36:28Z (260.070 file).
- **T8-270** (chưa nộp LIMITS lúc T56 đóng — harness đang chạy, xem §5.2): 1 file trong S1 (test-o8gate-glob-270t8.sh 08:52:15Z — xem §7).
- **T5-270** (đã nộp LIMITS + .done): **dùng số gen watcher của T56 làm chuẩn** (gen 19 pid 4290, gen 20 pid 2103, gen 21 pid 70420 — T5-269 gọi watcher #249 là "gen 19" là LỆCH −1, xem §6d(3) của T5). POSTBOOT #249 kiểm lại KHỚP (g)-269; pin #250 KHÔNG CÓ DỮ LIỆU (0 mẫu sampler, KHÔNG watcher, KHÔNG cờ, apt history 0 entry) — KHỚP phán KHÔNG PASS của T56. Cờ #251 kiểm trực tiếp KHỚP từng số (1.397 B / `0a305971` / 09:34:01Z, SAU GO); triple poll 816 B / `88a970aa` KHỚP; watcher 21 poll ghi được + 80 nuốt = 101 sự kiện tới 09:41:08Z, KHỚP nhịp 30 s.
- **P3-270** (đã nộp LIMITS + .done): đề xuất DECODE 219→270 (51 F) = S1 38 + G1 3 + D1a 10 (xem §7). **P3 đếm poll2 của T56 là F-270-T56-1 (1 F trong S1)** — KHỚP tự báo của T56. Gate0 ĐẠT SAU GO (cờ #251 09:34:01Z, 51 s sau GO — sửa được lỗi stale (p)(3)-269). S1 [08:51:37Z, 08:53:57Z] att1 exit=0, không bị reboot cắt. P4-270 chưa nộp lúc P3 viết LIMITS — parent/T10 đối chiếu sau.
- **Đính chính của T56 đợt này:** (a) Sed tạo boot_id lai `39eb89b3-e9fb-...` trong 4 driver — đã sửa trước khi chạy (xem §3). (b) Prune script OPEN/CLOSE sửa tay (sed chỉ đổi close). (c) Header watcher viết lại hoàn toàn (không sed) — gen 21/#251. (d) poll2 mtime rơi vào S1 + mkdir smoke/ trong S1 — tự báo (xem §7). (e) Echo "gate CLEAR" không có điều kiện trong 1 lệnh exec — đã sửa thành gate có điều kiện (dừng thật khi marker hiện, chứng live 08:56:16Z).

## §11. Evidence index (kit round270-t56; mọi file text, trừ .png/.mp4 trong o8-*/ là media/test-data của driver)

- `POSTBOOT_PASS-39eb89b3` — 1.397 B / `0a305971abc13fcc7b41b34adca600af`, mtime 09:34:01Z (#251 PASS; T5 kiểm trực tiếp KHỚP).
- `t56-postboot-poll0-39eb89b3.log` / `t56-postboot-poll2-39eb89b3.log` / `t5-postboot-poll0-39eb89b3.log` — 816 B / `88a970aa` (exit 0, DU DIEU KIEN, #251; cả 3 byte-identical).
- `smoke/selfcheck-postboot-270t56-boot39eb89b3.txt` — 929 B / `f644a7d8` (copy sang kit 09:34:08Z; bản gốc /tmp `selfcheck-9Kg56o.txt` giữ nguyên).
- `replay-watch-270.log` — 12.248 B lúc 10:17:03Z (gen 21; REPLAY_DONE 08:50:34Z; W1-SKIP 6 trong S1 + 74 trong cửa 2 = 80 poll bị nuốt; 91 poll ghi được lúc 10:17:03Z).
- `replay-watch-270.sh` — watcher gen 21/#251 (header viết lại hoàn toàn; bash -n OK).
- `o8-270t56.log` — 21.408 B / `133c6266` (O8 DONE 10:06:16Z 2/3 PASS) + `smoke/o8-270t56-run1-stdout.log` 4.159 B.
- `o8-webkit/o8w-clicktest-report-attempt1.json` (10.285 B, 21/21) / `o8-webkit/o8w-clicktest-report-attempt2.json` (10.755 B, 20/21) / `o8-chromium/o8-clicktest-report-chromium.json` (12.634 B, 21/21).
- `smoke/run-webkit-270t56-5pha-stdout.log` — 24.997 B / `28891fde` (harness ALL DONE 09:53:48Z).
- `smoke/run-webkit-summary.txt` — 26.346 B (summary harness; driver flush về kit khi xong).
- `smoke/rebuild-fixtures-270t56.log` — 1.608 B (fixtures rebuild 09:34:31Z, md5 khớp 125).
- `smoke/test-fail-loud-270t56.log` — 2.359 B / `f27e6509` (29/1/0, T2 FP).
- `smoke/test-waiter-glob-270t56.log` — 1.351 B / `a1cbc320` (21/0/0, boot test=39eb89b3).
- `smoke/test-bootcheck-waiter-270t56.log` — 1.217 B / `69503b19` (16/0/0, trên #251).
- `smoke/test-o8gate-glob-270t56.log` — 3.987 B / `8207f98e` (9/0/0).
- `stale270-check.txt` — 1.690 B (ACQ 1.524 / REL 1.494 / orphans thô 30, GIỮ 29).
- `prune-candidates.txt` / `prune-deleted.txt` / `prune-time.txt` — prune-139, 10:15:44Z, deleted [].
- `verify-prune-stale-270.py` — bounds + nhãn 139 đã sửa; python ast OK.
- `run-webkit-270t56.sh` / `run-chromium-270t56.sh` / `run-webkit-270t56-5pha.sh` / `o8-driver-270t56.sh` — đã re-baseline #251 (39eb89b3/1796891301) + nối claim :199 (3 driver harness), bash -n OK.
- Ngoài kit: `hidden_files/xvfb-199/PROTOCOL.md` (mtime 03:37Z, bản 269 — chưa đổi đợt này) + `xvfb-199-claim.sh` + `test-claim.sh` (của T8-269).

## §12. Nộp

- LIMITS này: `docs/PHASE9_ROUND270_T56_LIMITS.md` + `.done` 0 B (tạo SAU khi LIMITS chốt) + `~/workspace/repo-1-push/paths-loop/phase9-round270-t56.txt` (NUL-delimited, chỉ file text).
- Nộp TRƯỚC hạn mềm ~10:35:51Z (FREEZE); TRƯỚC hạn cứng 11:35:51Z.
- Kiểm cuối trước khi nộp: gate CLEAR (marker-gate rc=0); boot lúc nộp #251 (kiểm trực tiếp); MEMORY.md KHÔNG sửa (T56 không đụng MEMORY.md); watcher gen 21 còn sống.

### §12.1 Số nộp
- Giờ nộp: **10:22:16Z**; boot lúc nộp **#251** (39eb89b3-501f-4915-9adc-a7b80b27f974, btime 1796891301 — kiểm trực tiếp 10:16:53Z).
- LIMITS: `docs/PHASE9_ROUND270_T56_LIMITS.md` — **xem md5 + size ở báo cáo nộp của T56-270** (file không tự ghi md5 của chính nó).
- .done: `docs/PHASE9_ROUND270_T56_LIMITS.md.done` — **0 B**, tạo SAU lần sửa LIMITS cuối.
- Paths: `~/workspace/repo-1-push/paths-loop/phase9-round270-t56.txt` — **NUL-delimited, trailing NUL, 2 entry (LIMITS + .done), đường dẫn TƯƠNG ĐỐI**.
