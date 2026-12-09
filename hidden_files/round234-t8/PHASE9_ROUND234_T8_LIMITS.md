# PHASE9_ROUND234_T8_LIMITS.md — T8 đợt 234 (harness 6/6 + O8 + POSTBOOT #184 + kẹt live + 2 ứng viên vi phạm DECODE tự báo)

T8 đợt 234 — luồng HARNESS. Editing Core — Audio Mixer tiếp, đợt thứ 44 theo hướng mới.
Đợt 234 mở lượt cron 09:35 +07 05/12/2026 (run 266; T7-234 ghi id `7f614cad`) trên boot
**#184** (btime 1796439335 = 02:55:35Z, boot_id `e0c65b44-bbbb-402a-bce2-096e986f1bce` —
parent (f)-233 xác minh trực tiếp; T01-234 survey 12/12). Hạn cứng 12:35:51 +07 05/12/2026
(05:35:51Z). **KHÔNG reboot trong đợt** (boot #184 suốt đợt).
**POSTBOOT #184: PASS poll0 03:40:40Z** (315 B / `e005b257` — T56-234).
**HARNESS 6/6 ĐÃ CHẠY trên #184** (04:08:10–04:25:14Z, tất cả exit 0, KHÔNG FAIL — xem §5).
**O8 ĐÃ CHẠY: WebKit 21/21 ×2 + Chromium 21/21** (04:31:53–04:35:50Z — xem §5).

## §1. Verdict — HARNESS 6/6 CHẠY + O8 CHẠY 21/21 ×3 + 2 ỨNG VIÊN VI PHẠM DECODE TỰ BÁO

- **Harness 6/6: CHẠY HẾT.** WebKit 84l10/85m4/86n2-hb128 + Chromium 84l10/85m4/86n2-hb128
  đều exit 0, KHÔNG FAIL (xem §5): webkit 84l10 04:08:13–04:09:34Z; webkit 85m4
  04:09:49–04:12:45Z; webkit 86n2-hb128 04:13:01–04:17:14Z; chromium 84l10 04:17:29–
  04:18:40Z; chromium 85m4 04:18:56–04:21:07Z; chromium 86n2-hb128 04:21:22–04:25:14Z.
  live_diags=0 cả 6 pha (0 WATCHDOG-137, 0 lần gọi diag-stall live). ALL DONE 04:25:14Z,
  ec webkit 0/0/0, chromium 0/0/0. Đây là đợt thứ 2 liên tiếp harness chạy đủ 6/6
  (233: lần đầu từ 230; 234: lần thứ 2).
- **O8: CHẠY — 21/21 ×3.** WebKit attempt1 21/21 PASS exit 0 (04:31:55–04:33:19Z);
  WebKit attempt2 21/21 PASS exit 0 (04:33:19–04:34:52Z, xác nhận); Chromium đối chứng
  21/21 PASS exit 0 (04:34:52–04:35:50Z). O8 DONE 04:35:50Z (webkit1=0, webkit2=0,
  chromium=0). Lần đầu O8 chạy kể từ đợt 230 (231/232/233 KHÔNG CHẠY). Chuỗi O8
  **5/5 → 6/6 (đề xuất — parent phán)**.
- **Kẹt live: KHÔNG CÓ SỰ KIỆN MỚI.** Không pha nào kẹt, không trigger B1/B2,
  không diag-stall (xem §3): #38/#39 KHÔNG TÁI DIỄN (đề xuất chuỗi 1 → 2);
  #35 KHÔNG TÁI DIỄN (đề xuất 15 → 16); #36 KHÔNG TÁI DIỄN (đề xuất 5 → 6);
  E4 GIỮ 20; kẹt cộng dồn GIỮ 39; 84l10 1 → 2; 86n2-P1 1 → 2 (đề xuất — parent phán).
- **F-234-T8-1 + F-234-T8-2 (TỰ BÁO, xem §7):** harness webkit 85m4 + 86n2-hb128 ghi
  log/summary/RAM-sampler trong cửa DECODE b của P3 (04:10:52–04:15:06Z); O8 ghi log +
  report JSON trong cửa DECODE d của P3 (04:32:04–04:36:15Z). Cả hai driver đều khởi
  động trong khe sạch (gate PASS) nhưng KHÔNG kiểm lại marker giữa lúc chạy — nợ đứng
  từ 231 (§6 đợt 233), nay đã cắn thật. Parent/T10 phán — T8 KHÔNG tự miễn. Kết quả
  harness/O8 (exit 0, KHÔNG FAIL) không bị ảnh hưởng về mặt đo (xem §7), nhưng luật
  tính lần ghi trong cửa, không tính ảnh hưởng — T8 ghi rõ để parent phán.
- **FULL PASS đợt 234: KHÔNG** (yên #101 0/1 KHÔNG ĐẠT theo T4-234 — xem §9).
- **Gate harness — waiter GATE MET đúng hạn:** waiter T8 (pid 146117, bắt đầu
  03:38:35Z, deadline 04:45Z) GATE MET poll 30 lúc **04:07:36Z** (t4=1 postboot234=1);
  T4-234 `.done` 04:06:46Z; POSTBOOT #184 03:40:40Z. Harness khởi động 04:08:10Z sau
  gate-check PASS 04:08:05Z. Xem §2.

## §2. POSTBOOT + waiter — #184 PASS poll0; waiter 1 phiên, GATE MET 04:07:36Z

- **POSTBOOT #184: PASS poll0, mode replay-day-du (T56-234).** Cờ
  `hidden_files/round234-t56/POSTBOOT_PASS` 315 B / md5 `e005b257`, ghi 03:40:40Z,
  poll=0, boot e0c65b44, btime 02:55:35Z; dpkg 1.519 dòng; cache 175 .deb; lists 37;
  postboot check-only độc lập exit 0. Cờ cũ #183 giữ nguyên `POSTBOOT_PASS-c934e821`
  (324 B / `d27b4276` — KHỚP số T56-233). T8 xác minh trực tiếp nội dung cờ 03:45:07Z.
  Replay #184: CHẠY THẬT (sơ bộ — chính thức thuộc T5-234).
- **Waiter T8:** 1 phiên duy nhất (không reboot đợt này — khác 233 có 2 phiên).
  Pid 146117, bắt đầu 03:38:35Z, deadline 04:45Z, BOOT_PREFIX=e0c65b44 (lấy từ boot
  hiện tại theo F-229-T8-4). Poll 1–30 (03:38:35–04:07:36Z): postboot234 0 → 1 tại
  poll ~03:40:40Z (POSTBOOT #184 ghi xong); t4=0 suốt tới poll 30. **GATE MET poll 30
  04:07:36Z (t4=1 postboot234=1)** — exit 0. Log `smoke/wait-gate-234t8.log` ghi đủ
  poll + GATE MET (buffer giữ khi marker hiện, flush khi marker vắng — đúng thiết kế
  F-225-T8-9; xem §6 về cửa DECODE a).
- **T4-234 đóng:** LIMITS `docs/PHASE9_ROUND234_T4_LIMITS.md` 19.908 B, mtime
  04:07:43Z; `.done` `docs/PHASE9_ROUND234_T4_LIMITS.md.done` 0 B, mtime 04:06:46Z.
  **Ghi nhận (không phán): LIMITS mtime (04:07:43Z) SAU .done 57 s** — T4 có thể đã
  sửa LIMITS sau khi hạ `.done`; parent/T10 kiểm nếu cần. Verdict yên #101 0/1
  KHÔNG ĐẠT (3 attempt đều wedged, 0 lượt hợp lệ — xem §9).
- **Gate-check tay trước khi khởi động harness: PASS 04:08:05Z** (W1+DECODE vắng;
  boot hiện tại e0c65b44 #184, btime 1796439335).

## §3. Kẹt live — KHÔNG CÓ SỰ KIỆN MỚI (6/6 pha chạy sạch; #38/#39/#35/#36 không tái diễn)

- Harness 6/6 exit 0, KHÔNG FAIL pha nào; live_diags=0; 0 WATCHDOG-137;
  0 TRIGGER B1/B2; 0 diag-stall. T8 KHÔNG gán số kẹt mới, KHÔNG cộng dồn.
- **#38 (84l10/sampleFor E4/playhead 0.733, đợt 231):** webkit 84l10 chạy sạch —
  W1-lần3 PASS, W2 PASS (playhead cuối=29.967, tới cuối=true), E4 PASS (tới
  cuối=true, restartEndedVideo tại cuối=3 → sau 3 s=3). Playhead KHÔNG đóng
  băng ở 0.733. **KHÔNG TÁI DIỄN — đề xuất chuỗi 1 → 2** (parent phán).
- **#39 (86n2 P4-lần1 waitForPlaySync/playhead 0.233, đợt 231):** webkit
  86n2-hb128 chạy sạch — P4-lần1 PASS (đồng bộ sau 1,3 s, playhead=0.9),
  P4-lần2/3 PASS, P5 PASS (seek kẹt dài nhất 1 mẫu ~0,2 s), P6 KHÔNG-KẸT.
  Playhead KHÔNG đóng băng ở 0.233. **KHÔNG TÁI DIỄN — đề xuất chuỗi 1 → 2**
  (parent phán).
- **#35 (85m4 P3 waitForPlaySync kẹt ở 0.633):** webkit 85m4 chạy sạch —
  P4-lần1/2/3 PASS, P5 PASS (seek kẹt dài nhất 4 mẫu ~0,8 s, extraEvents=[]).
  **KHÔNG TÁI DIỄN — đề xuất 15 → 16** (parent phán).
- **#36 (84l10 kẹt ở W2-sampleFor lớp V2):** webkit 84l10 chạy sạch — W2 PASS.
  **KHÔNG TÁI DIỄN — đề xuất 5 → 6** (parent phán).
- **E4: GIỮ 20** — không sự kiện kẹt mới nào được V2/V4 bắt (cả 6 pha đều có
  E4/W2/P4/P5 PASS; chromium 84l10 E4 PASS: tới cuối=true, ended=true).
- **Kẹt cộng dồn: GIỮ 39** — không sự kiện mới.
- **84l10: 1 → 2 (đề xuất)** — chạy sạch exit 0 lần thứ 2 liên tiếp.
  **86n2-P1: 1 → 2 (đề xuất)** — chạy sạch exit 0 lần thứ 2 liên tiếp.

## §4. Reboot — KHÔNG CÓ trong đợt 234

- **Boot #184 sống suốt đợt** (btime 1796439335 = 02:55:35Z; boot_id
  `e0c65b44-bbbb-402a-bce2-096e986f1bce` — kiểm trực tiếp lúc mở 03:26Z, lúc
  khởi động harness 04:08:05Z, lúc khởi động O8 04:31:50Z — KHỚP cả 3 lần).
- Reboot #183 → #184 lúc 02:55:35Z xảy ra TRONG LÚC T10-233 đóng sổ (trước khi
  đợt 234 mở) — #183 sống 7.620 s, reboot không lên kế hoạch thứ 4 liên tiếp
  (parent (f)-233 đã xác minh trực tiếp). Đợt 234 là đợt đầu tiên kể từ 230
  KHÔNG có reboot giữa đợt.
- **REDO: ĐÃ ĐÓNG WONTFIX-by-design** (parent (f)-233 — F-226-T8-9 ĐÓNG).
  T56-234 KHÔNG live test, KHÔNG cài lại unit (đúng brief); kiểm tra nhất quán
  trên #184: unit file còn (md5 `63c77cea`) nhưng chuỗi runtime chết — ĐÚNG như
  nguyên nhân gốc đã chứng minh, KHÔNG có bằng chứng mới. T8 không tự kiểm REDO.
- **(m)/ENOSPC:** (m) #184 thô 43,015/43,101/43,147 ms (T7-234, cho T2-235);
  FINAL #183 thuộc T2-234. ENOSPC #184 thô 37 dòng @03:42:07Z (T56-234, FINAL
  thuộc T2-234/T9-234).

## §5. Công việc tiền-harness + harness + O8 trên #184

### Tiền-harness (03:28–04:07Z)

- **Relabel 233 → 234 (03:28:09Z, gate PASS):** copy 20 script sang
  `round234-t8/` cả hai cây (goals-tree + repo-1/hidden_files), sed 233→234 +
  boot #183 → #184 (UUID đầy đủ `e0c65b44-bbbb-402a-bce2-096e986f1bce` +
  btime 1796439335). Kiểm: 0 còn `233t8`/`round233`/`c934e821`/`1796431715`/
  `bcc1b226`/`1796427596` trong script; bash -n cả 20 file OK; hai cây khớp
  (diff -rq). Sửa chú thích stale giờ boot trong run-webkit/run-chromium
  (00:48:35Z → 02:55:35Z, 03:41:21Z, gate PASS). Waiter deadline mặc định
  07:30 → 04:45Z (hạn cứng đợt 05:35:51Z).
- **Test suite trên #184:** bootcheck **15/15** (03:41:42Z, 0 SKIP);
  waiter-glob **17/18 + 1 SKIP** (lần 1, W7 MARKER-HOLD 03:44:58Z — DECODE
  smoke mở 03:44:18Z; chạy lại **18/18** 03:53:24Z, 0 SKIP); fail-loud
  **29/29** (03:55:33Z, 0 SKIP). 0 FAIL.
- **Fixture rebuild (03:55:44Z, gate PASS 2/2):** rc=0, khớp đợt 125 —
  hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`;
  m4/n2 copy byte-identical h-30s; blend `f1e277f0` / `f4c35a6a`. (Fixture
  /tmp đã mất theo reboot #183→#184 — rebuild lại từ đầu trên #184.)
- **Selfcheck-postboot #184 (03:56:11Z):** CELL MỚI — lib hệ thống 6/6 THIẾU
  (libgstreamer/libEGL/libavif/libdw/libevdev/libevent đều THIẾU);
  gst-inspect-1.0 VẮNG; plugin dir .so 269 (debroot) / lib hệ thống 0;
  libgstreamer-1.0.so.0 THIẾU; gst-plugin-scanner VẮNG (F-192-T8-3 vẫn mở);
  dpkg.log 1.519 dòng; apt cache 175, lists 37; RAM avail 2.490 MB;
  balloon 3.857.628 kB; dmesg EPERM; journalctl -k không entry.
  **Debroot SỐNG:** `~/workspace/tmp-q6r3-debroot` còn đủ 348 lib + 269 plugin
  GST (kiểm 04:08:05Z) — đường WebKit-qua-DEBROOT (thiết kế F-197-T8-1)
  vẫn khả thi trên #184. Cả 5 probe script còn đủ trong repo.
- **Pre-check replay 4/4 ĐẠT trên #184** (03:56:45Z, với
  `PYTHONDONTWRITEBYTECODE=1` export TRƯỚC mọi import — xem §7):
  replay-1c C5.1 ĐẠT (kích hoạt đúng elapsed≈125s, 0 FP trên log sạch);
  replay-f-fix V2+V4 15/15, FP 0 — ĐẠT; replay-wallclock V5 ĐẠT;
  planb-b2-offline 8/8 (5 TRIGGER + 3 OK). **Không `__pycache__`**
  sau các lần chạy (kiểm 03:56:59Z).

### Harness 6/6 trên #184 (04:08:10–04:25:14Z)

- **Khởi động:** gate-check PASS 04:08:05Z (W1+DECODE vắng; boot #184);
  debroot 348 lib / 269 plugin; driver pid 172141 (nohup, log /tmp/
  run-webkit-234t8.out); Xvfb riêng :199 + tự kill khi xong.
- **Kết quả từng pha** (summary `smoke/run-webkit-summary.txt`, log từng pha
  trong `smoke/attempt1/`):
  | Pha | Thời gian (Z) | exit | live_diags | Kết quả |
  |---|---|---|---|---|
  | webkit 84l10 | 04:08:13–04:09:34 | 0 | 0 | W1 ×3/W2/E4 PASS, KHÔNG FAIL |
  | webkit 85m4 | 04:09:49–04:12:45 | 0 | 0 | P4 ×3/P5 PASS, KHÔNG FAIL |
  | webkit 86n2-hb128 | 04:13:01–04:17:14 | 0 | 0 | P4 ×3/P5/P6 PASS, KHÔNG FAIL |
  | chromium 84l10 | 04:17:29–04:18:40 | 0 | 0 | W1 ×3/W2/E4 PASS, KHÔNG FAIL |
  | chromium 85m4 | 04:18:56–04:21:07 | 0 | 0 | P4 ×3/P5 PASS, KHÔNG FAIL |
  | chromium 86n2-hb128 | 04:21:22–04:25:14 | 0 | 0 | P4 ×3/P5/P6 PASS, KHÔNG FAIL |
- **ALL DONE 04:25:14Z** (tổng 17m04s). Chi tiết playhead: webkit 84l10 W2
  playhead cuối=29.967 (tới cuối=true); webkit 85m4 P5 seek kẹt dài nhất 4 mẫu
  (~0,8 s); webkit 86n2 P5 seek kẹt dài nhất 1 mẫu (~0,2 s), P6 KHÔNG-KẸT;
  chromium 84l10 W2 playhead cuối=29.933; chromium 85m4/86n2 P5 seek kẹt dài
  nhất 0 mẫu. **Không pha nào timeout (exit 124), không WATCHDOG-137,
  không TRIGGER.**
- **CAVEAT (xem §7):** pha webkit 85m4 + 86n2-hb128 ghi log trong cửa DECODE b
  của P3 (04:10:52–04:15:06Z) — F-234-T8-1 tự báo. Kết quả các pha (exit 0,
  KHÔNG FAIL) không đổi; parent/T10 phán có tính vi phạm DECODE hay không.

### O8 trên #184 (04:31:53–04:35:50Z)

- **Khởi động lần 1: ABORT ĐÚNG 04:27:11Z** — gate-check FAIL lan1 (DECODE c
  của P3 mở 04:26:24Z); driver O8 KHÔNG chạy, 0 file ghi (xem §6).
- **Khởi động lần 2:** gate-check PASS 04:31:50Z (W1+DECODE vắng; boot #184);
  driver pid 190367; lock vite t8-round234 port 5560; Xvfb :189.
- **Kết quả** (log `o8-234t8.log`):
  | Lần chạy | Thời gian (Z) | exit | Kết quả |
  |---|---|---|---|
  | O8 WebKit attempt1 | 04:31:55–04:33:19 | 0 | **21/21 PASS**, 0 fail |
  | O8 WebKit attempt2 (xác nhận) | 04:33:19–04:34:52 | 0 | **21/21 PASS**, 0 fail |
  | O8 Chromium đối chứng | 04:34:52–04:35:50 | 0 | **21/21 PASS**, 0 fail |
- **O8 DONE 04:35:50Z** (webkit1=0, webkit2=0, chromium=0). S0–S7 đều PASS cả
  3 lần chạy (mask bám track Δx khớp kỳ vọng canvas; gợi ý O5 đúng trạng thái;
  E0 không lỗi JS). Probe S1 KHÔNG cần (attempt1 PASS — bỏ qua theo thiết kế
  driver). Report JSON giữ riêng: attempt1 10.359 B, attempt2 + Chromium
  (xem §13).
- **CAVEAT (xem §7):** O8 ghi log + report JSON trong cửa DECODE d của P3
  (04:32:04–04:36:15Z) — F-234-T8-2 tự báo. Kết quả O8 (21/21 ×3) không đổi;
  parent/T10 phán.

## §6. Marker per-block trong test suite + gate harness/O8 — hold đúng luật, 0 lần ghi trong cửa (trừ F-234-T8-1/F-234-T8-2, §7)

- **DECODE mở giữa test suite — hold đúng luật:** waiter-glob lần 1:
  W0–W6 PASS (kiểm marker trước mỗi khối; khối W6 kiểm ~03:44:0x, TRƯỚC khi
  DECODE smoke mở 03:44:18Z — xem §7); W7 SKIP (MARKER-HOLD 03:44:58Z,
  DECODE goals-tree hiện). 0 FAIL; 0 lần ghi trong cửa ở lần 1. Chạy lại
  trong khe sạch sau đó thì đủ 18/18 (03:53:24Z).
- **O8 khởi động lần 1 — abort đúng luật:** gate-check FAIL 04:27:11Z
  (DECODE c mở 04:26:24Z) → driver KHÔNG chạy, 0 file ghi. Khởi động lại
  trong khe sạch 04:31:50Z (gate PASS).
- **Guard abort-on-HIEN:** sau F-233-T8-1 (§7 đợt 233), mọi exec ghi của T8
  đều kiểm gate trước + abort khi HIEN — đã abort đúng: (i) gate-check
  03:28:32Z FAIL lan2 (W1 mở 03:28:29Z — T4 attempt1) → KHÔNG sửa deadline
  waiter lúc đó (sửa lại sau 03:41:21Z trong khe sạch); (ii) gate-check
  04:27:11Z FAIL (DECODE c) → KHÔNG chạy O8; (iii) mọi lần relabel/sửa
  driver/test suite/fixture/replay đều có gate-check đầu exec, PASS mới ghi.
  Mọi exec ghi dùng `set -e` + `&&` cho toàn bộ xâu lệnh, không dùng `;`
  giữa các bước có ghi file (bài học F-233-T8-1); `PYTHONDONTWRITEBYTECODE=1`
  export TRƯỚC mọi import python.
- **Chưa làm (đề xuất, giữ từ 231 — NAY ĐÃ CẮN THẬT, xem §7):** kiểm marker
  trước mỗi pha trong driver harness + trước mỗi lần chạy O8 (trước mỗi lần
  launch pha, kiểm 1 lần; nếu marker hiện thì log MARKER-HOLD và chờ).
  Lý do chưa làm các đợt trước: thay đổi hành vi harness giữa đợt sẽ phá
  tính so sánh được với 230/231/232/233; chờ parent/T10 quyết. Đợt 234:
  harness 2 pha + O8 đã ghi trong cửa DECODE vì không có kiểm này — T8 ĐỀ
  XUẤT parent quyết triển khai kiểm marker theo pha từ 235 (kể cả khi phải
  chấp nhận pha chạy lệch giờ so với các đợt trước).

## §7. F-234-T8-1 + F-234-T8-2 — ỨNG VIÊN VI PHẠM DECODE (tự báo; parent/T10 phán; KHÔNG tự miễn)

### Cửa DECODE đợt 234 (marker goals-tree; P3-234 chạm/gỡ marker ở đầu/cuối mỗi pass)

| # | Pass P3 | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|---|
| smoke | smoke | 03:44:18.939 | 03:47:16 | mtime marker 03:44:18.939Z; T8 phát hiện HIEN 03:44:58Z |
| long | long | 03:47:16 | 03:52:23 | T4: VANG 03:52:31Z; có thể có khe <1 s lúc 03:47:16 |
| a | normal-a | 03:59:40 | 04:03:35 | launch probe 03:59:40, exit=0 04:03:35 |
| b | normal-b | 04:10:52 | 04:15:06 | launch probe 04:10:52, exit=0 04:15:06 |
| c | normal-c | 04:26:24 | 04:30:17 | launch probe 04:26:24, exit=0 04:30:17 |
| d | normal-d | 04:32:04 | 04:36:15 | launch probe 04:32:04, exit=0 04:36:15 |

### F-234-T8-1 — harness webkit 85m4 + 86n2-hb128 ghi trong cửa DECODE b

- **Cửa DECODE b: mở 04:10:52Z** (P3 launch probe normal-b) — **đóng 04:15:06Z**
  (probe exit=0). Harness khởi động 04:08:10Z trong khe sạch (gate PASS
  04:08:05Z); cửa b mở 2m47s SAU khi harness đã chạy; driver KHÔNG kiểm lại
  marker theo pha (nợ đứng §6).
- **Lần ghi của T8 TRONG cửa b (chắc chắn theo timestamp trong file):**
  - `smoke/ram-234t8-webkit.log`: 8 dòng sampler 04:11:10–04:14:41Z.
  - `smoke/run-webkit-85m4.log`: nhiều dòng 04:11:00–04:12:45Z (HB128
    sampleFor/P3/P4; mtime file 04:12:40Z — trong cửa).
  - `smoke/run-webkit-86n2-hb128.log`: nhiều dòng 04:13:04–04:15:06Z
    (vite sẵn sàng, setup, P1).
  - `smoke/run-webkit-summary.txt`: các dòng tee-append 04:11:00–04:15:0xZ
    (HB128 + P3 PASS + P4-lần1).
  - Lock vite: release 85m4 ~04:12:45Z (trong cửa) + acquire 86n2 04:13:01Z
    (trong cửa) — ghi file queue của lock chung.
  - Pha webkit 84l10 (04:08:13–04:09:34Z) SẠCH (trước khi cửa mở); 3 pha
    Chromium (04:17:29–04:25:14Z) SẠCH (sau khi cửa đóng, trước cửa c 04:26:24Z).
- **Nguyên nhân gốc (lỗi thiết kế đứng của T8 — khác F-233-T8-1 ở điểm này):**
  driver harness chỉ kiểm gate 1 lần lúc khởi động; không kiểm lại trước mỗi
  pha. Cửa DECODE b mở giữa lúc harness đang chạy 2 pha; driver cứ thế ghi
  log liên tục. Đây đúng là kịch bản nợ (j)-229/§6-233 đã cảnh báo ("kiểm
  marker trước mỗi pha trong driver... chờ parent/T10 quyết") — parent chưa
  quyết triển khai, và đợt này nó cắn thật.
- **Phạm vi ảnh hưởng:** chỉ file log/summary/lock-queue của chính T8
  (cây repo-1); không chạm probe/vite/media/JSON của P3; không chia sẻ trạng
  thái với pass DECODE của P3 (probe audio-probe của P3 chạy vite riêng, port
  riêng, file riêng); không làm thay đổi verdict DECODE của P3. Kết quả
  harness (exit 0 cả 6 pha, KHÔNG FAIL) là quan sát pass/fail trên browser
  thật, không phải phép đo bị nhiễu bởi cửa DECODE — T8 KHÔNG chạy lại
  harness (chạy lại 17 phút sẽ lệch giờ đóng cờ + phá tính so sánh; parent
  quyết có cần chạy lại hay không).
- **Phán xét thuộc parent/T10** (theo (j)-230: mỗi vi phạm +1; chuỗi DECODE
  đợt 234 chờ phán — nếu F-234-T8-1 tính thì chuỗi DECODE 22 → 23 (trước
  F-234-T8-2); T8 KHÔNG tự chọn. Lưu ý: file ghi KHÔNG phải log thực thi của
  gate (khác F-232-T2-1) — là log/summary harness thật, không nằm trong diện
  miễn trừ đó.

### F-234-T8-2 — O8 ghi trong cửa DECODE d

- **Cửa DECODE d: mở 04:32:04Z** (P3 launch probe normal-d) — **đóng 04:36:15Z**
  (probe exit=0). O8 khởi động lần 2 04:31:53Z trong khe sạch (gate PASS
  04:31:50Z; cửa c đã đóng 04:30:17Z); cửa d mở 14 s SAU khi O8 đã chạy;
  driver O8 KHÔNG kiểm lại marker giữa lúc chạy (cùng nợ đứng §6).
- **Lần ghi của T8 TRONG cửa d (chắc chắn theo timestamp trong file):**
  `o8-234t8.log`: 115 dòng timestamp 04:32:04–04:35:50Z (S0–S7 + E0 +
  KẾT QUẢ; mtime file 04:35:50Z — trong cửa); report JSON
  `o8-webkit/o8w-clicktest-report-attempt2.json` + `o8-chromium/o8-clicktest-report-chromium.json`
  ghi trong cửa (xem §13); lock vite release 04:35:50Z (trong cửa).
  Phần O8 trước 04:32:04Z (S0–S1 attempt1, ~11 s đầu) SẠCH.
- **Nguyên nhân gốc:** cùng họ F-234-T8-1 — driver O8 chỉ kiểm gate 1 lần lúc
  khởi động (gồm BOOT-CHECK + chờ T4 nhả lock), không kiểm lại marker giữa
  lúc chạy 3 lần O8. Lần khởi động 1 đã abort đúng khi gate FAIL (04:27:11Z)
  — chứng tỏ kiểm đầu exec hoạt động; thiếu là kiểm GIỮA lúc chạy.
- **Phạm vi ảnh hưởng:** như F-234-T8-1 — chỉ file của chính T8; không chạm
  P3; không đổi verdict DECODE của P3; kết quả O8 (21/21 ×3) là quan sát
  pass/fail trên browser thật. T8 KHÔNG chạy lại O8.
- **Phán xét thuộc parent/T10** — nếu F-234-T8-2 tính thì chuỗi DECODE
  22 → 24 (sau F-234-T8-1); T8 KHÔNG tự chọn. T8 đề xuất parent quyết TRIỂN
  KHAI kiểm marker theo pha/lần chạy từ 235 (xem §6).

### Ghi nhận thêm — W6 waiter-glob lần 1 (không phải vi phạm; ghi rõ để parent kiểm)

- Khối W6 lần 1: marker_gate PASS (kiểm ~03:44:0x, TRƯỚC khi DECODE smoke mở
  03:44:18Z); setup fake + poll-1 của waiter ghi file fake trong /tmp TRƯỚC
  03:44:18Z (sạch); poll-2 (~60 s sau, lúc DECODE đã mở) KHÔNG ghi file —
  `marker_present` chặn flush, buffer chỉ in ra stdout (đúng thiết kế
  F-225-T8-9; bằng chứng: W6 PASS + W7 MARKER-HOLD 03:44:58Z trong cùng lần
  chạy; exec dài 125,491 s khớp cấu trúc 2 lần sleep 60 s của W3/W6).
  Caveat: thư mục fake /tmp của lần 1 đã bị lần chạy lại 03:53:24Z ghi đè
  (setup_fake dùng đường cố định) nên không còn mtime lần 1 để đối chiếu —
  T8 ghi rõ, parent kiểm theo stdout đã trích ở trên nếu cần.
- **W1: 0 lần ghi của T8 trong bất kỳ cửa W1 nào** (relabel 03:28:09Z trước
  khi W1a mở 03:28:29Z 20 s; sửa comment 03:41:21Z sau khi W1 đóng — gate
  PASS 2/2 lúc đó; test suite/fixture/replay/harness/O8 đều ngoài cửa W1).
- **DECODE a (03:59:40–04:03:35Z) và c (04:26:24–04:30:17Z): 0 lần ghi của T8**
  (waiter chỉ buffer, không flush khi marker hiện — xem §6; O8 lần 1 abort
  đúng trong cửa c).

## §8. Các cửa W1/DECODE đợt 234 (quan sát của T8 + đối chiếu)

### Cửa W1 (T4-234; T8 chỉ quan sát marker + ghi nhận, không phán thay)

| # | Boot | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|---|
| W1a (attempt1) | #184 | 03:28:29 | 03:31:11 | T4 attempt1 exit 2 (14/20, wedged); T8: 0 ghi |
| W1b (attempt2) | #184 | ~03:31 | ~03:35:27 | T4 attempt2 exit 3 (2/20, wedged); T8: 0 ghi |
| W1c (attempt3) | #184 | 03:35:37 | ~03:41:04 | T4 attempt3 exit 3 (3/20, wedged); T8 kiểm VANG 03:41:04Z (T01 ghi ~03:42Z — ước lượng; gate-check PASS 03:41:21Z của T8 là bằng chứng trực tiếp marker vắng lúc đó) |

- T8: 0 lần ghi trong bất kỳ cửa W1 nào đợt này.

### Cửa DECODE (marker goals-tree; nhãn pass thuộc P3-234 — T8 chỉ quan sát marker + log P3)

| # | Boot | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|---|
| smoke | #184 | 03:44:18.939 | 03:47:16 | mtime marker; T8 phát hiện HIEN 03:44:58Z (W7 SKIP) |
| long | #184 | 03:47:16 | 03:52:23 | VANG 03:53:12Z (T8 kiểm); có thể khe <1 s lúc 03:47:16 |
| a | #184 | 03:59:40 | 04:03:35 | launch/exit probe normal-a; T8: waiter buffer, 0 ghi |
| b | #184 | 04:10:52 | 04:15:06 | launch/exit probe normal-b; **F-234-T8-1 (§7)** |
| c | #184 | 04:26:24 | 04:30:17 | launch/exit probe normal-c; T8: O8 abort đúng, 0 ghi |
| d | #184 | 04:32:04 | 04:36:15 | launch/exit probe normal-d; **F-234-T8-2 (§7)** |

- Trong lúc T8 chạy test suite/fixture/replay sạch trên #184 (03:53:24–
  03:57:0xZ) không có cửa DECODE nào mở (cửa long đóng 03:52:23Z; cửa a mở
  03:59:40Z).
- **Lật aggregate:** không quan sát được sóng lật nào trong đợt 234
  (aggregate-233 66.301 B / `8eb3ae5a` ổn định từ lúc T8 mở cờ 03:26Z tới
  lúc kiểm 04:43Z).

## §9. Đối chiếu các luồng khác (chỉ đọc — T8 không phán thay; SỐ ĐỢT 234)

- **T01-234** (LIMITS + .done): GAP §162 append 03:44:12Z; survey #184
  **12/12 nguồn khớp**; reboot #183→#184 02:55:35Z (trong lúc T10-233 đóng);
  GAP post-§162 1.642.604 B / `f4df7479`.
- **T56-234** (LIMITS + .done): watcher-234 pid 148234 (START 03:40:40Z);
  POSTBOOT #184 PASS poll0 (315 B / `e005b257`); **REDO: F-226-T8-9 ĐÃ ĐÓNG
  WONTFIX** (không live test); prune 105 queue 59 → 57, tồn đọng 30 → 28;
  STALE GIỮ 15; ENOSPC #184 thô 37 dòng @03:42:07Z.
- **T5-234** (LIMITS + .done): REPLAY #183 — **REPAIR (KHÔNG HOÀN CHỈNH),
  120/172** — mẫu MỚI (đủ dữ kiện để parent chốt CHÍNH THỨC); chuỗi repair
  11 → 12 (đề xuất); pin #183 đối chiếu (xem T5-234); fold byte-identical
  với 233.
- **P1-234** (LIMITS + .done): **E23 ĐẠT** (ducking × attack/release, tiêu
  chí sửa sau lần chạy 1); họ ducking HOÀN CHỈNH 4 trục thực đo; fix [ddk]
  GIẢM RÕ RỆT nhưng chưa về 0; solo 7-track; render.js đổi
  `2664d822` → `ae312256` (03:41:41Z).
- **P2-234** (LIMITS, chưa .done lúc T8 viết): **tone 0/56 SẠCH (chuỗi
  4 → 5)**; vid 0/28, max 0,041670 dB; ramp KHÔNG tái diễn (đợt sạch thứ 5
  cho cửa sổ đầu); **F-234-P2-1 TỰ BÁO** (ghi setup trong W1 #1 — đã xóa +
  tạo lại sạch); **F-234-P2-2 TỰ BÁO** (DECODE #1 mở giữa pan-b — chạy lại
  sạch, số chồng lấn không tính); đồng hồ media 0,57–1,00× —
  F-227-P2-2 GIỮ MỞ; DECODE #1 03:44:18–~03:52:59Z, #2 03:59:40–~04:03:37Z
  (khớp quan sát của T8, §8).
- **T4-234** (LIMITS + .done): **yên #101 0/1 KHÔNG ĐẠT** (attempt1 exit 2
  14/20 wedged; attempt2 exit 3 2/20; attempt3 exit 3 3/20 — hết ngân sách
  3 attempt); chuỗi 0-valid 0 → 1 (đề xuất); P3' GIỮ 64; sổ đề xuất 178/181,
  occ 261/280, CHƯA THĂNG CẤP; labellag (b) + lag5 chuỗi 0 GIỮ 0;
  **F-234-T4-10 TỰ BÁO** (5 file trong cửa DECODE smoke/long — đề xuất
  parent phán VI PHẠM).
- **T7-234** (LIMITS + .done): **CA #65 KHÔNG TÍNH (đề xuất)**; OUTAGE MỚI
  KHÔNG (gap max 1.799,996 s); SUCCEEDED chain 3 → 4; họ CA GIỮ 52 =
  28S/16T/8F; (m) #184 thô 43,015/43,101/43,147 ms (cho T2-235); slot-lành
  KHÔNG LÀNH (chuỗi 0 → 0).
- **P3-234** (chưa nộp LIMITS lúc T8 viết — driver log đọc trực tiếp):
  driver-234 chạy 03:47:16–04:36:15Z; smoke/long/a/b/c/d att1 exit=0
  (long 03:52:23, a 04:03:35, b 04:15:06, c 04:30:17, d 04:36:15Z).
  Số J live/J15/N11b/playFalse/RMS/sampler/flush/drift chờ LIMITS P3-234
  (T8 KHÔNG dùng số 233 cho các mục này).
- **P4-234 / T2-234 / T9-234:** chưa nộp LIMITS lúc T8 viết (04:43Z).
  Số harness P4/N11b/(m)/ENOSPC/pin chờ các luồng này (T8 KHÔNG dùng số
  233 cho các mục này).

### Ứng viên vi phạm W1/DECODE đợt 234 (parent/T10 phán — T8 tổng hợp, không phán thay)

| # | Ứng viên | Bằng chứng | T8 ghi nhận |
|---|---|---|---|
| 1 | **F-234-T8-1** (T8 TỰ BÁO, §7) | Harness webkit 85m4 + 86n2 ghi log/summary/RAM trong cửa DECODE b (04:10:52–04:15:06Z) | Parent/T10 phán có tính vi phạm DECODE hay không |
| 2 | **F-234-T8-2** (T8 TỰ BÁO, §7) | O8 ghi log + report JSON trong cửa DECODE d (04:32:04–04:36:15Z) | Parent/T10 phán có tính vi phạm DECODE hay không |
| 3 | **F-234-T4-10** (T4 TỰ BÁO) | 5 file T4 ghi 03:44:42–03:44:54Z trong cửa DECODE smoke/long; T4 đề xuất VI PHẠM | Parent/T10 phán (chuỗi DECODE đang 22) |
| 4 | **F-234-P2-2** (P2 TỰ BÁO) | DECODE #1 mở giữa pan-b; P2 chạy lại sạch, số chồng lấn không tính | Parent/T10 phán |
| 5 | **F-234-P2-1** (P2 TỰ BÁO) | Ghi setup trong W1 #1; đã xóa + tạo lại sạch, 0 file còn mtime trong cửa | Parent/T10 phán |
| — | W1 đợt 234 | T8: 0 lần ghi trong W1a/b/c | Chờ quét toàn đợt của parent/T10 |

- **Chuỗi DECODE (mốc 22 theo (h)-233 — parent quyết):** 22 (không tính
  F-234-T8-1/F-234-T8-2/F-234-T4-10/F-234-P2-2) / 23 / 24 / 25 / 26 tùy
  phán từng ứng viên — T8 KHÔNG tự chọn. Chuỗi W1 (mốc 0 theo (i)-233):
  0 (T8: 0 vi phạm) / 1 (nếu F-234-P2-1 tính) — parent quyết theo quét
  toàn đợt.

## §10. Chuỗi (đầu vào parent §14.2-233 (a)–(s); đề xuất — parent phán; SỐ ĐỢT 234)

| Chuỗi | 233 → 234 | Ghi chú |
|---|---|---|
| 6/6 harness | 1 → **2** (đề xuất) | Chạy đủ 6/6 lần thứ 2 liên tiếp (233: lần đầu từ 230) |
| 84l10 | 1 → **2** (đề xuất) | Chạy sạch exit 0, không kẹt |
| 86n2-P1 | 1 → **2** (đề xuất) | Chạy sạch exit 0, không kẹt |
| E4 | 20 GIỮ 20 | Không sự kiện kẹt mới |
| #35 không-tái-diễn | 15 → **16** (đề xuất) | 85m4 chạy sạch, không tái diễn |
| #36 không-tái-diễn | 5 → **6** (đề xuất) | 84l10 W2 chạy sạch, không tái diễn |
| #38 không-tái-diễn | 1 → **2** (đề xuất) | 84l10 chạy sạch, không tái diễn |
| #39 không-tái-diễn | 1 → **2** (đề xuất) | 86n2 chạy sạch, không tái diễn |
| Kẹt cộng dồn | 39 GIỮ 39 | Không sự kiện mới |
| O8 | 5/5 → **6/6** (đề xuất) | O8 chạy lại: WebKit 21/21 ×2 + Chromium 21/21 |
| B1/B2 | 0 GIỮ 0 | Không trigger nào nổ đợt này |
| V5 LIVE | 15/15 GIỮ | Không đo riêng; harness chạy V5 live, 0 TRIGGER — không chứng minh được miss |
| W1 | 0 → **0 / 1** | Tùy phán F-234-P2-1 (T8: 0 vi phạm) |
| DECODE | 22 → **22 / 23 / 24 / 25 / 26** | Tùy phán F-234-T8-1, F-234-T8-2, F-234-T4-10, F-234-P2-2 (§9) |
| Yên (0-valid) | 0 → **1** (đề xuất, T4-234) | Yên #101 0/1 KHÔNG ĐẠT (0 lượt hợp lệ) |
| P3' | 64 GIỮ 64 | T4-234 không báo đổi |
| N11b | n=35, median 2,588 s (ĐỔI, chuỗi 6), ĐẠT 32/35 (mốc 233) → **chờ P3-234/P4-234** | T8 KHÔNG dùng số 233 làm số 234 |
| H3 | ĐÓNG sau 231 | Live GIỮ J15 ở 15 s |
| Sampler v2 | TẮT (233) → **chờ P3-234** | T8 không đo |
| playFalse pha 1 / pha 2 | 1 / 1 (233, tái diễn lần 3) → **chờ P3-234** | T8 không đo |
| POSTBOOT | #184 CÓ (03:40:40Z, poll0) | #183 đã chết 02:55:35Z |
| Boot | #183 (00:48:35–02:55:35Z, sống 7.620 s) → **#184 (02:55:35Z–nay, KHÔNG reboot trong đợt)** | Boot #184 suốt đợt |
| (m) | FINAL #180 = 1; n 90/105 (mốc 233) → **FINAL #183 thuộc T2-234** | (m) #184 thô 43,015/43,101/43,147 ms (T7-234) |
| ENOSPC | 84 → **chờ T2-234/T9-234** | #184 thô 37 dòng @03:42:07Z (T56-234, prefreeze) |
| CA | #64 TÍNH (233) | #65 KHÔNG TÍNH (đề xuất, T7-234) |

## §11. Tự kiểm (mọi lần ghi của T8-234 + gate lúc ghi)

| # | Thời gian (Z) | Ghi | Gate lúc ghi | Kết quả |
|---|---|---|---|---|
| 1 | 03:28:09 | Copy + relabel 20 script 233→234 (2 cây) | PASS 03:28:09Z (6/6 đường vắng) | OK (W1a mở 03:28:29Z, sau khi ghi 20 s) |
| 2 | 03:41:21 | Sửa chú thích giờ boot + deadline waiter 07:30→04:45 (2 cây) | PASS 03:41:21Z | OK (W1 đóng ~03:41:04Z; DECODE mở 03:44:18Z) |
| 3 | 03:41:42 | Test suite: bootcheck 15/15 | PASS 03:41:42Z | OK |
| 4 | 03:42:57 | Test suite: waiter-glob lần 1 — 17/18 + 1 SKIP (W7 MARKER-HOLD 03:44:58Z) | PASS lúc bắt đầu; DECODE mở 03:44:18Z giữa lúc chạy → W7 hold đúng luật | OK (0 FAIL, 0 ghi trong cửa — xem §7 về W6) |
| 5 | 03:53:24 | Test suite chạy lại: waiter-glob 18/18 | PASS 03:53:24Z | OK |
| 6 | 03:55:33 | Test suite: fail-loud 29/29 | PASS 03:55:33Z | OK |
| 7 | 03:55:44 | Fixture rebuild (khớp đợt 125) | PASS 03:55:44Z | OK |
| 8 | 03:56:11 | Selfcheck-postboot #184 | PASS 03:56:11Z | OK |
| 9 | 03:56:45 | Pre-check replay 4/4 ĐẠT (PYTHONDONTWRITEBYTECODE=1 export trước) | PASS 03:56:45Z | OK (không `__pycache__`) |
| 10 | 03:38:35–04:07:36 | Waiter poll 1–30, GATE MET 04:07:36Z | Buffer giữ khi marker hiện, flush khi vắng (F-225-T8-9) | OK (0 ghi trong cửa DECODE a/c) |
| 11 | 04:08:05 | Gate-check harness + khởi động driver (pid 172141) | PASS 04:08:05Z | OK lúc khởi động; xem #12 |
| 12 | 04:08:10–04:25:14 | Harness 6/6 chạy (summary + log từng pha trong `smoke/`) | Khởi động trong khe sạch; không kiểm marker theo từng pha (nợ §6) | **F-234-T8-1 — 85m4/86n2 ghi trong cửa DECODE b (§7)** |
| 13 | 04:27:11 | Khởi động O8 lần 1 — ABORT | **FAIL lan1 (DECODE c mở 04:26:24Z)** | OK (0 ghi — abort đúng) |
| 14 | 04:31:50 | Gate-check O8 + khởi động driver lần 2 (pid 190367) | PASS 04:31:50Z | OK lúc khởi động; xem #15 |
| 15 | 04:31:53–04:35:50 | O8 chạy (log + report JSON) | Khởi động trong khe sạch; không kiểm marker giữa lúc chạy (nợ §6) | **F-234-T8-2 — O8 ghi trong cửa DECODE d (§7)** |
| 16 | sau O8 | LIMITS này | Kiểm marker lại ngay trước khi ghi (gate PASS 04:43:00Z) | Xem §14 |

- **W1: 0 lần ghi của T8 trong bất kỳ cửa W1 nào** (W1a/b/c: 0 ghi).
- **DECODE: 2 nhóm lần ghi của T8 trong cửa DECODE** (F-234-T8-1 cửa b,
  F-234-T8-2 cửa d — §7); 0 lần ghi khác trong bất kỳ cửa DECODE nào
  (smoke/long/a/c: 0 ghi).
- Log waiter (poll 1–30 — chỉ ghi log khi marker vắng, giữ buffer khi marker
  hiện) — không ghi file trong cửa, đúng thiết kế F-229-T8-4/F-225-T8-9.

## §12. Nguồn quyết + (q) + cờ đã nộp

- **Nguồn quyết:** aggregate-233 **66.301 B / md5 `8eb3ae5a…`**
  (`docs/PHASE9_ROUND233_LIMITS.md` — T8 đọc lúc mở cờ ~03:26Z:
  §14.2 header "(parent viết trực tiếp, lượt cron 09:35 +07 05/12/2026;
  §14.2 TRỐNG khi parent đọc — đợt sạch thứ 25; tổng điền sẵn GIỮ 32.)";
  (a) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG, 12/12 cờ + T10
  = 13th, ĐỢT SẠCH THỨ 25; 19 bullet (a)–(s)). Không sóng lật nào trong đợt
  234 (aggregate-233 ổn định 03:26–04:43Z).
- **GAP: 1.629.562 B + §161 pre-§162** (md5 `e98f8beb`, 2.985 dòng — T01-234
  kiểm lúc mở); **1.642.604 B + §162 post-append** (md5 `f4df7479`, 2.998
  dòng, append 03:44:12Z — T01-234).
  MEMORY.md: T8 không dùng làm nguồn quyết (chứa mục Đợt 231 theo bản 17 bullet
  giả — parent (r)-232 đã phán ĐÃ NGÃ NGŨ, cần memory-system đính chính).
- **(q) chain — neo theo (q)-233 (chuỗi mới = 7): T10-234 5 → 6; điều phối-234
  = 7; parent-234 trước 7 → sau 8; chuỗi mới = 8 (nếu khớp).** T8 trích neo
  này làm chuẩn, không tự tăng (T8 không đếm batch).
- **Nợ đứng liên quan T8:** F-226-T8-9 (REDO) **ĐÃ ĐÓNG WONTFIX-by-design**
  (parent (f)-233); F-192-T8-3 **VẪN MỞ** — gst-plugin-scanner VẮNG trên
  #184 (selfcheck 03:56:11Z), dmesg EPERM; F-233-T8-1 ĐÃ PHÁN VI PHẠM ở
  (h)-233 (chuỗi DECODE 19 → 22 cùng F-233-T4-10 + F-233-P2-2);
  F-234-T8-1 + F-234-T8-2 chờ parent/T10 phán (§7); kiểm marker theo pha
  (nợ (j)-229) NAY ĐỀ XUẤT TRIỂN KHAI từ 235 (§6); kẹt #38/#39/#35/#36 chờ
  parent phán chuỗi không-tái-diễn (xem §3/§10).
- **Nợ đứng khác (không thuộc T8):** G1 / ci-security.yml 403 / TTS 39 chờ
  user; file oversize 6,4 MB chưa quyết; OUTAGE #13 nguyên nhân UNDETERMINED;
  E-247 VẪN ĐÓNG; GAP §162 thuộc T01-234; CA #65 thuộc T7-234 (đề xuất KHÔNG
  TÍNH); P3/P4/T2/T9-234 chưa đóng lúc T8 viết.
- **Cờ đã nộp (T8-234):** LIMITS này (`docs/PHASE9_ROUND234_T8_LIMITS.md`);
  `.done` (`docs/PHASE9_ROUND234_T8_LIMITS.md.done`, 0 B) + bản sao LIMITS/
  .done trong `hidden_files/round234-t8/` (cả hai cây — xem §14); paths
  (`~/workspace/repo-1-push/paths-loop/phase9-round234-t8.txt`, NUL-delimited,
  có \0 cuối — xem §14). **KHÔNG PUSH.**

## §13. Phụ lục — fixture / selfcheck / pre-check replay / harness / O8

### Trên #184

- **Test suite:** bootcheck **15/15** (03:41:42Z, 0 SKIP); waiter-glob
  **17/18 + 1 SKIP** (lần 1, W7 MARKER-HOLD 03:44:58Z) → **18/18** (chạy lại
  03:53:24Z, 0 SKIP); fail-loud **29/29** (03:55:33Z, 0 SKIP).
- **Relabel + sửa chú thích giờ boot + deadline waiter:** xem §5 (03:28:09Z +
  03:41:21Z).
- **Fixture rebuild (03:55:44Z, rc=0, khớp đợt 125):** hevc `ba0c7c62`, i7
  `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy byte-identical
  h-30s; blend `f1e277f0` / `f4c35a6a`.
- **Selfcheck-postboot #184 (03:56:11Z):** lib 6/6 **THIẾU**; gst-inspect-1.0
  VẮNG; plugin dir .so **269** (debroot); libgstreamer-1.0.so.0 THIẾU;
  gst-plugin-scanner VẮNG; dpkg.log **1.519 dòng**; apt cache 175, lists 37;
  RAM avail 2.490 MB; balloon 3.857.628 kB; dmesg EPERM; journalctl -k
  không entry. Debroot sống (348 lib + 269 plugin — kiểm 04:08:05Z).
- **Pre-check replay 4/4 ĐẠT trên #184** (03:56:45–03:56:59Z, với
  `PYTHONDONTWRITEBYTECODE=1` export TRƯỚC mọi import): replay-1c C5.1 ĐẠT
  (kích hoạt đúng elapsed≈125s, 0 FP trên log sạch); replay-f-fix V2+V4
  15/15, FP 0 — ĐẠT; replay-wallclock V5 ĐẠT; planb-b2-offline 8/8
  (5 TRIGGER + 3 OK). **Không `__pycache__`** (kiểm sau khi chạy).
- **Harness 6/6 (04:08:10–04:25:14Z):** xem §5 — ALL DONE 04:25:14Z, ec
  0/0/0 + 0/0/0, live_diags=0, KHÔNG FAIL pha nào. 42 file png screenshot
  trong các thư mục scratch ở lại trên đĩa, KHÔNG stage (binary).
- **O8 (04:31:53–04:35:50Z):** xem §5 — WebKit attempt1 21/21 (report
  `o8-webkit/o8w-clicktest-report-attempt1.json`, 10.359 B), attempt2 21/21
  (report `o8-webkit/o8w-clicktest-report-attempt2.json`), Chromium 21/21
  (report `o8-chromium/o8-clicktest-report-chromium.json`, 12.479 B).
  Fixture O8 (o8-white-720p-6s.mp4, o8-ball-720p-6s.mp4, o8-track-35-65.json)
  copy từ `round87-o8/headed/` (cp -n, không đổi).
- **Ghi chú __pycache__ (bài học F-233-T8-1, §7 đợt 233):** replay-wallclock
  load replay-f-fix qua importlib → Python ghi bytecode cache ngay cả khi
  script chính chạy bằng `python3 file.py`. Đợt 234: `PYTHONDONTWRITEBYTECODE=1`
  export ở ĐẦU mỗi exec, TRƯỚC gate-check và mọi lệnh python; mọi xâu lệnh
  ghi dùng `&&`, không dùng `;` sau gate-check — KHÔNG tái tạo `.pyc`
  (kiểm sau replay: 0 file `.pyc`/`__pycache__` trong cả hai cây round234-t8).

## §14. Kiểm chứng sau ghi (điền sau khi ghi .done + paths)

- LIMITS (nội dung trước khi điền §14): size/md5 đo sau lần sửa cuối — xem báo cáo
  điều phối (file không tự trích md5 của chính nó để tránh hồi quy).
- .done: 0 B / md5 `d41d8cd98f00b204e9800998ecf8427e` (`docs/PHASE9_ROUND234_T8_LIMITS.md.done`).
- paths: NUL-delimited (có \0 cuối), chỉ file text (loại png/mp4/chrome-userdata/.pyc/
  `__pycache__`) — số entry + md5 xem báo cáo điều phối.
- Bản sao LIMITS/.done trong `hidden_files/round234-t8/` (cả hai cây) được copy lại SAU
  khi điền §14 (khớp bản docs/).
- Kiểm marker sau khi hạ cờ: xem báo cáo điều phối. T8-234 đóng cờ trong hạn cứng
  (05:35:51Z).
