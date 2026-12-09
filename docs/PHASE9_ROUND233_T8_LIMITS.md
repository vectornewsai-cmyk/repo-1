# PHASE9_ROUND233_T8_LIMITS.md — T8 đợt 233 (harness 6/6 + O8 + POSTBOOT #182/#183 + REBOOT #182→#183 + kẹt live + marker per-block)

T8 đợt 233 — luồng HARNESS. Editing Core — Audio Mixer tiếp, đợt thứ 43 theo hướng mới.
Đợt 233 mở lượt cron 06:35 +07 05/12/2026 (run c2d2b185). Hạn cứng 09:35:51 +07 05/12/2026 (02:35:51Z).
**Boot #182** (btime 1796427596 = 23:39:56Z, boot_id `bcc1b226-f9f7-4f26-9f08-708c740b9c2e`)
**CHẾT 00:48:35Z giữa đợt** (xem §4 — reboot không lên kế hoạch lần thứ ba trong ba đợt
liên tiếp). Mọi công việc tiền-harness dưới đây bắt đầu trên #182; mọi kiểm chứng lại
và harness chạy trên **boot #183** (btime 1796431715 = 00:48:35Z, boot_id
`c934e821-b76d-421a-9fab-a08bc5fcca43` — parent xác nhận số hiệu qua brief; T01-233
khảo sát độc lập 12/12).
**POSTBOOT #183: PASS poll1 01:21:24Z** (324 B / `d27b4276` — xem §2).
**HARNESS 6/6 ĐÃ CHẠY trên #183** (02:08:28–02:24:24Z, tất cả exit 0, KHÔNG FAIL — xem §1).

## §1. Verdict — HARNESS 6/6 CHẠY + O8 KHÔNG CHẠY (hết giờ)

- **Harness 6/6: CHẠY HẾT.** WebKit 84l10/85m4/86n2-hb128 + Chromium 84l10/85m4/
  86n2-hb128 đều exit 0, KHÔNG FAIL (xem §5): webkit 84l10 02:08:31–02:09:51Z;
  webkit 85m4 02:10:07–02:12:28Z; webkit 86n2-hb128 02:12:43–02:16:44Z; chromium
  84l10 02:17:00–02:18:00Z; chromium 85m4 02:18:15–02:20:16Z; chromium 86n2-hb128
  02:20:32–02:24:24Z. live_diags=0 cả 6 pha (0 WATCHDOG-137, 0 lần gọi diag-stall
  live). ALL DONE 02:24:24Z, ec webkit 0/0/0, chromium 0/0/0. Đây là lần đầu
  harness chạy đủ 6/6 kể từ đợt 230 (231: 1/6; 232: 0/6).
- **Kẹt live: KHÔNG CÓ SỰ KIỆN MỚI.** Không pha nào kẹt, không trigger B1/B2,
  không diag-stall (xem §3): #38/#39 KHÔNG TÁI DIỄN (đề xuất chuỗi 0 → 1);
  #35 KHÔNG TÁI DIỄN (đề xuất 14 → 15); #36 KHÔNG TÁI DIỄN (đề xuất 4 → 5);
  E4 GIỮ 20; kẹt cộng dồn GIỮ 39; 84l10 0 → 1; 86n2-P1 0 → 1 (đề xuất — parent phán).
- **O8 KHÔNG CHẠY đợt này** (không kịp giờ: harness xong 02:24:24Z, hạn cứng
  02:35:51Z — chạy O8 (~10 phút) sẽ lấn giờ đóng cờ; T8 ưu tiên nộp cờ đúng hạn).
  Chuỗi O8 **GIỮ 5/5** (không đo, không đứt — theo lệ V5 LIVE GIỮ 15/15 ở
  (k)-230/(k)-231).
- **FULL PASS đợt 233: CHỜ PARENT/T10** (phần T8: harness 6/6; yên #100 1/1 ĐẠT
  theo T4-233; các cờ khác xem T10-233).
- **F-233-T8-1 (tự báo, xem §7):** 1 file `.pyc` của T8 rơi trong cửa DECODE
  (01:11:14.249Z, 28.422 B) — lỗi xâu lệnh `;` của chính T8 sau khi gate-check
  đã FAIL. Parent/T10 phán — T8 KHÔNG tự miễn. Đã xóa trong khe sạch + chạy lại
  replay 4/4 sạch (xem §7).
- **Gate harness — waiter hết hạn rồi mới đủ điều kiện (ghi rõ để parent/T10
  phán):** waiter #2 hết hạn 02:00:49Z với GATE NOT MET (t4=0, postboot233=1);
  T4-233 nộp `.done` lúc 02:05:02Z (LIMITS 02:00:24Z, verdict yên #100 1/1
  ĐẠT). Harness khởi động 02:08:28Z khi cả ba điều kiện thực chất đã đủ
  (POSTBOOT #183 01:21:24Z + T4 LIMITS 02:00:24Z + T4 .done 02:05:02Z) —
  xem §2. T8 ghi rõ trình tự này, không giấu việc waiter đã hết hạn trước.

## §2. POSTBOOT + waiter — #182 chưa từng có; #183 PASS poll1; waiter #1 chết theo reboot, #2 hết hạn rồi T4 mới đóng

- **POSTBOOT #182: CHƯA TỪNG CÓ.** T56-233 không làm POSTBOOT cho #182 (boot
  sống 00:40–00:48Z, chết 00:48:35Z trước khi T56 kịp làm; xem T56-233 §1).
  Không có file POSTBOOT nào chứa `bcc1b226` trong `round233-t56/` (kiểm
  01:17:17Z — chỉ có nohup.log, repaired-c934e821, replay-watch-233.log,
  t5-postboot-*.log).
- **POSTBOOT #183: PASS poll1, mode repair-som-quyet-h (T56-233).** Cờ
  `hidden_files/round233-t56/POSTBOOT_PASS` 324 B / md5 `d27b4276`, ghi
  01:21:24Z, poll=1, boot c934e821, btime 00:48:35Z; dpkg 889 dòng; cache 123
  .deb; lists 75; postboot độc lập exit 0 lúc 01:21:23Z. Cờ cũ #180 giữ nguyên
  `POSTBOOT_PASS-e94fd474` (315 B). T8 xác minh trực tiếp nội dung cờ 01:21:57Z.
- **Waiter T8:** #1 pid 133172, bắt đầu 00:42:54Z, deadline 02:00Z, epoch
  1796436000, BOOT_PREFIX=bcc1b226 (#182). Poll 1–3 (00:42:54–00:44:54Z):
  t4=0 postboot233=0. **Chết cùng reboot 00:48:35Z** (log đóng băng ở poll 3;
  process không còn sau reboot — kiểm 01:09Z). #2 pid 14155, bắt đầu 01:09:47Z,
  deadline 02:00Z, BOOT_PREFIX=c934e821 (#183 — lấy đúng boot hiện tại theo
  F-229-T8-4). Poll 1–52 (01:09:47–02:00:49Z): postboot233 0 → 1 tại poll 13
  (01:21:48Z); t4=0 suốt. **Hết hạn 02:00:49Z: GATE NOT MET (t4=0
  postboot233=1)** — exit 1. Các poll trong cửa DECODE được giữ buffer, flush
  khi marker vắng (đúng thiết kế F-225-T8-9 — log cho thấy poll 4–8 chỉ xuất
  hiện trong file sau khi cửa DECODE 00:46–01:05Z đóng).
- **T4-233 đóng MUỘN:** LIMITS `docs/PHASE9_ROUND233_T4_LIMITS.md` 15.286 B,
  mtime 02:00:24Z (verdict yên #100 1/1 ĐẠT, xem §9); `.done`
  `docs/PHASE9_ROUND233_T4_LIMITS.md.done` 0 B, mtime 02:05:02Z. Lúc waiter
  hết hạn (02:00:49Z) chưa có `.done` nào (kiểm 02:01:19Z + 02:02:44Z đều vắng)
  — waiter phán GATE NOT MET là ĐÚNG tại thời điểm đó. Harness khởi động
  02:08:28Z sau gate-check PASS 2/2, khi `.done` đã có (02:05:02Z).
- **Gate-check tay trước khi khởi động harness: PASS 02:08:28Z** (W1+DECODE vắng;
  boot hiện tại c934e821 #183, btime 1796431715).

## §3. Kẹt live — KHÔNG CÓ SỰ KIỆN MỚI (6/6 pha chạy sạch; #38/#39/#35/#36 không tái diễn)

- Harness 6/6 exit 0, KHÔNG FAIL pha nào; live_diags=0; 0 WATCHDOG-137;
  0 TRIGGER B1/B2; 0 diag-stall. T8 KHÔNG gán số kẹt mới, KHÔNG cộng dồn.
- **#38 (84l10/sampleFor E4/playhead 0.733, đợt 231):** webkit 84l10 chạy sạch
  — W1-lần3 PASS, W2 PASS (playhead cuối=30, tới cuối=true), E4 PASS (tới
  cuối=true, restartEndedVideo tại cuối=3 → sau 3 s=3). Playhead KHÔNG đóng
  băng ở 0.733. **KHÔNG TÁI DIỄN — đề xuất chuỗi 0 → 1** (232 không đánh giá
  được; parent phán).
- **#39 (86n2 P4-lần1 waitForPlaySync/playhead 0.233, đợt 231):** webkit
  86n2-hb128 chạy sạch — P4-lần1/2/3 PASS, P5 PASS (seek kẹt dài nhất 0 mẫu).
  Playhead KHÔNG đóng băng ở 0.233. **KHÔNG TÁI DIỄN — đề xuất chuỗi 0 → 1**
  (parent phán).
- **#35 (85m4 P3 waitForPlaySync kẹt ở 0.633):** webkit 85m4 chạy sạch —
  P4-lần2/3 PASS, P5 PASS (seek kẹt dài nhất 1 mẫu ~0,2 s, extraEvents=[]).
  **KHÔNG TÁI DIỄN — đề xuất 14 → 15** (parent phán).
- **#36 (84l10 kẹt ở W2-sampleFor lớp V2):** webkit 84l10 chạy sạch — W2 PASS.
  **KHÔNG TÁI DIỄN — đề xuất 4 → 5** (parent phán).
- **E4: GIỮ 20** — không sự kiện kẹt mới nào được V2/V4 bắt (cả 6 pha đều có
  E4/W2 PASS; chromium 84l10 E4 PASS: tới cuối=true, ended=true).
- **Kẹt cộng dồn: GIỮ 39** — không sự kiện mới.
- **84l10: 0 → 1 (đề xuất)** — chạy sạch exit 0 sau chuỗi 0 từ 231 (TIMEOUT 124
  đứt chuỗi 3). **86n2-P1: 0 → 1 (đề xuất)** — chạy sạch exit 0 sau chuỗi 0
  từ 230.

## §4. Reboot #182 → #183 — giết đợt giữa lúc P3 chạy DECODE + waiter #1 đang poll (00:48:35Z)

- **Boot #182 CHẾT 00:48:35Z (btime /proc/stat 1796431715)** — boot_id mới
  `c934e821-b76d-421a-9fab-a08bc5fcca43` (kiểm trực tiếp 01:09:01Z).
  Boot #182 sống 23:39:56Z → 00:48:35Z = **4.119 s** (~1h09m). T01-233 khảo
  sát #182 12/12 nguồn khớp lúc còn sống (00:40–00:43Z); P3-233 `driver-233.log`
  RESUME-233B xác nhận độc lập reboot ~00:48:35Z.
- **Reboot KHÔNG lên kế hoạch:** brief đợt 233 không có reboot; không luồng nào
  báo reboot trong đợt. Nguyên nhân: **CHƯA XÁC ĐỊNH** (host-side? cell restart?
  — T7-233 điều tra qua muse.db/scheduler events; T8 chỉ ghi nhận thời điểm +
  hệ quả). Đây là reboot không lên kế hoạch **thứ ba liên tiếp** (231: #179 →
  #180 lúc 07:21:21Z; 232: #180 → #181 lúc 09:43:00Z; 233: #182 → #183 lúc
  00:48:35Z).
- **Hệ quả trực tiếp:** waiter #1 của T8 (pid 133172) chết; P3 DECODE/suite
  chết giữa cửa (cửa DECODE mở ~00:45Z kéo dài qua reboot — marker được tạo
  lại sau reboot, mtime 00:59:09Z); T56 đang làm POSTBOOT #182 chết (chưa kịp
  tạo cờ); /tmp bị xóa sạch (fixture rebuild trên #182 mất — rebuild lại trên
  #183, xem §5); T4 attempt1 trên #182 (nếu có) mất — T4 chạy lại attempt1
  trên #183 (attempt-done 01:27:27Z, xem §9).
- **REDO KHÔNG kích hoạt (bằng chứng live lần thứ 5 — theo T56-233 §3):**
  T56-233 xác định NGUYÊN NHÂN GỐC ĐÃ CHỨNG MINH (xem T56-233 §3);
  **F-226-T8-9 VẪN MỞ.** T8 không tự kiểm REDO trên #183 (thuộc T56-233).
- **Boot #181:** đã chết 23:39:56Z (btime 1796377380); POSTBOOT #181 CHƯA TỪNG
  CÓ (xem §2); T01-233 khảo sát #181 từ hồ sơ đóng băng (xem T01-233 §2).
- **(m)/ENOSPC:** FINAL #180 thuộc T2-233 (số thô (m)-232: 43.802/43.863/
  43.923 ms); ENOSPC #180 FINAL = UNDETERMINED (parent (d)-232, chuỗi 83 → 84).
  FINAL #181/#182 thuộc T2-234/T9-234 (boot đã chết trong đợt 233).

## §5. Công việc tiền-harness + harness trên #182/#183

### Trên #182 (trước reboot 00:48:35Z)

- **Relabel 232 → 233 (00:41:50Z, gate PASS):** copy 20 script sang
  `round233-t8/` cả hai cây (goals-tree + repo-1/hidden_files), sed 232→233 +
  boot #181 → #182. Kiểm: 0 còn `232t8`/`round232`/`2d0b5b80`/`1796377380`/
  `e94fd474`/`231t8` trong script; bash -n cả 40 file OK.
- **Sửa lỗi boot Frankenstein (00:42:21Z, gate PASS):** sed đổi prefix 8 ký tự
  đã tạo boot_id lai `bcc1b226-9ff8-4e5e-93e7-0f5ae1b28822` (prefix #182 +
  đuôi #181) trong 4 driver/test — sửa thành boot_id #182 đầy đủ
  `bcc1b226-f9f7-4f26-9f08-708c740b9c2e` (xác minh từ /proc/sys/kernel/random/
  boot_id) + sửa chú thích stale (#179/05:12:25Z → #182/23:39:56Z). Kiểm:
  14 chỗ đúng boot_id đầy đủ, 0 còn đuôi #181. Bài học: đổi boot phải đổi
  CẢ UUID, không chỉ prefix 8 ký tự (cùng họ bug fixture boot cũ đợt 232 §6).
- **Test suite trên #182:** bootcheck **15/15** (00:44Z, 0 SKIP);
  waiter-glob **17/18 + 1 SKIP** (W7 MARKER-HOLD — DECODE mở 00:46:19Z);
  fail-loud **8/29 + 4 SKIP** (T2–T5 MARKER-HOLD — DECODE mở 00:46:19Z).
  0 FAIL; 0 lần ghi trong cửa (xem §6).

### Trên #183 (sau reboot, sau khi cập nhật kỳ vọng boot #182 → #183 trong 4 driver/test)

- **Driver cập nhật kỳ vọng boot (01:09:30Z, gate PASS):** run-webkit/
  run-chromium/o8-driver + test-bootcheck fake: `#182 bcc1b226…/
  1796427596` → `#183 c934e821…/1796431715` (cả hai cây); bash -n OK;
  15 chỗ đúng boot_id #183 đầy đủ, 0 còn `bcc1b226`/`1796427596` trong script
  (23 chỗ còn lại trong `smoke/` là LOG chạy test trên #182 — bằng chứng lịch
  sử, KHÔNG sửa).
- **Test suite trên #183:** bootcheck **15/15** (01:10–01:11Z, 0 SKIP —
  chạy lại sau khi cập nhật driver); waiter-glob **18/18** (01:05–01:07Z,
  0 SKIP — chạy lại khối W7 sau khi DECODE đóng); fail-loud **29/29**
  (01:05–01:07Z, 0 SKIP — chạy lại khối T2–T5 sau khi DECODE đóng).
- **Fixture rebuild (01:07:47Z, gate PASS 2/2):** rc=0, khớp đợt 125 —
  hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`;
  m4/n2 copy byte-identical h-30s; blend `f1e277f0` / `f4c35a6a`.
- **Selfcheck-postboot #183 (01:07:47Z):** CELL MỚI — lib hệ thống 6/6 THIẾU
  (libgstreamer/libEGL/libavif/libdw/libevdev/libevent đều THIẾU);
  gst-inspect-1.0 VẮNG; plugin dir .so 0; libgstreamer-1.0.so.0 THIẾU;
  gst-plugin-scanner VẮNG (F-192-T8-3 vẫn mở); dpkg.log 2 dòng; apt cache 0,
  lists 5; RAM avail 3175 MB; balloon 3.096.740 kB; dmesg EPERM; journalctl -k
  không entry. **Debroot SỐNG:** `~/workspace/tmp-q6r3-debroot` còn đủ 348
  lib + 269 plugin GST (kiểm 02:08:28Z) — đường WebKit-qua-DEBROOT (thiết kế
  F-197-T8-1) vẫn khả thi trên #183. Cả 5 probe script còn đủ trong repo.
- **Pre-check replay 4/4 ĐẠT trên #183** (chạy lại sạch 01:15:58–01:16:35Z,
  với `PYTHONDONTWRITEBYTECODE=1` — xem §7): replay-1c C5.1 ĐẠT; replay-f-fix
  V2+V4 15/15, FP 0 — ĐẠT; replay-wallclock V5 ĐẠT; planb-b2-offline 8/8
  (5 TRIGGER + 3 OK). **Không `__pycache__`** sau các lần chạy sạch này.

### Harness 6/6 trên #183 (02:08:28–02:24:24Z)

- **Khởi động:** gate-check PASS 02:08:28Z (W1+DECODE vắng; boot #183);
  debroot 348 lib / 269 plugin; driver pid 45177 (nohup, log /tmp/
  run-webkit-233t8.out); Xvfb riêng :199 + tự kill khi xong.
- **Kết quả từng pha** (summary `smoke/run-webkit-summary.txt`, log từng pha
  trong `smoke/attempt1/`):
  | Pha | Thời gian (Z) | exit | live_diags | Kết quả |
  |---|---|---|---|---|
  | webkit 84l10 | 02:08:31–02:09:51 | 0 | 0 | W1/W2/E4 PASS, KHÔNG FAIL |
  | webkit 85m4 | 02:10:07–02:12:28 | 0 | 0 | P4/P5 PASS, KHÔNG FAIL |
  | webkit 86n2-hb128 | 02:12:43–02:16:44 | 0 | 0 | P4/P5 PASS, KHÔNG FAIL |
  | chromium 84l10 | 02:17:00–02:18:00 | 0 | 0 | W1/W2/E4 PASS, KHÔNG FAIL |
  | chromium 85m4 | 02:18:15–02:20:16 | 0 | 0 | P4/P5 PASS, KHÔNG FAIL |
  | chromium 86n2-hb128 | 02:20:32–02:24:24 | 0 | 0 | P4 PASS ×3, KHÔNG FAIL |
- **ALL DONE 02:24:24Z** (tổng 15m56s). Chi tiết playhead: webkit 84l10 W2
  playhead cuối=30 (tới cuối=true); webkit 85m4 P5 seek kẹt dài nhất 1 mẫu
  (~0,2 s); webkit 86n2 P5 seek kẹt dài nhất 0 mẫu; chromium 86n2 P4-lần3
  ct=2.629, playing=true, errors=0. **Không pha nào timeout (exit 124),
  không WATCHDOG-137, không TRIGGER.**
- **O8:** KHÔNG CHẠY (xem §1 — hết giờ sau harness; chuỗi GIỮ 5/5).

## §6. Marker per-block trong test suite — hold đúng luật, 0 lần ghi trong cửa (trừ F-233-T8-1, §7)

- **DECODE mở giữa test suite trên #182 — hold đúng luật:** lần 1
  (00:45–00:46Z): waiter-glob 17/18 + 1 SKIP (W7 MARKER-HOLD 00:46:19Z,
  DECODE goals-tree hiện); fail-loud 8 + 4 SKIP (T2–T5 MARKER-HOLD
  00:46:19Z). 0 FAIL; 0 lần ghi trong cửa. Chạy lại trong khe sạch sau đó
  thì đủ 18/18 + 29/29 (trên #183, sau reboot).
- **DECODE mở giữa lúc chạy replay (01:11:11Z — xem §7):** gate-check FAIL
  lan1 01:11:12Z; replay-1c bị chặn đúng (không chạy); replay-f-fix/
  replay-wallclock/planb-b2-offline chạy lọt do lỗi xâu lệnh `;` của T8 —
  chính là F-233-T8-1 (§7). Đây là lần DUY NHẤT test/replay của T8 chạy
  trong cửa DECODE đợt này.
- **Guard abort-on-HIEN:** sau F-232-T8-1 (§7 đợt 232), mọi exec ghi của T8
  đều kiểm gate trước + abort khi HIEN — đã abort đúng: (i) gate-check
  01:11:12Z FAIL (không chạy replay-1c); (ii) mọi lần relabel/sửa driver đều
  có gate-check đầu exec, PASS mới ghi. Bài học F-233-T8-1: kiểm gate ở đầu
  exec là chưa đủ — XÂU LỆNH sau đó phải dùng `&&`/`set -e`, không dùng `;`
  cho các bước có ghi file (xem §7).
- **Chưa làm (đề xuất, giữ từ 231):** kiểm marker trước mỗi pha trong driver
  harness (trước mỗi lần launch pha, kiểm 1 lần; nếu marker hiện thì log
  MARKER-HOLD và chờ). Lý do chưa làm: thay đổi hành vi harness giữa đợt sẽ
  phá tính so sánh được với 230/231/232; chờ parent/T10 quyết.

## §7. F-233-T8-1 — ỨNG VIÊN VI PHẠM DECODE (tự báo; parent/T10 phán; KHÔNG tự miễn)

- **Cửa DECODE #183-B: mở 01:11:11.675Z** (mtime marker
  `goals-tree/DECODE-MEASURING`) — P3-233 mở cửa cho pass tiếp theo. Đóng
  trước 01:15:29Z (kiểm VANG lúc đó).
- **Lần ghi của T8 TRONG cửa (chắc chắn theo mtime):**
  `goals-tree/round233-t8/__pycache__/replay-f-fix-233t8.cpython-312.pyc`
  — **28.422 B, mtime 01:11:14.249Z** (2,57 s sau khi cửa mở). File duy nhất
  T8 ghi trong cửa; cây repo-1 không có `__pycache__` (replay chạy từ
  goals-tree).
- **Nguyên nhân gốc (lỗi của chính T8 — khác F-232-T8-1 ở điểm này):** exec
  chạy replay có dạng `gate-check … && export … && python3 replay-1c…;
  python3 replay-f-fix…; python3 replay-wallclock…; python3 planb…`.
  Gate-check FAIL 01:11:12Z (DECODE HIEN) nên chuỗi `&&` dừng đúng —
  replay-1c KHÔNG chạy, `export PYTHONDONTWRITEBYTECODE=1` KHÔNG chạy — nhưng
  ba lệnh sau dấu `;` chạy VÔ ĐIỀU KIỆN trong cửa DECODE. replay-wallclock
  load replay-f-fix qua importlib → Python ghi bytecode cache (28.422 B)
  dù script chính chạy bằng `python3 file.py`. Kiểm mà không cưỡng chế toàn
  bộ xâu lệnh = không kiểm — cùng họ lỗi kỷ luật với F-232-T8-1 (gate-check
  in HIEN nhưng exec không abort), nhưng lần này lỗi nằm ở toán tử `;`
  trong xâu lệnh của T8.
- **Phạm vi ảnh hưởng:** chỉ 1 file `.pyc` trong thư mục riêng của T8
  (goals-tree); không chạm probe/vite/media/summary của luồng khác; không
  chia sẻ trạng thái với pass DECODE của P3; không làm thay đổi verdict
  DECODE của P3 (các phép đo replay là phân tích offline trên log cũ, không
  đo live). Kết quả replay thu được trong cửa (f-fix 15/15, V5 ĐẠT, planb
  8/8) là tính toán tất định trên log cũ — T8 vẫn CHẠY LẠI toàn bộ 4/4
  trong khe sạch sau đó để có bằng chứng sạch (xem dưới).
- **Khắc phục (đã làm, trong khe sạch, gate PASS 01:15:58Z):** xóa
  `__pycache__` (kiểm: đã xóa); chạy lại cả 4 replay với
  `PYTHONDONTWRITEBYTECODE=1` đặt TRƯỚC gate-check (export riêng, không nằm
  trong chuỗi `&&` sau gate) — 4/4 ĐẠT, không còn `__pycache__` (kiểm
  01:16:35Z + 01:17:05Z). Từ nay: mọi exec ghi của T8 dùng `set -e` + `&&`
  cho toàn bộ xâu lệnh, không dùng `;` giữa các bước có ghi file.
- **Phán xét thuộc parent/T10** (theo (j)-230: mỗi vi phạm +1; chuỗi DECODE
  đợt 233 chờ phán — nếu F-233-T8-1 tính thì chuỗi DECODE 19 → 20; nếu
  không tính thì chuỗi GIỮ 19 theo lệ miễn trừ log-thực-thi-của-gate
  (F-230-P4-8) — T8 KHÔNG tự chọn. Lưu ý: file này KHÔNG phải log thực thi
  của gate (khác F-232-T2-1) — nó là bytecode cache do importlib tạo ra,
  không nằm trong diện miễn trừ đó.

## §8. Các cửa W1/DECODE đợt 233 (quan sát của T8 + đối chiếu)

### Cửa W1

| # | Boot | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|---|
| W1a (#183) | #183 | ≤01:26:21 | 01:26:21–01:30:35 | T4 attempt1 yên #100 (attempt-done 01:27:27Z); T8: 0 lần ghi trong W1a |
| W1b | — | — | — | Không quan sát được cửa W1 nào khác (T4 chỉ chạy attempt1 — đã ĐẠT) |

- T8: 0 lần ghi trong bất kỳ cửa W1 nào đợt này.

### Cửa DECODE (marker goals-tree; nhãn pass thuộc P3-233 — T8 chỉ quan sát marker)

| # | Boot | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|---|
| #183-A | #182→#183 | ~00:45 | ~01:05 | HIEN lần đầu 00:46:19Z; VANG 01:05:13Z; reboot 00:48:35Z ở giữa — marker được tạo lại sau reboot (mtime 00:59:09Z) |
| #183-B | #183 | 01:11:11.675 | trước 01:15:29 | mtime marker 01:11:11.675Z; F-233-T8-1 rơi trong cửa này (§7); VANG 01:15:29Z |
| #183-C | #183 | 01:26–01:30 | 01:30:35–01:34:43 | HIEN 01:30:35Z; VANG 01:38:52Z |
| #183-D | #183 | ~01:52 | 01:52:04–01:56:20 | HIEN 01:52:04Z; VANG 01:56:20Z |

- Trong lúc T8 chạy test suite/fixture/replay sạch trên #183 (01:15:58–
  01:17:05Z) không có cửa DECODE nào (cửa #183-B đóng trước 01:15:29Z).
- Trong lúc harness chạy (02:08:28–02:24:24Z) T8 không kiểm marker theo từng
  pha (nợ (j)-229 — xem §6); harness không ghi file nào ngoài summary/log
  của chính nó trong `smoke/` (ghi trong lúc chạy — driver không kiểm gate
  theo pha; đề xuất kiểm marker trước mỗi pha xem §6).
- **Lật aggregate:** không quan sát được sóng lật nào trong đợt 233
  (aggregate-232 106.944 B / `0e06abba` ổn định từ lúc T8 mở cờ 00:40Z tới
  lúc kiểm 02:26Z).

## §9. Đối chiếu các luồng khác (chỉ đọc — T8 không phán thay)

- **T01-233** (đóng ~01:09Z; LIMITS 18.630 B + .done): survey #182 **12/12
  nguồn khớp** (lúc còn sống, 00:40–00:43Z); survey #183 **12/12** (hiện
  tại); #181 từ hồ sơ đóng băng; GAP §161 append 00:44Z; xác nhận độc lập
  reboot #182→#183 ~00:48:35Z (P3 `driver-233.log` RESUME-233B).
- **T56-233** (đóng ~01:36Z; LIMITS 15.708 B + .done): watcher-233 chạy (pid
  14350, START 01:10:04Z, boot #183); POSTBOOT #183 PASS poll1
  (repair-som-quyet-h, 324 B / `d27b4276`, 01:21:24Z); **REDO: live test
  THẤT BẠI lần 5 + NGUYÊN NHÂN GỐC ĐÃ CHỨNG MINH** (xem T56-233 §3);
  F-226-T8-9 VẪN MỞ; DR chưa hồi sinh — bị chặn (xem T56-233 §5).
- **T5-233** (đóng ~01:05Z; LIMITS 24.599 B + .done): REPLAY #180 —
  **GẦN ĐẦY ĐỦ (171/172, thiếu gdb)** — mẫu MỚI (không phải REPAIR như #179);
  verify 36/36 PASS; pin #180 đối chiếu (xem T5-233).
- **P3-233** (đóng ~01:10Z; LIMITS 21.354 B): J live **34/34**; J15 offline
  **0/672**, biên 0,318 s KHÔNG ĐỔI; **N11b n 34 → 35, median 2,532 → 2,588 s
  (ĐỔI, chuỗi 6), ĐẠT 32/35** (+1 điểm c — 3,287 s); sampler v2 CHẠY
  (early-rate 23,5%) — BẬT đợt thứ 2 liên tiếp; **playFalse pha 1: 1 (pass
  long) + pha 2: 1 (smoke), cả hai tại ph 270,5333 — TÁI DIỄN lần thứ 3
  liên tiếp**; RMS=0 (A) 2 mẫu (pass d idx 880–881).
- **T4-233** (LIMITS 15.286 B 02:00:24Z + .done 0 B 02:05:02Z): **yên #100
  1/1 ĐẠT** (attempt1 duy nhất trên #183: JSON 20/20, probe lặng 117 s,
  LOP B ĐẠT 5/5, median 51,0 ms, n=579); chuỗi 0-valid **1 → 0**; P3'
  GIỮ 63; median GIỮ n=58; sổ đề xuất (xem T4-233).
- **T2-233** (đóng ~01:38Z; LIMITS 20.321 B + .done): (m) FINAL #180 +
  ENOSPC #180 FINAL + (m) #56 attempt 74 + blind #74 / EPERM #150 / hole #30
  (xem T2-233).
- **T7-233** (đóng ~01:26Z; LIMITS 21.243 B + .done): verdict run 264 + CA
  #64? + OUTAGE cửa sổ đợt 232 + (m) #181 thô + theo dõi DR (xem T7-233).
- **P1/P2/P4/T9-233:** P1 (+.done) + P2 (+.done) đã nộp lúc T8 viết; P4/T9
  chưa nộp lúc T8 viết (xem T10-233).

### Ứng viên vi phạm W1/DECODE đợt 233 (parent/T10 phán — T8 tổng hợp, không phán thay)

| # | Ứng viên | Bằng chứng | T8 ghi nhận |
|---|---|---|---|
| 1 | **F-233-T8-1** (T8 TỰ BÁO, §7) | `.pyc` 28.422 B, mtime 01:11:14.249Z, trong cửa DECODE #183-B (mở 01:11:11.675Z) | Parent/T10 phán có tính vi phạm DECODE hay không |
| — | W1 đợt 233 | T8: 0 lần ghi trong W1a; không W1b quan sát được | Chờ T4-233 tự báo + parent/T10 quét |

- **Chuỗi DECODE (mốc 19 theo (h)-232 — parent quyết):** 19 (F-233-T8-1
  không tính) / 20 (F-233-T8-1 tính) — T8 KHÔNG tự chọn. Chuỗi W1 (mốc 0
  theo (i)-232): 0 (T8: 0 vi phạm) — parent quyết theo quét toàn đợt.

## §10. Chuỗi (đầu vào parent §14.2-232 (a)–(s); đề xuất — parent phán)

| Chuỗi | 232 → 233 | Ghi chú |
|---|---|---|
| 6/6 harness | 0 → **1** (đề xuất) | Chạy đủ 6/6 lần đầu kể từ 230 (231: 1/6; 232: 0/6) |
| 84l10 | 0 → **1** (đề xuất) | Chạy sạch exit 0, không kẹt |
| 86n2-P1 | 0 → **1** (đề xuất) | Chạy sạch exit 0, không kẹt |
| E4 | 20 GIỮ 20 | Không sự kiện kẹt mới |
| #35 không-tái-diễn | 14 → **15** (đề xuất) | 85m4 chạy sạch, không tái diễn |
| #36 không-tái-diễn | 4 → **5** (đề xuất) | 84l10 W2 chạy sạch, không tái diễn |
| #38 không-tái-diễn | 0 → **1** (đề xuất) | 84l10 chạy sạch, không tái diễn (232 không đánh giá được) |
| #39 không-tái-diễn | 0 → **1** (đề xuất) | 86n2 chạy sạch, không tái diễn (232 không đánh giá được) |
| Kẹt cộng dồn | 39 GIỮ 39 | Không sự kiện mới |
| O8 | 5/5 GIỮ | Không đo đợt này (hết giờ) — không đứt |
| B1/B2 | 0 GIỮ 0 | Không trigger nào nổ đợt này |
| V5 LIVE | 15/15 GIỮ | Không đo; không chứng minh được miss |
| W1 | 0 → **0** | T8: 0 vi phạm; parent quyết theo quét toàn đợt |
| DECODE | 19 → **19 / 20** | Tùy phán F-233-T8-1 (§7): không tính → GIỮ 19; tính → 20 |
| Yên (0-valid) | 1 → **0** | T4-233: yên #100 1/1 ĐẠT |
| P3' | 63 GIỮ 63 | T4-233 |
| N11b | n=34, median 2,532 s (ĐỔI, chuỗi 5), ĐẠT 31/34 → **n=35, median 2,588 s (ĐỔI, chuỗi 6), ĐẠT 32/35** | P3-233 |
| H3 | ĐÓNG sau 231 | Live GIỮ J15 ở 15 s |
| Sampler v2 | BẬT | CHẠY (P3-233, early-rate 23,5%) |
| playFalse pha 1 / pha 2 | 1 / 1 | **1 / 1 — TÁI DIỄN lần thứ 3 liên tiếp tại ph 270,5333** (P3-233) |
| POSTBOOT | #183 CÓ (01:21:24Z) | #181/#182 CHƯA TỪNG CÓ |
| Boot | #182 (23:39:56Z–00:48:35Z, sống 4.119 s) | #183 (btime 1796431715 = 00:48:35Z) |
| (m) | FINAL #179 = 1; n 89/104 | FINAL #180 thuộc T2-233 |
| ENOSPC | 83 → 84 (tập 29, liên tiếp 19) | FINAL #180 = UNDETERMINED (parent (d)-232) |
| CA | #63 KHÔNG TÍNH | #64 thuộc T7-233 (run 264) |

## §11. Tự kiểm (mọi lần ghi của T8-233 + gate lúc ghi)

| # | Thời gian (Z) | Ghi | Gate lúc ghi | Kết quả |
|---|---|---|---|---|
| 1 | 00:41:50 | Copy + relabel 20 script 232→233 (2 cây) | PASS 00:41:50Z (6/6 đường vắng) | OK |
| 2 | 00:42:21 | Sửa boot Frankenstein `bcc1b226-9ff8…` → boot_id #182 đầy đủ (2 cây) | PASS 00:42:21Z | OK |
| 3 | 00:42:54 | Khởi động waiter #1 (deadline 02:00Z, boot #182) | VANG 00:42:54Z | OK (chết theo reboot 00:48:35Z) |
| 4 | 00:44:xx | Test suite #182: bootcheck 15/15; waiter-glob 17/18 + 1 SKIP; fail-loud 8/29 + 4 SKIP | PASS lúc bắt đầu; DECODE mở 00:46:19Z giữa lúc chạy → hold đúng luật | OK (0 FAIL, 0 ghi trong cửa) |
| 5 | 01:05:xx | Test suite chạy lại: waiter-glob 18/18; fail-loud 29/29 (trên #183) | GAP-OPEN 01:05:13Z (DECODE đóng) | OK |
| 6 | 01:07:47 | Fixture rebuild + selfcheck #183 | PASS 01:07:47Z | OK |
| 7 | 01:09:30 | Sửa kỳ vọng boot #182→#183 trong 4 driver/test (2 cây) | PASS 01:09:30Z | OK |
| 8 | 01:09:47 | Khởi động waiter #2 (deadline 02:00Z, boot #183) | VANG 01:09:47Z | OK (hết hạn 02:00:49Z GATE NOT MET) |
| 9 | 01:10–01:11 | Test suite #183: bootcheck 15/15 (chạy lại sau cập nhật driver) | PASS lúc bắt đầu; DECODE mở 01:11:11Z sau khi xong | OK |
| 10 | **01:11:14** | **`.pyc` replay-f-fix-233t8 tạo trong cửa DECODE #183-B** | **Gate-check FAIL 01:11:12Z (DECODE HIEN) — xâu lệnh `;` chạy lọt** | **TRONG CỬA — F-233-T8-1 (§7)** |
| 11 | 01:15:58 | Xóa `__pycache__` + chạy lại replay 4/4 sạch | PASS 01:15:58Z | OK |
| 12 | 01:16:26–01:16:52 | Chạy lại replay lấy verdict (1c/ffix/planb) | PASS 01:16:26Z + 01:16:52Z | OK |
| 13 | 02:08:28 | Khởi động harness run-webkit 6 pha (driver pid 45177) | PASS 02:08:28Z | OK |
| 14 | 02:08:31–02:24:24 | Harness 6/6 chạy (summary + log từng pha trong `smoke/`) | Khởi động trong khe sạch; không kiểm marker theo từng pha (nợ (j)-229) | OK (6/6 exit 0) |
| 15 | sau harness | LIMITS này | Kiểm marker lại ngay trước khi ghi (theo (i)-230) | Xem §14 |

- **W1: 0 lần ghi của T8 trong bất kỳ cửa W1 nào** (W1a: 0 ghi).
- **DECODE: 1 lần ghi của T8 trong cửa DECODE #183-B** (F-233-T8-1, §7 —
  `.pyc` 28.422 B, 01:11:14.249Z); 0 lần ghi khác trong bất kỳ cửa DECODE nào.
- Log waiter (#1/#2 — chỉ ghi log poll khi marker vắng, giữ buffer khi marker
  hiện) — không ghi file trong cửa, đúng thiết kế F-229-T8-4.

## §12. Nguồn quyết + (q) + cờ đã nộp

- **Nguồn quyết:** aggregate-232 **106.944 B / md5 `0e06abba36be2a62d0bef2067d3e07ff`**
  (mtime 00:32Z; `docs/PHASE9_ROUND232_LIMITS.md` — T8 đọc lúc mở cờ ~00:40Z:
  §14.2 header "(parent viết trực tiếp, lượt cron 06:35 +07 05/12/2026, run
  c2d2b185; §14.2 TRỐNG khi parent đọc — đợt sạch thứ 24; tổng điền sẵn GIỮ
  32.)"; (a) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG, 12/12 cờ + T10
  = 13th, ĐỢT SẠCH THỨ 24; 19 bullet (a)–(s)). Không sóng lật nào trong đợt
  233 (aggregate-232 ổn định 00:40–02:26Z).
- **GAP: 1.617.708 B + §161** (T01-233 append 00:44Z; md5 sau §161 xem
  T01-233 — T8 không tự trích md5 GAP).
  MEMORY.md: T8 không dùng làm nguồn quyết (chứa mục Đợt 231 theo bản 17 bullet
  giả — parent (r)-232 đã phán ĐÃ NGÃ NGŨ, cần memory-system đính chính).
- **(q) chain — neo theo (q)-232 (chuỗi mới = 4): T10-233 4 → 5; điều phối-233
  = 6; parent-233 trước 6 → sau 7.** T8 trích neo này làm chuẩn, không tự tăng
  (T8 không đếm batch).
- **Nợ đứng liên quan T8:** F-226-T8-9 (REDO) **VẪN MỞ** — live test thất bại
  lần 5 trên #183 (T56-233 §3, nguyên nhân gốc đã chứng minh); F-192-T8-3
  **VẪN MỞ** — gst-plugin-scanner VẮNG trên #183 (selfcheck 01:07:47Z),
  dmesg EPERM; F-232-T8-1 ĐÃ PHÁN VI PHẠM ở (i)-232 (chuỗi W1 1 → 0);
  F-233-T8-1 chờ parent/T10 phán (§7); kẹt #38/#39/#35/#36 chờ parent phán
  chuỗi không-tái-diễn (xem §3/§10).
- **Nợ đứng khác (không thuộc T8):** G1 / ci-security.yml 403 / TTS 39 chờ
  user; file oversize 6,4 MB chưa quyết; OUTAGE #13 nguyên nhân UNDETERMINED;
  E-247 VẪN ĐÓNG; GAP §161 thuộc T01-233; run 264 verdict thuộc T7-233
  (CA #64?); P4/T9-233 chưa đóng lúc T8 viết.
- **Cờ đã nộp (T8-233):** LIMITS này (`docs/PHASE9_ROUND233_T8_LIMITS.md`);
  `.done` (`docs/PHASE9_ROUND233_T8_LIMITS.md.done`, 0 B) + bản sao LIMITS/
  .done trong `hidden_files/round233-t8/` (cả hai cây — xem §14); paths
  (`~/workspace/repo-1-push/paths-loop/phase9-round233-t8.txt`, NUL-delimited,
  có \0 cuối — xem §14). **KHÔNG PUSH.**

## §13. Phụ lục — fixture / selfcheck / pre-check replay / harness

### Trên #182

- **Test suite (00:44Z):** bootcheck **15/15** (gồm M1a/M1b), waiter-glob
  **17/18 + 1 SKIP** (W7 MARKER-HOLD 00:46:19Z), fail-loud **8/29 + 4 SKIP**
  (T2–T5 MARKER-HOLD 00:46:19Z); **0 FAIL**; không có `__pycache__` lúc kiểm.
- **Relabel + sửa boot Frankenstein:** xem §5 (00:41:50Z + 00:42:21Z).

### Trên #183

- **Driver cập nhật kỳ vọng boot (01:09:30Z):** run-webkit/run-chromium/
  o8-driver + test-bootcheck fake: `#182 bcc1b226…/1796427596` → `#183
  c934e821…/1796431715` (cả hai cây); bash -n cả 40 file OK; không còn
  `bcc1b226` trong script (chỉ còn trong `smoke/` — log chạy test trên #182).
- **Test suite:** bootcheck **15/15** (01:10–01:11Z, 0 SKIP); waiter-glob
  **18/18** (01:05–01:07Z, 0 SKIP); fail-loud **29/29** (01:05–01:07Z, 0 SKIP).
- **Fixture rebuild (01:07:47Z, rc=0, khớp đợt 125):** hevc `ba0c7c62`, i7
  `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy byte-identical
  h-30s; blend `f1e277f0` / `f4c35a6a`.
- **Selfcheck-postboot #183 (01:07:47Z):** lib 6/6 **THIẾU**; gst-inspect-1.0
  VẮNG; plugin dir .so **0**; libgstreamer-1.0.so.0 THIẾU; gst-plugin-scanner
  VẮNG; dpkg.log **2 dòng**; apt cache 0, lists 5; RAM avail 3175 MB;
  balloon 3.096.740 kB; dmesg EPERM; journalctl -k không entry. Debroot sống
  (348 lib + 269 plugin — kiểm 02:08:28Z).
- **Pre-check replay 4/4 ĐẠT trên #183** (chạy lại sạch 01:15:58–01:16:52Z,
  với `PYTHONDONTWRITEBYTECODE=1`): replay-1c C5.1 ĐẠT (kích hoạt đúng
  elapsed≈125s, 0 FP trên log sạch); replay-f-fix V2+V4 15/15, FP 0 — ĐẠT;
  replay-wallclock V5 ĐẠT; planb-b2-offline 8/8 (5 TRIGGER + 3 OK).
  **Không `__pycache__`** (kiểm 01:16:35Z + 01:17:05Z).
- **Harness 6/6 (02:08:28–02:24:24Z):** xem §5 — ALL DONE 02:24:24Z, ec
  0/0/0 + 0/0/0, live_diags=0, KHÔNG FAIL pha nào.
- **Ghi chú __pycache__ (F-233-T8-1, §7):** replay-wallclock load replay-f-fix
  qua importlib → Python ghi bytecode cache ngay cả khi script chính chạy
  bằng `python3 file.py`. Lần chạy 01:11:14Z trong cửa DECODE tạo 1 .pyc
  (28.422 B, đã xóa 01:15:58Z trong khe sạch). Mọi lần chạy replay sau đó
  dùng `PYTHONDONTWRITEBYTECODE=1` — không tái tạo. Tương tự, driver đã
  dùng `ast.parse` thay `py_compile` từ 231 — cùng họ vấn đề: đừng để tooling
  ghi file ngoài ý muốn; và đừng xâu lệnh bằng `;` sau gate-check.

## §14. Kiểm chứng sau ghi (điền sau khi ghi .done + paths)

- LIMITS (nội dung trước khi điền §14): size/md5 đo sau lần sửa cuối — xem báo cáo
  điều phối (file không tự trích md5 của chính nó để tránh hồi quy).
- .done: 0 B / md5 `d41d8cd98f00b204e9800998ecf8427e` (`docs/PHASE9_ROUND233_T8_LIMITS.md.done`).
- paths: NUL-delimited (có \0 cuối), chỉ file text (loại png/mp4/chrome-userdata/.pyc/
  `__pycache__`) — số entry + md5 xem báo cáo điều phối.
- Bản sao LIMITS/.done trong `hidden_files/round233-t8/` (cả hai cây) được copy lại SAU
  khi điền §14 (khớp bản docs/).
- Kiểm marker sau khi hạ cờ: xem báo cáo điều phối. T8-233 đóng cờ trong hạn cứng
  (02:35:51Z).
