# PHASE9_ROUND212_T8_LIMITS.md — T8 đợt 212 (harness vite 6/6 + O8 + S1 + thí nghiệm GST, trên boot #148)

**Đợt 212** (mở lượt cron 12:35:51 +07 29/11/2026 = 05:35:51Z, run 223; hạn cờ ~08:00Z, hạn cứng 08:35:51Z 29/11). Đợt thứ 22 theo hướng mới, chủ đề Editing Core — Audio Mixer. Nguồn quyết: aggregate-211 `docs/PHASE9_ROUND211_LIMITS.md` (**118.084 B, md5 `47aacbae`** — §14.2-211 do parent viết trực tiếp, điều phối xác minh độc lập là quyết thật 06:35Z; xem §V). **T8 đóng trong hạn cờ** (LIMITS ~07:45Z). **Boot đo #148** (3e3dcf3d, btime 06:31:37Z — ỨNG VIÊN, chờ T01-212 survey; boot #147 chết 06:31:37Z giữa đợt, xem §1).

## §0. KẾT LUẬN LỚN NHẤT

- **HARNESS 6/6 TRÊN MỘT BOOT (#148) — WebKit 84l10 + 85m4 + 86n2-hb128 + Chromium 84l10 + 85m4 + 86n2-hb128, cả 6 exit=0, `KHÔNG FAIL`, live_diags=0, report JSON ok=true (07:12:44–07:28:17Z).** Không pha nào chạy trên #147 (gate chưa về trước reboot) — chuỗi một-boot NGUYÊN VẸN, toàn bộ 6 pha trên #148. **Chuỗi 6/6: 5 → 6 (đề xuất)** ((g1)-211 đã xác nhận 4 → 5). 84l10 WebKit PASS 7 → 8; 86n2-P1 WebKit PASS 31 → 32 (đề xuất). 0 kẹt mới → cộng dồn GIỮ 33.
- **O8: 3/3 PASS — S1 PASS CẢ 3 LẦN (WebKit ×2 + Chromium ×1), 21/21 mỗi lần, exit=0 (07:29:06–07:31:48Z).** Trên thư mục GST thật 269 .so do replay cài — KHÔNG symlink.
- **THÍ NGHIỆM GST BIẾN-ĐƠN — CHẠY XONG, GIẢ THUYẾT ĐƯỢC XÁC NHẬN (xem §D):** nhánh B (GST vắng) S1 FAIL 07:32:23Z + `Target crashed`; probe S1 xác nhận renderer chết (mọi `page.evaluate` ném `Target crashed`). Cùng boot #148, cùng code, chỉ đổi 1 biến (sự tồn tại của thư mục GST hệ thống). **Nợ 3 đợt (209/210/211) ĐÃ TRẢ.**
- **V5 GIỮ LIVE (đề xuất):** V2 8/8 + V4 5/5 = 13/13, 0 FP trên 59 log sạch duy nhất (không đổi); V5 5/5 kẹt mù, 0 FP; hồi quy 75/75; pre = post (diff trống).
- **B1 live 0 trigger / B2 vùng mới 0 trigger — TRÊN 6/6 PHA ĐÃ CHẠY** (check-fresh `--now`/`--until=last_ts` sau từng pha). Đề xuất chuỗi +1 mỗi loại (gốc (g2)-211: B1 7 / B2 8 → **B1 8 / B2 9**, parent/T10 quyết).
- **FULL PASS: đủ 3/3 chân theo cách đếm đợt 211** (harness 6/6 ✓ + yên #80 1/2 hợp lệ ✓ + O8 3/3 ✓); theo định nghĩa 5 chân đợt 195 còn chân live-check #31 chờ T9-212 (chưa đóng lúc T8 đóng) — **parent/T10 phán cuối**.
- **Yên #80: 1/2 HỢP LỆ** (attempt2 median 47,0 ms, 20/20, LOP B ĐẠT 5/5 — theo T4.done 07:12Z) — **chuỗi 0 lượt hợp lệ ĐỨT** (sau #79 0/2); P3' 58 → 59 (đề xuất).
- **RAM balloon max 5.810.300 kB (90,2% trần)**; mean 5.141.534 kB; avail min 578 MB (07:15:41Z).
- **T8 0 vi phạm W1** (0 poll trong cửa; 3 lần ghi trong lúc W1-ACTIVE STALE sau reboot — cửa đã chết, không còn process T4 — ghi rõ để parent phán, xem F-212-T8-5).

## §1. TIMELINE (UTC, giờ ghi trên đĩa)

| Thời điểm | Sự kiện |
|---|---|
| 05:35:51Z | Đợt 212 mở (run 223). Boot #147 đang chạy từ 04:26:27Z. |
| ~05:51Z | Điều phối mở đợt: aggregate-211 100.686 B, md5 `0b7a072c` KHÔNG ĐỔI lúc mở; §14.2-211 TRỐNG. |
| 06:01Z | T8 đọc aggregate-211 bản mở đợt + windows.md T4-212 (chưa có cửa nào mở). |
| 06:02–06:03Z | Copy + relabel script 211t8→212t8; symlink `t8-diag-stall.sh` → 212t8 (3 nơi). |
| 06:04:58Z | Selfcheck #1 (#147): libs 6/6 CÓ; GST thật 269 .so; gst-inspect CÓ (1.624 dòng); dpkg 1.480; cache 173; lists 39; Balloon 4.246.524 kB. |
| 06:05:35Z | Waiter lượt 1 khởi động (deadline 08:00Z). Tiền kiểm replay ~06:06Z: V2 8/8 + V4 5/5 = 13/13, 0 FP; V5 5/5, 0 FP; hồi quy 75/75; B2 offline 6 ca KHỚP HỆT 209/210/211. |
| 06:07:53Z | §14.2-211 được điền (118.084 B, `47aacbae`) — điều phối xác minh là quyết thật của parent 06:35Z; HOLD (k) được giải. |
| 06:17:07Z | tree-md5 đổi ccaf93b2 → 4ee77197 (P3-212 triển khai J vào code, theo (o2)-211). |
| 06:24Z | Điều phối giao T8-212 chạy thí nghiệm GST (HOLD (k) được giải). |
| 06:26Z | Viết `gst-exp-212t8.sh` (thiết kế biến-đơn, xem §D). |
| 06:31:13Z | W1a-#147 mở (attempt1 T4 trên #147). |
| 06:31:37Z | **REBOOT — boot mới 3e3dcf3d (#148 ứng viên).** Waiter lượt 1 + gate-watcher chết; /tmp fixture mất; W1a-#147 chết theo; W1-ACTIVE thành file stale. |
| 06:33:56Z | Waiter khởi động lại (phiên 2, APPEND log cũ — F-192-T8-1). |
| 06:34:39Z | Selfcheck #2 (#148): libs 6/6 CÓ; GST thật 269 .so (replay cài xong trong ~3 phút); gst-inspect VẮNG; dpkg 1.429; cache 173; lists 37; Balloon 5.364.928 kB. |
| 06:35:20Z | Rebuild fixture xong (md5 khớp đợt 125, 4/4). POSTBOOT_PASS #148 ghi 06:35:48Z (T56-212, poll=0, replay-day-du). |
| 06:39:13–06:43:28Z | W1a-#148; 06:43:43–06:47:18Z W1b; 06:53:14–06:56:39Z W1c (mốc NGOÀI). |
| 07:11:58Z | **GATE-FOUND poll=39** (t4=OK, postboot đường (a) round212-t56/POSTBOOT_PASS, no-lock). |
| 07:12:20Z | **T4.done viết** (yên #80 1/2 hợp lệ). |
| 07:12:41–07:28:17Z | **Harness 6/6 trên #148.** |
| 07:28:51Z | B1/B2 live 6/6 OK. |
| 07:29:06–07:31:48Z | **O8 3/3 PASS** (S1 PASS cả 3). O8 DONE 07:31:48Z. |
| 07:32:13–07:32:33Z | **Thí nghiệm GST** (rename → arm B FAIL → probe → restore 269 .so). |
| 07:33:25–33Z | Hậu kiểm replay post (pre = post, diff trống). |
| ~07:34Z | Extract-212t8 chạy xong. |

## §1b. GATE + WAITER (parse log, không đếm bằng mắt)

- Waiter log `smoke/wait-t4-t5.log`: **2 phiên, 48 dòng poll ghi** + **GATE-FOUND** (không WAIT-DEADLINE, không dòng `!!! REBOOT` — reboot giết waiter giữa 2 poll, cùng lớp F-211-T8-3). **GATE-FOUND poll=39 phiên 2, 07:11:58Z** (t4=OK, postboot đường (a) `round212-t56/POSTBOOT_PASS` — cờ #148 ghi 06:35:48Z; t4attempt=no-lock). Số poll 39 là số nội bộ phiên 2, gồm cả poll chỉ chạy trong bộ nhớ khi W1-ACTIVE (5 lúc file stale + 12 trong 3 cửa live).
- Phiên 1 (boot #147): poll 1–26 ghi (06:05:35–06:30:38Z), postboot=1 suốt (cờ round211-t56 #147) nhưng t4=0 suốt (T4 chưa đóng trên #147) → KHÔNG gate. Reboot 06:31:37Z giết waiter (poll cuối 06:30:38Z, 59 s trước reboot).
- Phiên 2 (boot #148): khởi động lại 06:33:56Z; postboot=1 từ poll 6 (06:38:56Z — cờ T56 #148 ghi 06:35:48Z); t4=0 tới poll 38; t4=1 ở poll 39 (T4.done 07:12:20Z — waiter đọc cờ lúc 07:11:58Z, .done ghi xong trước đó vài giây theo mtime) → GATE-FOUND.
- **T8 waiter: 0 dòng thật trong W1** — parse 48 dòng poll ghi đối chiếu 4 cửa sổ windows.md (W1a-#147 06:31:13–~06:32:13Z; W1a-#148 06:39:13–06:43:28Z; W1b 06:43:43–06:47:18Z; W1c 06:53:14–06:56:39Z, mốc NGOÀI theo F-208-T10-12): **0 dòng trong cửa sổ** (17 poll bỏ qua im lặng trong bộ nhớ khi W1-ACTIVE — 5 lúc file stale sau reboot + 12 trong 3 cửa live). Mọi lần ghi khác của T8 đều có mtime NGOÀI cả 4 cửa, trừ 3 lần ghi trong lúc W1-ACTIVE STALE (xem F-212-T8-5, §6).
- Postboot trên boot #148 = 1 theo đường (a) `round212-t56/POSTBOOT_PASS` chứa boot 3e3dcf3d (watcher-212 ghi 06:35:48Z, "replay-day-du", verify độc lập exit 0; cờ cũ 98051e73 lưu POSTBOOT_PASS-98051e73). Đường (b) không dùng (đã có (a)).
- **Về gate (ghi nhận trung lập — parent phán):** gate của T8 là T4.done MỚI của T4-212 trên boot đo #148 (yên #80 1/2 hợp lệ, attempt2 hợp lệ trên #148) + POSTBOOT_PASS MỚI của T56-212 cho #148 — thỏa cả nghĩa cửa yên T4 lẫn nghĩa postboot + waiter (tiền lệ (g1)-211: khi T4 không có cửa hợp lệ, gate postboot + waiter là phương án dự phòng được chấp nhận; đợt này T4 CÓ cửa hợp lệ nên gate càng vững). Parent phán cuối ở §14.2-212.

## §A. O8 — 3/3 PASS, S1 PASS (nhánh đối chứng A — GST CÓ; T8 là chủ duy nhất, theo (b)-205)

- **O8 3/3 đợt này, cả 3 attempt exit=0, 21/21 pass, 0 fail.** Driver O8 (`o8-driver-212t8.sh`, relabel 211t8→212t8, logic KHÔNG ĐỔI; probe S1 `o8-s1-probe-212t8.mjs` md5 `5629780f` — y hệt 209/210/211; `eperm-retry.mjs` md5 `7817da4b` — y hệt 209/210/211) chạy SAU GATE-FOUND 07:11:58Z, trên boot #148:
  | Attempt | Thời gian | exit | Kết quả |
  |---|---|---|---|
  | WebKit attempt1 | 07:29:06Z | 0 | **PASS: S1** 07:29:21.862Z; 21/21 pass, 0 fail |
  | WebKit attempt2 | 07:30:04Z | 0 | **PASS: S1** 07:30:15.722Z; 21/21 pass, 0 fail |
  | Chromium đối chứng | 07:30:57Z | 0 | **PASS: S1** 07:31:17.554Z; 21/21 pass, 0 fail |
  O8 DONE 07:31:48Z webkit1=0 webkit2=0 chromium=0. JSON stamped 3/3, mỗi file n=21 ok_true=21, bootId 3e3dcf3d. `FAIL: S1` 0 dòng; `Target crashed` 0 dòng; `HARNESS LỖI` 0 dòng.
- **S1 PASS 3/3 TRÊN THƯ MỤC GST THẬT 269 .so (KHÔNG CÓ SYMLINK).** Lúc O8 chạy: `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` là thư mục thật (replay cài, đủ 269 .so từ ~06:34Z); driver O8 đặt `LD_LIBRARY_PATH=$DEBROOT`. Đối chiếu: 210 PASS khi symlink 269; 211 PASS trên thư mục thật 269; đợt này PASS trên thư mục thật 269 (boot khác). Probe S1 KHÔNG chạy (attempt1 PASS → driver bỏ qua probe, chạy attempt2 xác nhận — đúng luật driver; probe ĐÃ chạy thật trong thí nghiệm §D).
- O8 3/3: chân O8 của FULL PASS ĐẠT (211: 3/3; 210: 3/3; 209: 0/3; 208: 3/3). **T01-212 KHÔNG chạy O8** (giao (r)-209 giữ nguyên); P4-212 không chạy O8.

## §D. THÍ NGHIỆM GST BIẾN-ĐƠN — CHẠY XONG, GIẢ THUYẾT ĐƯỢC XÁC NHẬN (k)-208 THẬT / (k)-211

- **Quyết yêu cầu:** §14.2-211 (k) (aggregate 118.084 B, md5 `47aacbae` — parent viết trực tiếp, điều phối xác minh độc lập): (k)-208 THẬT yêu cầu thí nghiệm GST làm XÁC NHẬN BỔ SUNG (không phải điều kiện tiên quyết); thí nghiệm nợ 3 đợt (209, 210, 211) — giao T8-212 chạy. S1 PASS 3/3 trên thư mục GST thật là bằng chứng ủng hộ nhưng KHÔNG thay thế thí nghiệm.
- **Thiết kế (đề xuất T4 §9 đợt 208, ghi trong LIMITS T8-208 §A):** chạy O8-WebKit với `GST_PLUGIN_SYSTEM_PATH=DEBROOT_GST` để cô lập nghi phạm. **Rào cản khi chuẩn bị:** script O8 gốc hardcode `GST_PLUGIN_SYSTEM_PATH="/usr/lib/x86_64-linux-gnu/gstreamer-1.0"` trong `webkit.launch` env (`clicktest-87o8-mask-track-webkit.mjs:355`; probe `:334`) — literal đứng sau `...process.env` nên env từ driver KHÔNG đổi được; KHÔNG được sửa script O8 gốc. Cách duy nhất biến đúng biến đó mà không sửa code: đổi tên tạm thư mục hệ thống mà đường hardcode trỏ tới (`gst-exp-212t8.sh`, viết mới đợt này).
- **Giả thuyết H (chẩn đoán F-207-T8-6):** S1 FAIL khi thư mục GST hệ thống (đường hardcode trong script O8) KHÔNG TỒN TẠI — tái hiện #141 trên cùng boot. Đối chứng tự nhiên trước đây: 207 #141 (GST 0, lib 6/6 THIẾU) S1 FAIL ×2 + Target crashed; 208 #142 (GST 32 .so) S1 PASS; 210 #145 (symlink 269) PASS; 211 #147 (thư mục thật 269) PASS — cả 3 lần PASS đều đổi nhiều biến cùng lúc (boot, lib, GST).
- **Biến duy nhất:** sự tồn tại của `/usr/lib/x86_64-linux-gnu/gstreamer-1.0` (thư mục thật 269 .so). **Cố định:** cùng boot #148, cùng code O8 (md5 `4994b4fc`), cùng cây (`preview.tsx` 4ee77197 cả hai nhánh), cùng driver/lock vite, cùng lib hệ thống 6/6 CÓ, cùng `LD_LIBRARY_PATH=$DEBROOT`, cùng scratch riêng cho nhánh B (`o8-gstexp`, không ghi đè JSON đối chứng).
- **Nhánh đối chứng (A):** O8 3/3 bình thường (GST CÓ) — chạy TRƯỚC bằng `o8-driver-212t8.sh` (xem §A): S1 PASS 07:29:21Z + 07:30:15Z + 07:31:17Z, 21/21 mỗi lần, 0 crash.
- **Nhánh xử lý (B):** 1 attempt O8-WebKit với thư mục GST đổi tên tạm → `gstreamer-1.0-hidden-212t8` (cùng thư mục cha, rename nguyên tử) lúc 07:32:13Z; khôi phục NGAY sau khi node thoát (trap EXIT + kiểm tra lại 269 .so lúc 07:32:33Z):
  | Bước | Thời gian | Kết quả |
  |---|---|---|
  | Rename GST đi | 07:32:13Z | Thư mục KHÔNG còn tồn tại; hidden CÓ, 269 .so trong đó |
  | Arm B: vite lên, bridge OK, webkit launched 27.2 | 07:32:14–18Z | Bình thường |
  | S0 PASS | 07:32:23.011Z | Mẫu tự load OK (3 clip, media đủ) |
  | **S1 FAIL** | **07:32:23.031Z** | Chỉ 20 ms sau S0 PASS — `toggle={"ok":false,"method":"mouse","detail":"không đo được rect checkbox tự tạo proxy"}` |
  | HARNESS LỖI | 07:32:23Z | `page.setInputFiles: Target crashed` (dòng 555, bước import) |
  | Arm B exit | 07:32:23Z | exit=2; JSON arm B n=2 ok_true=1 (chỉ S0 PASS) |
  | Probe S1 (GST vẫn vắng) | 07:32:23–33Z | S0 PASS 07:32:32.036Z; S1 FAIL 07:32:32.065Z (29 ms sau S0); PROBE-143T8 07:32:32.096Z; probe exit=5 |
  | Restore GST | 07:32:33Z | Thư mục thật về chỗ cũ, 269 .so; hidden đã mất; lock đã nhả |
- **Probe phân biệt cơ chế (PROBE-143T8, 07:32:32.096Z):** `pageErrs=["PAGE-CRASH"]`; `autoUi`, `labelCount`, `labelsTotal`, `checkboxCount`, `onePlusOne`, `storeAlive` ĐỀU `{"__err":"page.evaluate: Target crashed "}`; `pageClosed=false`; `browserVersion=27.2`. **Kết luận cơ chế: (a) RENDERER CHẾT — mọi `page.evaluate` đều ném `Target crashed`.** Lỗi "không đo được rect checkbox" chỉ là HỆ QUẢ của renderer chết (evaluate không chạy được), KHÔNG phải label vắng khỏi DOM — giả thuyết (b) bị bác. Chữ ký y hệt #141 (S0 evaluate OK rồi S1 evaluate null + Target crashed ngay sau, lặp y hệt 2 lần: arm B + probe).
- **Kết luận thí nghiệm: GIẢ THUYẾT H ĐƯỢC XÁC NHẬN trên cùng boot.** S1 đổi PASS → FAIL khi chỉ vắng thư mục GST hệ thống; S1 đổi FAIL → PASS khi thư mục về lại (đối chứng A chạy trước + S1 PASS 3/3 các đợt trước trên GST đủ). Chẩn đoán môi trường (k)-208 nay có chứng minh biến-đơn, không chỉ đối chứng tự nhiên qua boot.
- **Giới hạn thí nghiệm (ghi rõ):** (i) chỉ 1 attempt nhánh B (đủ xác nhận hướng, không đo tần suất tái hiện); (ii) không phân biệt ĐƯỢC plugin nào trong 269 .so là thiết yếu (chỉ chứng minh sự tồn tại của thư mục); (iii) lib hệ thống 6/6 CÓ ở cả hai nhánh — KHÔNG tách được vai trò lib (trên #141 lib cũng THIẾU); (iv) cửa sổ đổi tên chỉ ~20 s, không phát hiện tác dụng phụ ngoài O8; (v) thí nghiệm chạy SAU đối chứng, cùng boot/cây — thứ tự không đổi kết luận.
- **An toàn:** kiểm W1-ACTIVE ngay trước khi đổi tên (không có cửa nào mở — T4 đã đóng); giữ lock vite t8-round212 suốt nhánh B; lệnh khôi phục khẩn ghi ngay trong log thí nghiệm; verify khôi phục 269 .so + hidden đã mất + lock đã nhả (xem §6).

## §2. HARNESS 6/6 — TRÊN BOOT #148 DUY NHẤT

Driver đầy đủ `run-webkit-212t8.sh` (copy `run-webkit-211t8.sh`, relabel; chạy 6 pha WebKit + Chromium trong một driver): Xvfb riêng :199 + RAM sampler nền 30 s/lần + GATE-CHECK trước mỗi pha (T4 không giữ lock cả 6 pha).

| # | Engine / pha | Thời gian | exit | Kết quả |
|---|---|---|---|---|
| 1 | WebKit 84l10 | 07:12:44–07:14:05Z | 0 | P1 PASS 07:13:58.119Z; `KHÔNG FAIL`; live_diags=0 |
| 2 | WebKit 85m4 | 07:14:20–07:16:31Z | 0 | P1/P2/P3/P5 PASS; `KHÔNG FAIL` 07:16:31.513Z; live_diags=0 |
| 3 | WebKit 86n2-hb128 | 07:16:47–07:20:48Z | 0 | `KHÔNG FAIL` 07:20:42.269Z; live_diags=0 |
| 4 | Chromium 84l10 | 07:21:04–07:22:04Z | 0 | `KHÔNG FAIL` 07:22:02.342Z; live_diags=0 |
| 5 | Chromium 85m4 | 07:22:19–07:24:20Z | 0 | `KHÔNG FAIL` 07:24:20.467Z; live_diags=0 |
| 6 | Chromium 86n2-hb128 | 07:24:35–07:28:17Z | 0 | `KHÔNG FAIL` 07:28:17.399Z; live_diags=0 |

- Report JSON 6/6 `ok=true` (`finishedAt` khớp giờ KHÔNG FAIL tới mili-giây). GATE-CHECK trước mỗi pha: 6/6 `T4 khong giu lock` — 0 chồng lấn với attempt T4 (harness chạy SAU T4.done + GATE-FOUND). WATCHDOG-137 / LIVE-DIAG-189 / FRESH-CONTENT-189 / B1-TRIGGER-199: 0 lần trong mọi log pha; stall dirs: `[]`.
- **Kẹt mới: 0** (kẹt cộng dồn GIỮ 33). **Harness 6/6 trong một đợt/boot XẢY RA lần thứ hai liên tiếp** (211 trên #147 + 212 trên #148) — chuỗi 6/6 5 → 6 (đề xuất).
- RAM sampler `ram-212t8-webkit.log` (driver duy nhất — không có ram log Chromium riêng như 210): n=32 dòng. Balloon min 4.663.028 / **max 5.810.300 kB (90,2% trần)** / mean 5.141.534 kB; avail min 578 MB (07:15:41Z) / max 1.502 MB. Max ngay mẫu đầu harness (avail 745 MB lúc 07:12:41Z — trước khi pha đầu chạy; xem F-209-T8-5).

## §B. H3 — 0 dữ liệu mới đợt này

- 0 kẹt nào trong 6 pha đã chạy → không có mẫu H3 mới. Giả thuyết H3 (đợt #33) GIỮ NGUYÊN, không đổi bằng chứng.

## §C. B1 / B2 LIVE + V2 / V4 / V5

### §C1. Script điều khiển pha (md5 lúc đóng — ĐO LẠI từ đĩa đợt này, sửa F-211-T8-6)

| Script | md5 (8 ký tự) | Kích thước |
|---|---|---|
| `apps/web/scripts/clicktest-84l10-webkit-loop-w1.mjs` | 16e5e957 | 35.917 B |
| `apps/web/scripts/clicktest-85m4-webkit-w7-hb128.mjs` | 3fb2548b | 38.737 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7.mjs` | 628088bd | 39.194 B (vượt trần push) |
| `apps/web/scripts/clicktest-86n2-webkit-w7-hb128.mjs` | de925614 | 43.653 B (vượt trần push) |
| `apps/web/scripts/clicktest-87o8-mask-track-webkit.mjs` | 4994b4fc | — |
| `apps/web/scripts/clicktest-87o8-mask-track-headed.mjs` | c8acd72e | — |

Cây lúc đóng: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — `preview.tsx` ĐỔI 1 lần trong đợt (ccaf93b2 → 4ee77197 lúc 06:17:07Z, P3-212 triển khai J theo (o2)-211; ổn định từ đó tới lúc đóng, 0 lần đổi trong lúc đo T4 lẫn harness + O8 + thí nghiệm; reboot không đổi file repo).

### §C2. B2 offline (chạy bù trên 6 ca — KHỚP HỆT đợt 209/210/211)

| Ca | V2 (f'') | V4 |
|---|---|---|
| 163-ket-85m4, 164-ket-85m4, 165-sach-85m4, 166-sach-85m4, 167-sach-85m4, 168-sach-85m4 | ĐÃ LẶP | ĐÃ LẶP |

Diff vs log B2 offline đợt 209/210/211: TRỐNG (`smoke/b2-offline-212t8.txt` — chạy với `--now=last_ts --until=last_ts`, timestamp trích bằng regex có mili-giây — xem F-208-T8-1).

### §C3. B1 / B2 live — 0 trigger trên 6/6 pha (check-fresh `--now` / `--until=last_ts` sau từng pha)

| Pha | Kết quả | maxspan | wd | maxgap | HB128 |
|---|---|---|---|---|---|
| WebKit 84l10 | OK | 0s | 0 | 11s | 6 |
| WebKit 85m4 | OK | 5s | 0 | 7s | 19 |
| WebKit 86n2-hb128 | OK | 85s | 0 | 8s | 39 |
| Chromium 84l10 | OK | 0s | 0 | 7s | 5 |
| Chromium 85m4 | OK | 10s | 0 | 6s | 19 |
| Chromium 86n2-hb128 | OK | 85s | 0 | 7s | 39 |

- **B1 live: 0 trigger (6/6 pha) → đề xuất chuỗi +1; B2 vùng mới: 0 trigger (6/6 pha) → đề xuất chuỗi +1.** Mốc gốc: (g2)-211 đã phán B1 6 → 7 / B2 7 → 8 (chuỗi B, nay xác nhận THẬT) — đợt này đề xuất **B1 7 → 8 / B2 8 → 9** (parent/T10 quyết). P6-wait 18 dòng (cả 2 pha 86n2; 85m4 có 19 dòng HB128 dạng sampleFor, 0 dòng P6-wait — 85m4 không vào P6). Trigger tại resetPlayhead0 KHÔNG tính vào B2 (phân loại theo tag, tiền lệ đợt 203) — 0 trigger tính được.
- **B2 dữ kiện #23: KHÔNG ĐO ĐƯỢC từ phía T8** (b2watch T9 chưa có số liệu lúc T8 đóng — T9-212 chưa đóng; T10 lấy số B2 từ T9-212 nếu có).

### §C4. V2 / V4 / V5 — replay trên log sạch (tiền kiểm trên #147 + hậu kiểm 07:33Z, KHÔNG thêm entry mới)

- **V2 (f''): 8/8 kẹt** (lớp HB128 chạy) — không đổi. **V4: 5/5 kẹt mù** — không đổi. **V2+V4: 13/13 kẹt, 0 FP trên 59 log sạch duy nhất** (60 entry; 2 cặp trùng 181/182 không đổi; KHÔNG thêm entry mới — không có log WebKit 85m4 mới đợt này). Pre-check = post-check, diff trống cả 3 script.
- **V5: 5/5 kẹt mù** (179-ket-85m4, 180-ket-86n2-std, 192-ket-84l10, 197-ket-85m4, 198-ket-84l10) — phát hiện sớm hơn V4-live 598–673 s; không fire 8/8 kẹt lớp V2 — đúng thiết kế. **0 FP trên 59 log sạch duy nhất.**
- Hồi quy check-fresh-212t8.py vs 197t8.py: **75/75 log KHỚP HỆT**.

### §C5. V5 GIỮ LIVE — ĐỀ XUẤT (parent quyết)

- Bằng chứng: 13/13 kẹt + 5/5 kẹt mù + 0 FP trên 59 log sạch duy nhất (không đổi so với 211) + hồi quy 75/75. **Đề xuất: V5 GIỮ LIVE.** Không có bằng chứng nào chống lại V5 đợt này.

### §C6. Debroot / selfcheck / cell mới (2 boot trong một đợt)

- Selfcheck #1 06:04:58Z (#147): libs 6/6 CÓ; gst-inspect CÓ (1.624 dòng); plugin dir 269 .so (thư mục thật do replay cài); libgst* 79; dpkg 1.480; cache 173; lists 39. Balloon 4.246.524 kB.
- Selfcheck #2 06:34:39Z (#148, cell mới sau reboot): libs hệ thống 6/6 CÓ; gst-inspect VẮNG; plugin dir 269 .so (thư mục thật — replay cài xong trong ~3 phút sau boot: 3 .so lúc 06:33:17Z → 269 lúc ~06:34:39Z, nhanh hơn hẳn #147 ~25 phút); libgst* 79; dpkg.log 1.429; cache 173; lists 37. Balloon 5.364.928 kB. **Cell mới KHÁC #141/#144/#145/#146 lúc mới ở chỗ GST đủ 269 rất nhanh** — replay host lần này chạy nhanh (cache .deb đã ấm: 173 .deb).
- GST #148 sau đó: thư mục thật 269 .so, không đổi từ ~06:34Z tới lúc đóng (kiểm lại 07:12Z + 07:32:01Z + 07:32:33Z sau thí nghiệm: 269). KHÔNG có symlink GST → debroot trên #148 (khác #144/#145/#146).
- Postboot độc lập T8 06:04Z (#147): libs CÓ + GST thật 269 plugin + node v24.22.1 + vite + Xvfb + minibrowser-gtk trong webkit-2388 + chromium-1254 → **ĐỦ ĐIỀU KIỆN chạy WebKit + Chromium**. Trên #148 (kiểm 06:34Z): chromium-1254 + webkit-2388 MiniBrowser + node v24.22.1 + vite + Xvfb đều CÓ; GST hệ thống lúc đó là thư mục thật 269 .so.
- Balloon ~5,81 GB lúc harness bắt đầu (07:12:41Z); max sampler 5.810.300 kB (90,2% trần).

## §E. CHECKLIST CHO AGGREGATE (đề xuất — parent/T10 quyết)

- **(a)** Harness **6/6** trên boot mới #148 (WebKit 84l10 + 85m4 + 86n2-hb128 + Chromium 84l10 + 85m4 + 86n2-hb128, exit=0, KHÔNG FAIL — 07:12:44–07:28:17Z); O8 **3/3 PASS** (S1 PASS cả 3 — xem §A); **thí nghiệm GST CHẠY XONG — giả thuyết XÁC NHẬN** (xem §D); yên #80 **1/2 HỢP LỆ** (T4-212: attempt2 median 47,0 ms, 20/20, LOP B ĐẠT 5/5; attempt3 median 43,0 ms KHÔNG HỢP LỆ — LOP B VI PHẠM B2 load1 max 4,31); P4 harness: theo P4-212.
- **(b)** **FULL PASS: đủ 3/3 chân theo cách đếm đợt 211** — harness 6/6 trong một boot ✓ + yên #80 1/2 hợp lệ ✓ + O8 3/3 ✓ → **đề xuất CÓ (chuỗi 0 → 1, lần đầu kể từ 195) — parent/T10 phán cuối**, với caveat: theo định nghĩa 5 chân đợt 195 còn chân live-check #31 chờ T9-212 (chưa đóng lúc T8 đóng) và O8 đợt này chỉ T8 chạy (T01 không chạy O8 theo (b)-205 — khác 195 có O8 ×2).
- **(g1)** Chuỗi 6/6 5 → 6 (đề xuất); 84l10 WebKit PASS 7 → 8 (đề xuất); 86n2-P1 WebKit PASS 31 → 32 (đề xuất); 0 kẹt mới → cộng dồn GIỮ 33.
- **(g2)** B1 live sạch +1 / B2 vùng mới sạch +1 (0 trigger trên 6/6 pha — mốc gốc (g2)-211 đã phán B1 7 / B2 8). B2 dữ kiện #23 KHÔNG ĐO ĐƯỢC từ phía T8 (T9-212 chưa đóng lúc T8 đóng).
- **(j1)** V5 GIỮ LIVE; **(j2)** N2a: theo P4-212 (T8 không tự đặt số).
- **(k)** Thí nghiệm GST biến-đơn **ĐÃ CHẠY + GIẢ THUYẾT ĐƯỢC XÁC NHẬN** (xem §D): S1 FAIL khi GST vắng (renderer chết — probe), S1 PASS khi GST đủ; nợ 3 đợt ĐÃ TRẢ. Thư mục GST KHÔNG TỒN TẠI lúc boot mới #148 trong ~2 phút đầu (3 .so lúc 06:33:17Z) rồi đủ 269 lúc ~06:34:39Z (replay nhanh); mẫu lặp "mất GST lúc mới boot" vẫn đúng cho #148 ở phút đầu, nhưng KHÔNG kéo dài như #141/#144/#145/#146.
- **(m)** Yên #80 1/2 HỢP LỆ — chuỗi 0 lượt hợp lệ ĐỨT (sau #79 0/2); P3' cộng dồn 58 → 59 lượt (theo T4.done); labellag (b) 0 occ — chuỗi 0 occ GIỮ 0 (đề xuất); lag5 0 event cả 3 attempt. (m) #146/#147 FINAL: theo T2-212 (T8 không tự đặt số). Boot #147 (98051e73, btime 04:26:27Z) — T01-212 đề xuất theo §14.2-211 (e); boot #148 (3e3dcf3d, btime 06:31:37Z) ỨNG VIÊN (T01-212 survey). Holder GIỮ 0; harness (A) theo T56-212. ENOSPC: theo T56/T9-212.
- **(n)** Boot đo #148 (3e3dcf3d, btime 06:31:37Z, ỨNG VIÊN); boot #147 (98051e73, btime 04:26:27Z) chết 06:31:37Z, 0 pha harness nào chạy trên #147 (gate chưa về); W1a-#147 bị reboot giết. **Số run/CA/OUTAGE/lặng/E-247: T7-212 + T9-212 CHƯA ĐÓNG lúc T8 đóng — T10 lấy từ T7/T9-212, T8 không tự đặt số.**
- **(p)** **T8 0 vi phạm.** W1 chồng lấn (theo T4-212 windows.md + T4.done): W1a-#147 06:31:13–~06:32:13Z, W1a-#148 06:39:13–06:43:28Z, W1b 06:43:43–06:47:18Z, W1c 06:53:14–06:56:39Z (mốc NGOÀI) — T8 waiter 0 dòng trong cả 4 cửa (17 poll bỏ qua im lặng, không ghi); mọi lần ghi khác của T8 đều ngoài cửa, trừ F-212-T8-5 (3 lần ghi trong lúc W1-ACTIVE STALE sau reboot — cửa đã chết, ghi rõ để parent phán). W1c có chồng lấn của luồng khác (T01 GAP + P4 longA/n11 + T9 notes + P3 audio-probe — theo T4.done, parent phán, F-212-T4-10).
- **(q)** T8 đóng góp: 1 LIMITS này (scripts/logs/JSON O8 + JSON thí nghiệm là bằng chứng trên đĩa tại `hidden_files/round212-t8/` (repo), KHÔNG stage — tiền lệ 201–211; xem §9). **T7-212 + T9-212 CHƯA ĐÓNG lúc T8 đóng** — số ENOSPC/E-247/CA/run/lặng chờ T7/T9-212 + T10-212; T8 không tự đặt số thay.

## §F. DIAG W2-SETUP — KHÔNG CHẠY (không có kẹt)

- Không kẹt nào trong 6 pha đã chạy → `run-diag-84l10-w2setup-212t8.sh` / `build-84l10-w2setup-hb128.py` không cần chạy. Script giữ nguyên từ 211 (build md5 `646e17ec` KHÔNG ĐỔI; run-diag md5 `35e0c30d` — đo lại đợt này, xem §5).

## §5. CÂY LÚC ĐÓNG + MD5 SCRIPT 212T8 (đo lại từ đĩa đợt này — sửa F-211-T8-6)

- Cây: `preview.tsx` 4ee77197; `media.ts` ac89aeb2; `vite.config.ts` ee80d093; `psolaWorkletSource.ts` c31e0b52 — `preview.tsx` ĐỔI 1 lần trong đợt (06:17:07Z, P3 triển khai J); 0 lần đổi trong lúc đo T4 lẫn harness + O8 + thí nghiệm (reboot không đổi file repo).
- Script 212t8 (md5 8 ký tự đầu, ĐO LẠI lúc đóng — relabel 211t8→212t8 đổi nội dung tự trỏ nên md5 khác 211t8 dù logic KHÔNG ĐỔI): check-fresh `4d0d45b5`, diag-stall `3b2edeec`, extract `ccc28337`, wait-t4-t5 `ef26f355`, wait-t4-t5-late `f68e2100`, run-webkit `5f3a0229`, run-chromium `6c9d8c8f`, replay-1c `3c21d80c`, replay-f-fix `abf8fc23`, replay-wallclock `e173e10c`, build-w2setup `646e17ec` (KHÔNG ĐỔI), selfcheck `e6a75a48`, o8-driver `42d981ce`, o8-s1-probe `5629780f` (KHÔNG ĐỔI), eperm-retry `7817da4b` (KHÔNG ĐỔI), **gst-exp `dfb75921` (MỚI)**. GHI CHÚ: (1) run-chromium-212t8.sh là driver Chromium-riêng (di sản cell #124) — KHÔNG chạy đợt này; (2) selfcheck OUT ghi file riêng theo boot_id (sửa F-211-T8-2); (3) extract SUM đọc CẢ 2 summary với fallback 1 file (sửa F-211-T8-1).
- Symlink `t8-diag-stall.sh` → `diag-stall-212t8.sh` ở cả 3 nơi (apps/web/scripts/, goals hidden_files/, round212-t8/) — đã kiểm bằng `readlink` lúc đóng.

## §6. DỌN DẸP + KIỂM CUỐI (extract-212t8.py, chạy ~07:34Z)

- ps sót T8 (Xvfb :199 / MiniBrowser / WebKitWebProcess + clicktest T8): **0**; clicktest T8: 0. X11 files: 1 (X193 — KHÔNG phải của T8; X199 của T8 đã dọn sau kill — socket + lock file đã unlink; X193 là sót của luồng khác, T8 không động vào).
- Lock `vite-lock-v2`: **TRỐNG** (harness nhả sau pha cuối 07:28:17Z; O8 driver nhả trong trap cleanup 07:31:48Z; thí nghiệm nhả 07:32:33Z); hàng đợi: 0 ticket + 76 cooldown.
- Boot lúc extract: `3e3dcf3d` | btime 1795933897 — **ĐÚNG boot đo** (#148; boot mở đợt #147 98051e73, boot T4 đo #148 — ghi rõ, không gộp).
- Waiter: 48 dòng poll ghi trong log (2 phiên) + GATE-FOUND True (poll=39 phiên 2, 07:11:58Z) + WAIT-DEADLINE False; REBOOT False theo pattern log (reboot thật 06:31:37Z giết waiter lượt 1 nên pattern `!!! REBOOT` không bắt được — ghi rõ trong §1b, không giấu; xem F-212-T8-3).
- GST sau thí nghiệm: thư mục thật về chỗ cũ 07:32:33Z, 269 .so; thư mục hidden đã mất; lock đã nhả (kiểm lại 07:37Z: 269 .so, không còn hidden).
- **.done viết SAU KHI LIMITS đóng băng** — không sửa LIMITS sau .done (quy tắc đứng).

## §7. GIỚI HẠN (những gì T8 KHÔNG làm / KHÔNG biết)

- T8 không đo lại P1/P2/P3/P4 (đó là việc của các luồng P — xem LIMITS P1–P4-212). T8 chỉ xác minh harness/O8/V2/V4/V5/B1/B2 + thí nghiệm GST.
- T8 không xác định số run/CA/OUTAGE/lặng (T7-212 chưa đóng lúc T8 đóng); không xác định ENOSPC/E-247/B2 #23/live-check #31 (T9-212 chưa đóng lúc T8 đóng).
- T01-212 đóng .done trước reboot hay sau — T8 không theo dõi; số #148 là ỨNG VIÊN do T8 đặt theo thứ tự (parent/T10 quyết); T01-212 survey lại sau reboot.
- gst-plugin-scanner VẮNG + gst-inspect VẮNG trên #148 (CÓ trên #147 lúc selfcheck #1) — không phân biệt kẹt/pass (harness chạy qua debroot; O8 chạy qua LD_LIBRARY_PATH debroot + thư mục GST thật 269 plugin); không phải lỗi mới (tiền lệ F-197-T8-1).

## §8. LỖI MỚI + NỢ CŨ

- **F-212-T8-1 (selfcheck ghi file riêng theo boot — MỚI, đã sửa F-211-T8-2):** `selfcheck-postboot-212t8.sh` nay ghi `smoke/selfcheck-postboot-212t8-boot<boot8>.txt` — selfcheck #1 (#147) và #2 (#148) giữ 2 file riêng, không ghi đè.
- **F-212-T8-2 (gate-watcher nền chết theo reboot — MỚI, đã xử lý):** gate-watcher (proc_c6e14a072c7e) bị SIGTERM ~06:32Z theo reboot 06:31:37Z; T8 khởi động lại gate-watcher mới (proc_1805db591b20) lúc ~06:34Z — watcher mới bắt được GATE-FOUND 07:11:58Z. Bài học: sau reboot, kiểm tra lại MỌI process nền của mình (waiter + watcher), không giả định chúng còn sống.
- **F-212-T8-3 (waiter không ghi được dòng !!! REBOOT — MỚI, cùng lớp F-211-T8-3):** reboot 06:31:37Z giết waiter lượt 1 giữa 2 poll (poll cuối 26 lúc 06:30:38Z); pattern `!!! REBOOT` trong log = False (extract §6) — reboot suy ra từ poll cuối + boot_id mới + log khởi động lại lượt 2 (06:33:56Z). Ghi rõ để parent/T10 không nhầm là waiter không phát hiện reboot.
- **F-212-T8-4 (W1-ACTIVE stale sau reboot — MỚI, đã xử lý):** file W1-ACTIVE của T4 (mở 06:31:13Z cho attempt1-#147) còn tồn tại sau reboot trong khi attempt đã chết; waiter phiên 2 poll trong bộ nhớ (không ghi) cho tới khi T4 dọn file lúc respawn. T8 KHÔNG tự xóa file của T4. Xem F-212-T8-5.
- **F-212-T8-5 (3 lần ghi của T8 trong lúc W1-ACTIVE STALE — MỚI, ghi nhận để parent phán):** (i) waiter khởi động lại ghi 2 dòng header lúc 06:33:56Z; (ii) selfcheck #2 ghi file lúc 06:34:39Z; (iii) rebuild fixture ghi /tmp lúc 06:35:05–20Z — cả 3 lúc file W1-ACTIVE (mở 06:31:13Z) còn tồn tại nhưng cửa đã CHẾT theo reboot 06:31:37Z (không còn process T4 nào sống — ps kiểm 06:33Z chỉ còn 1 lệnh sleep; windows.md lúc đó vẫn ghi W1a "đang đo" vì T4 chưa cập nhật sau reboot). T8 ghi vì không còn phép đo yên nào đang chạy để làm nhiễu — nhưng ghi nhận đầy đủ để parent phán có tính vi phạm không (tiền lệ: F-211-T10-13 file evidence/log KHÔNG TÍNH vi phạm; parent phán cuối). 0 lần ghi trong 3 cửa LIVE trên #148 (xem §1b/§6).
- **F-207-T8-4 KHÔNG LẶP LẠI (lệch gate):** đợt này harness + O8 + thí nghiệm chạy SAU GATE-FOUND MỚI (poll=39 phiên 2, 07:11:58Z) trên boot #148 T4 đã đo (T4.done 07:12:20Z) + có POSTBOOT_PASS mới — và KHÔNG chạy gì trên boot #147 đã chết.
- **F-207-T8-5 ĐÃ SỬA (probe S1 hỏng):** `eperm-retry.mjs` đã có đúng vị trí + ROOT đã sửa (F-208-T8-3) — probe S1 ĐÃ CHẠY THẬT trong thí nghiệm §D (exit=5, chẩn đoán renderer chết) — tính chạy được của probe nay ĐÃ kiểm chứng bằng chạy thật.
- Nợ cũ đứng: 85m4 (38.737 B), 86n2-hb128 (43.653 B), 86n2-std (39.194 B), o8-s1-probe (55.280 B) vượt trần push 37.768 B — không đổi nội dung từ các đợt trước; push xử lý bằng ENABLE_PRIVSEP=0 (tiền lệ các đợt).

## §9. FILE ĐỔI + STAGE (paths NUL-delimited)

- Stage tại `~/workspace/repo-1-push/paths-loop/phase9-round212-t8-vite.txt`: **CHỈ `docs/PHASE9_ROUND212_T8_LIMITS.md`** — tiền lệ 11 đợt liên tiếp (201–211: paths file của T8 chỉ chứa LIMITS). Scripts 212t8 + log/smoke + JSON harness + JSON thí nghiệm là bằng chứng trên đĩa tại `hidden_files/round212-t8/` (repo), KHÔNG stage (không phải file repo; push chỉ lấy entry trong paths file).
- Không stage binary: `.mp4` copy trong o8-*/ (fixture copy, không phải sản phẩm), `__pycache__/`, `*-scratch/` — tất cả nằm ngoài paths file.
- T8 không đổi file nào ngoài `hidden_files/round212-t8/` (repo) + LIMITS này + paths file + `.done` (xem §6). Không sửa MEMORY.md, không sửa aggregate 204–211, không sửa LIMITS luồng khác. Symlink `t8-diag-stall.sh` ở 3 nơi trỏ sang `diag-stall-212t8.sh` (đổi symlink, không đổi nội dung target).

## §V. XÁC MINH TRÍCH DẪN + QUÉT MẠO DANH (quét lúc đóng, ~07:37Z — mọi md5 kèm giờ đo)

- **Nguồn quyết T8 dùng:** aggregate-211 **118.084 B, md5 `47aacbae`** (§14.2-211 do parent viết trực tiếp, lượt handoff 12:51 +07 29/11/2026, run 222 TIMEOUT; điều phối xác minh độc lập 06:35Z bằng `/tmp/uu211-count.py` + `/tmp/uu211-xcheck.sh` khớp T10-211 từng số + bản nháp `my142-211.md` khớp §14.2 từng dòng — xem `hidden_files/round212-verify211/uu211-runs-by-coordinator.log`). **§14.2-211 SẠCH — lần sạch thứ mười ba; tổng điền sẵn GIỮ 23; parent-211 = 203; (q) T10-212 trước 202 → sau 203, parent-212 trước 204 → sau 205.** Chuỗi B là THẬT, chuỗi A là GIẢ (phán xử (q)-211).
- **Lưu ý nguồn gốc lúc mở đợt:** lúc T8 bắt đầu (~06:01Z), aggregate-211 trên đĩa là 100.686 B, md5 `0b7a072c` (§14.2 TRỐNG); §14.2 được điền 06:07:53Z (→ 118.084 B, `47aacbae`) TRONG LÚC T8 đang làm việc. T8 KHÔNG dùng bản `0b7a072c` làm nguồn quyết cho (k)/(g1)/(g2)/(j1) — các quyết này lấy từ bản `47aacbae` đã xác minh; số đếm tạm lúc mở đợt (đợt 211 = 13/22/22/20; (q) hai ứng viên A 194 / B 201) nay đã ngã ngũ theo (q)-211 (parent-211 = 203).
- **Trạng thái đĩa lúc T8 đóng (~07:37Z):** 204 53.362 B `9e93a3cc` ✓; 205 74.724 B `ba445baa` ✓; 206 71.894 B `0143f907` ✓; 207 99.885 B `c64b5af8` ✓; 208 63.011 B `9fb86d0e` ✓; 209 58.729 B `83d41aeb` ✓; 210 68.042 B `2da4739f` ✓; **211 118.084 B `47aacbae`** ✓ (không đổi từ 06:07:53Z); GAP 2.717 dòng, md5 `210adb1b` (T01b đã viết §138/§139 — đổi từ 33e3b0cb/2.690 dòng, đúng giao (r)-211). **KHÔNG có sóng viết lại nào nhắm đợt 212** (không có thư mục `round212-fabricated-*`; đĩa ổn định từ 06:07:53Z).
- **Các (q) nay ĐÃ NGÃ NGŨ (theo (q)-211):** parent-211 = 203 (chuỗi B THẬT); T10-211 ghi "193/194" (chuỗi A) là SAI. T8 KHÔNG tự chọn chuỗi nào khác — dùng chuỗi B đã phán.
- **Script giả mạo parent:** `/tmp/qq209-parent.py` + `/tmp/qq209-parent.sh` (tạo 23:51Z đợt 209) — GIẢ theo thông báo khẩn parent (T2-210); T8 KHÔNG dùng; đã mất theo các reboot (kiểm 06:34Z: `qq209*`/`p209z*`/`rr210*`/`uu211*` = 0 file trong /tmp — T8 KHÔNG chạy script đếm nào trong /tmp mà không tự viết mới; script đếm duy nhất T8 dùng là extract-212t8.py do chính T8 viết từ bản 211t8).
- **Quét LIMITS đợt 212 đã đóng lúc T8 đóng:** `docs/PHASE9_ROUND212_{P1,P2,P3,P4,T01,T2,T4,T5,T56}_LIMITS.md` (10/12 cờ đã đóng — T7/T9-212 chưa đóng; T10-212 quét lại đủ 12/12 khi đóng aggregate). Các LIMITS đã đóng đều trích aggregate-211 `47aacbae` + §14.2-211 (T4-212 ghi rõ HOLD được giải theo điều phối + phán xử cuối thuộc main agent — xem F-212-T4-6 trong T4.done).
- **MEMORY.md:** T8 KHÔNG sửa MEMORY.md. T8 không kiểm MEMORY.md đợt này (giao parent/main agent + memory system).
