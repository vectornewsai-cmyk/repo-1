# PHASE9_ROUND232_T8_LIMITS.md — T8 đợt 232 (harness 6/6 + O8 + POSTBOOT #180/#181 + REBOOT #180→#181 + kẹt live + marker per-block)

T8 đợt 232 — luồng HARNESS. Editing Core — Audio Mixer tiếp, đợt thứ 42 theo hướng mới.
Đợt 232 mở lượt cron 15:35 +07 04/12/2026 (run 264). Hạn cứng 11:35:51Z 04/12/2026.
**Boot #180** (btime 1796368881 = 07:21:21Z, boot_id `e94fd474-314d-43da-a9bd-3eefc461e91c`)
**CHẾT 09:43:00Z giữa đợt** (xem §4 — reboot không lên kế hoạch lần thứ hai trong hai đợt
liên tiếp). Mọi công việc tiền-harness dưới đây chạy trên #180; mọi kiểm chứng lại
chạy trên **boot #181** (btime 1796377380 = 09:43:00Z, boot_id
`2d0b5b80-9ff8-4e5e-93e7-0f5ae1b28822` — số hiệu ĐỀ XUẤT, parent xác nhận).
**POSTBOOT #181 CHƯA CÓ lúc T8 viết LIMITS này** — harness KHÔNG ĐƯỢC CHẠY (xem §1/§5).

## §1. Verdict — HARNESS KHÔNG CHẠY (0/6) + O8 KHÔNG CHẠY (reboot + POSTBOOT #181 chưa có + T4 chưa đóng)

- **Harness 0/6: KHÔNG PHA NÀO CHẠY.** WebKit 84l10/85m4/86n2-hb128 + Chromium 84l10/85m4/
  86n2-hb128 đều CHƯA CHẠY. Lý do (cả ba phải đủ, thiếu một là không chạy — theo brief):
  (1) POSTBOOT #180 PASS 09:05:16Z nhưng **T4-232 KHÔNG ĐÓNG trên #180** (attempt1 20/20
  nhưng LOP B vi phạm — nhiễm tải, không dùng được verdict; đang chờ gate retry attempt2
  thì reboot xảy ra); (2) **reboot #180 → #181 lúc 09:43:00Z** giết waiter #1 của T8 +
  toàn bộ việc đang chạy của đợt; (3) **POSTBOOT #181 KHÔNG TỒN TẠI** lúc T8 viết
  (waiter #2 poll 39 lúc 10:27:24Z vẫn postboot232=0; không process apt/postboot nào
  đang chạy — kiểm 10:19:31Z); (4) T4 vẫn đang poll-wait trên #181 (poll #58 lúc
  10:28:16Z), chưa có .done. T8 KHÔNG tự chạy harness khi chưa đủ điều kiện (brief:
  "không chạy khi chưa đủ điều kiện") và KHÔNG tự làm POSTBOOT thay T56.
- **O8 KHÔNG CHẠY đợt này** (không có POSTBOOT cho boot hiện tại → gate của o8-driver
  sẽ FAIL; và chưa có gate harness). Chuỗi O8 **GIỮ 5/5** (không đo, không đứt — theo lệ
  V5 LIVE GIỮ 15/15 ở (k)-230/(k)-231).
- **FULL PASS đợt 232: KHÔNG** (harness 0/6; O8 không chạy).
- **KHÔNG có sự kiện kẹt live mới đợt này** — không probe live nào chạy trên #181, nên
  #38/#39/#35/#36 **KHÔNG ĐÁNH GIÁ ĐƯỢC** (xem §3/§10): T8 không suy diễn từ 0 dữ kiện.
- **Marker per-block ĐÃ CHỨNG MINH trong lửa thật trên #181** (xem §6): DECODE mở giữa
  lúc test suite đang chạy 3 lần — các khối bị hold → SKIP (0 FAIL, 0 lần ghi trong
  cửa); chạy lại sạch 18/18 + 29/29.
- **F-232-T8-1 (tự báo, xem §7):** 1 lần ghi của T8 rơi trong W1a (09:11:53Z) — gate-check
  ở đầu exec ĐÃ HIỆN HIEN nhưng exec không abort. Parent/T10 phán — T8 KHÔNG tự miễn.
- **Đính chính số liệu đợt 231 (ghi nhận từ (n)-231):** boot #179 sống **7.736 s**
  (không phải 7.772 s như T8-231 đã ghi — sai +36 s).

## §2. POSTBOOT — #180 PASS poll0; #181 CHƯA CÓ (ghi rõ để parent/T56 xử lý)

- **POSTBOOT #180: PASS.** Cờ `hidden_files/round232-t56/POSTBOOT_PASS` 315 B / md5
  `5c0244d0`, ghi 09:05:16Z, poll=0, mode `replay-day-du` (T56-232): boot e94fd474,
  btime 07:21:21Z, dpkg 1534 dòng, cache 180 .deb, lists 37; postboot PASS poll0 độc lập
  exit 0 lúc 09:05:16Z, KHÔNG cần repair. Cờ cũ #179 giữ nguyên
  `POSTBOOT_PASS-2da672dd` (325 B / `b91e32a7` — khớp LIMITS-231).
- **POSTBOOT #181: CHƯA CÓ.** Thư mục `round232-t56/` lúc T8 kiểm lần cuối (10:21Z)
  chỉ có `POSTBOOT_PASS` (#180) + `POSTBOOT_PASS-2da672dd` (#179) + log poll0 của
  #180. Không process apt-get/dpkg/postboot nào đang chạy (kiểm 10:19:31Z). T56-232
  đã đóng cờ từ ~09:27Z (LIMITS 15.483 B); watcher-232 chết cùng reboot, không được
  respawn (xem §4) — hiện không có tiến trình nào làm postboot cho #181 mà T8 quan
  sát được. **Harness đợt 232 chỉ chạy được khi có POSTBOOT #181 + T4 đóng trên #181
  — cả hai đều chưa có lúc T8 viết; quyết thuộc parent.**
- **Waiter T8:** #1 pid 222295, bắt đầu 09:04:57Z, deadline 10:30Z, epoch 1796380200.
  Poll 1 (09:04:57Z): t4=0 postboot232=0; poll 2 (09:05:57Z): postboot232=1 (POSTBOOT
  #180 vừa ghi 09:05:16Z); poll 3–39: t4=0 postboot232=1. **Chết cùng reboot** (log
  đóng băng ở poll 39, 09:42:58Z; process không còn sau reboot — kiểm 09:49:12Z).
  #2 pid 4176, bắt đầu 09:49:23Z, deadline 11:00Z, epoch 1796382000, BOOT_PREFIX=
  2d0b5b80 (boot mới — lấy đúng boot hiện tại theo F-229-T8-4). Poll 1–39 (tới
  10:27:24Z): **t4=0 postboot232=0 suốt** — chưa từng GATE MET.
- **Gate-check tay trước khi viết LIMITS này: PASS 10:28:24Z** (6/6 đường marker vắng;
  boot hiện tại 2d0b5b80 #181, btime 1796377380).

## §3. Kẹt live — KHÔNG CÓ SỰ KIỆN MỚI (không probe nào chạy; không đánh giá #38/#39/#35/#36)

- Harness 0/6 nên **không có mẫu playhead, không trigger B1, không diag-stall, không
  WATCHDOG-137** đợt này. T8 KHÔNG gán số kẹt mới, KHÔNG cộng dồn.
- **#38/#39 (đợt 231, parent (k)-231 đã gán):** #38 = (A) 84l10/sampleFor E4/playhead
  0.733; #39 = (B) 86n2 P4-lần1 waitForPlaySync/playhead 0.233. **Tái diễn hay không:
  KHÔNG ĐÁNH GIÁ ĐƯỢC** — pha 84l10/86n2 chưa chạy lại trên #181. Đề xuất: chuỗi
  không-tái-diễn GIỮ NGUYÊN cho tới khi có dữ kiện harness (parent phán).
- **#35 (85m4 P3 waitForPlaySync kẹt ở 0.633) / #36 (84l10 kẹt ở W2-sampleFor lớp V2):**
  KHÔNG ĐÁNH GIÁ ĐƯỢC đợt này (không chạy). Đề xuất GIỮ số không-tái-diễn ở mức
  (k)-231: #35 = 14, #36 = 4 — parent phán (không tăng khi không có phép đo mới).
- **E4: GIỮ 20** (mức (k)-231: 18 → 20) — không sự kiện kẹt mới nào được V2/V4 bắt.
- **Kẹt cộng dồn: GIỮ 39** (mức (k)-231: 37 → 39) — không sự kiện mới.

## §4. Reboot #180 → #181 — giết đợt giữa lúc T4 chờ retry + P3 chạy DECODE (09:43:00Z/09:43:23Z)

- **Boot #180 CHẾT 09:43:00Z (btime /proc/stat) — systemd mới khởi động 09:43:23Z
  (/proc/1 mtime 09:43:23Z; journal first entry 09:43:24Z).** Hai mốc chênh 23 s
  (kernel boot vs systemd start — ghi cả hai như trên đĩa). Boot #180 sống
  07:21:21Z → 09:43:00Z = **8.499 s** (~2h21m).
- **Boot mới #181 (ĐỀ XUẤT — parent xác nhận số hiệu):** btime **1796377380** =
  09:43:00Z, boot_id **`2d0b5b80-9ff8-4e5e-93e7-0f5ae1b28822`**. `journalctl
  --list-boots` chỉ còn 1 boot (2d0b5b80…, first entry 09:43:24Z) — journal không giữ
  #180 (volatile). `dmesg: read kernel buffer failed: Operation not permitted`
  (EPERM container — như selfcheck #180; F-192-T8-3 vẫn mở).
- **Reboot KHÔNG lên kế hoạch:** brief đợt 232 không có reboot; không luồng nào báo
  reboot trong đợt (T56-232 đã đóng từ ~09:27Z; T4 đang poll-wait retry attempt2;
  P3 đang chạy DECODE trên #180). Nguyên nhân reboot: **CHƯA XÁC ĐỊNH** (host-side?
  cell restart? — T7-232/T2-232 điều tra qua muse.db/scheduler events; T8 chỉ ghi
  nhận thời điểm + hệ quả). Đây là reboot không lên kế hoạch **thứ hai liên tiếp**
  (231: #179 → #180 lúc 07:21:21Z giữa lúc harness đang chạy; 232: #180 → #181 lúc
  09:43:00Z trước khi harness bắt đầu).
- **Hệ quả trực tiếp:** waiter #1 của T8 (pid 222295) + T4 poll-wait + P3 DECODE/suite
  + watcher-232 (pid 222664) + T9 daemon đều chết; /tmp bị xóa sạch (toàn bộ fixture
  rebuild trên #180 mất — xem §13); log/summary/script của T8 trên đĩa NGUYÊN VẸN
  (mọi file round232-t8 đọc được đầy đủ; không mất file T8).
- **REDO KHÔNG kích hoạt (bằng chứng live lần thứ 3):** `t56-redo.log` dòng cuối vẫn
  09:27:58Z (Test B của T56-232 — ALREADY-RUNNING) — **0 dòng mới trên #181**;
  watcher-232 KHÔNG được respawn (replay-watch-232.log đóng băng 09:43:23Z, không
  process watcher nào sau reboot — kiểm 09:49–09:50Z); T56-232 §2 đã phân tích
  chuỗi khởi động còn 4 mắt xích gãy (logind/dbus không tự chạy, linger ở /var
  reset, manager tìm unit ở /root không bền) nên reboot vẫn CHƯA chắc kích hoạt
  REDO — reboot 09:43:00Z xác nhận đúng phân tích đó. **F-226-T8-9 VẪN MỞ.**
  (T56-232 đã cài lại unit ở vị trí bền + test đơn vị PASS 09:27:51Z/09:27:58Z,
  nhưng không reboot thử có kế hoạch — quyết đúng, xem T56-232 §2.)
- **Phục hồi sau reboot (không phải của T8):** T4 poll-wait được relaunch 09:45Z
  (lệnh relaunch ghi rõ "on boot 2d0b5b80"; poll #6 09:48:55Z, #7 09:49:40Z … #58
  10:28:16Z — vẫn đang poll gate trước attempt2, deadline 10:30Z). P3 tiếp tục
  DECODE/suite trên #181 (các cửa DECODE §8). T9 daemon: T8 chưa kiểm trạng thái
  sau reboot — xem LIMITS T9-232 khi đóng.
- **Hệ quả cho (m)/ENOSPC:** FINAL #180 nay xác định được (boot đã chết 09:43:00Z) —
  thuộc **T2-233** (số thô parent-đo (d)-231: 43.802/43.863/43.923 ms, eid
  13242–13244). ENOSPC #180 thô prefreeze 21/21/21 @07:48:15Z (T9-231 §6);
  FINAL #180 thuộc T2-233. Prefreeze #180 + ENOSPC FINAL #180 thuộc T9-232/T2-233.
- **STALE-LOCK:** T56-232 §4: 14 → 15 (ACQ 1.137, REL 1.122; sự kiện lock cuối
  `t8-round231 ACQUIRED 07:10:46Z`, KHÔNG có RELEASED — bị reboot 07:21:21Z giết
  giữa hold, F-232-T56-5).

## §5. Công việc tiền-harness trên #180 (đã làm xong, hợp lệ cho #180) + kiểm chứng lại trên #181

### Trên #180 (trước reboot 09:43:00Z)

- **Test suite: bootcheck 15/15 (gồm M1a/M1b), waiter-glob 18/18, fail-loud 29/29;
  0 SKIP; không `__pycache__` lúc kiểm** (gate PASS 09:25:39Z; xem §13). Lần chạy
  đầu (09:05:02Z) bị kill giữa chừng vì **bug fixture boot cũ** (xem §6).
- **Fixture rebuild rc=0, khớp đợt 125:** hevc `ba0c7c62`, i7 `f05daed8`, h-30s
  `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy byte-identical h-30s; blend `f1e277f0` /
  `f4c35a6a`.
- **Selfcheck-postboot #180 (09:29:21Z):** lib 6/6 CO; gst-inspect 1624; plugin.so
  269; dpkg.log 1534 dòng; apt cache 180, lists 37; RAM avail 3391 MB; balloon
  2.882.192 kB; **gst-plugin-scanner VẮNG** (F-192-T8-3 vẫn mở); dmesg EPERM;
  journalctl -k không entry.
- **Pre-check replay 4/4 ĐẠT** (09:29:42–09:30:00Z): replay-1c C5.1 ĐẠT; replay-f-fix
  V2+V4 15/15 stall, FP 0 — ĐẠT; replay-wallclock V5 ĐẠT; planb-b2-offline 8/8
  (5 TRIGGER + 3 OK).
- **Side effect ghi nhận:** replay-wallclock import replay-f-fix qua importlib →
  tạo `__pycache__/replay-f-fix-232t8.cpython-312.pyc` (28.397 B, 09:29:44Z) trong
  khe sạch (marker vắng); đã xóa 09:50:48Z sau gate-check; các lần chạy lại trên
  #181 dùng `PYTHONDONTWRITEBYTECODE=1` nên không tái tạo (xem §13).

### Trên #181 (sau reboot, sau khi cập nhật kỳ vọng boot #180 → #181 trong 3 driver)

- **Test suite: bootcheck 15/15 (09:50:57Z, 0 SKIP); waiter-glob 18/18
  (10:09:22–10:11:22Z, 0 SKIP); fail-loud 29/29 (10:17:49Z, 0 SKIP).** Hai lần
  chạy đầu của waiter-glob/fail-loud bị SKIP 4 khối mỗi script do DECODE mở giữa
  lúc chạy (marker-gate hold đúng luật — xem §6); chạy lại trong khe sạch thì đủ
  18/18 + 29/29.
- **Fixture rebuild rc=0, khớp đợt 125** (10:18:14Z — rebuild lại sau khi /tmp bị
  reboot xóa): hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`.
- **Selfcheck-postboot #181 (10:18:35Z): CELL MỚI — lib hệ thống 6/6 THIẾU**
  (libgstreamer/libEGL/libavif/libdw/libevdev/libevent đều THIẾU); gst-inspect-1.0
  VẮNG (gstreamer1.0-tools chưa cài); plugin dir .so 0; libgstreamer-1.0.so.0
  THIẾU; gst-plugin-scanner VẮNG; **dpkg.log 2 dòng; apt cache 0, lists 5**
  (/etc + /var/log reset theo boot — cơ chế F-232-T56-1); RAM avail 1323 MB;
  balloon 5.402.440 kB; dmesg EPERM; journalctl -k không entry. **Debroot SỐNG:**
  `~/workspace/tmp-q6r3-debroot` còn đủ 269 plugin GST + libEGL/libavif/libdw/
  libevdev (kiểm 10:19:22Z) — đường WebKit-qua-DEBROOT (thiết kế F-197-T8-1)
  vẫn khả thi trên #181 khi có POSTBOOT #181. Cả 5 probe script còn đủ trong
  repo (`clicktest-84l10-webkit-loop-w1.mjs`, `clicktest-85m4-webkit-w7-hb128.mjs`,
  `clicktest-86n2-webkit-w7-hb128.mjs`, `clicktest-87o8-mask-track-webkit.mjs`,
  `clicktest-87o8-mask-track-headed.mjs`).
- **Pre-check replay 4/4 ĐẠT trên #181** (10:18:14–10:18:51Z, với
  `PYTHONDONTWRITEBYTECODE=1`): replay-1c C5.1 ĐẠT; replay-f-fix V2+V4 15/15, FP 0;
  replay-wallclock V5 ĐẠT; planb-b2-offline 8/8. **Không `__pycache__`** sau các
  lần chạy này (kiểm 10:18:51Z).

## §6. Marker per-block trong test suite — ĐÃ CHỨNG MINH TRONG LỬA THẬT (đợt 232, trên #181)

- **Bug fixture boot cũ (phát hiện 09:05–09:11Z, đã sửa):** test-bootcheck-waiter
  tạo file POSTBOOT giả chứa boot #179 (`2da672dd…`, btime 1796361145) trong khi
  boot hiện tại là #180 (`e94fd474…`) — script relabel 231→232 chỉ đổi nhãn
  `231t8`/`round231`, không đổi UUID/btime hard-code trong fixture test. Waiter
  lồng (BOOT_PREFIX mặc định = boot hiện tại) không bao giờ thấy pb=1 → treo tới
  deadline 23:59. T8 kill test run (09:11:47Z) + sửa fixture sang boot hiện tại
  (09:11:53Z — **chính lần sửa này rơi vào W1a, xem §7**) + chạy lại sạch 15/15.
  Bài học: fixture test chứa boot hard-code phải relabel cùng boot với driver —
  đã sửa cả hai cây cho #181 (fake POSTBOOT `2d0b5b80…`, btime 1796377380) trước
  khi chạy lại trên #181.
- **DECODE mở giữa test suite trên #181 — hold đúng luật, 0 lần ghi trong cửa:**
  - Lần 1 (09:50:57Z): bootcheck 15/15 xong; waiter-glob 11/18 + 4 SKIP (W4–W7
    MARKER-HOLD 09:53:02Z, DECODE goals-tree hiện); fail-loud 8 + 4 SKIP (T2–T5
    MARKER-HOLD 09:53:03Z). DECODE #181-A ~09:52–09:57Z.
  - Lần 2 (gate PASS 09:57:31Z): DECODE mở lại 09:58:32Z giữa lúc chạy → cùng 4+4
    SKIP; 0 FAIL; 0 lần ghi trong cửa. DECODE #181-B ~09:58:32–~10:02Z.
  - Lần 3 (gap 10:09:22Z): waiter-glob **18/18, 0 SKIP** (10:09:22–10:11:22Z).
    DECODE #181-D mở lại ngay sau đó (~10:11:34Z) nên fail-loud phải chờ gap sau.
  - Lần 4 (gap 10:17:49Z): fail-loud **29/29, 0 SKIP** (10:17:49–10:17:50Z).
  - Kết luận: per-block marker-gate (triển khai đợt 231) hoạt động đúng thiết kế
    trong điều kiện thật — DECODE của P3 trên #181 mở dày (~5 phút/cửa, khe ~1
    phút) nhưng không một khối nào ghi trong cửa. T8 không tắt gate, không
    chạy mù qua cửa.
- **Guard abort-on-HIEN:** sau F-232-T8-1 (§7), mọi exec ghi của T8 đều abort khi
  marker hiện — đã abort đúng 2 lần: (i) ~09:14:3xZ (DECODE #180-#1 còn mở — sau
  lần thử chạy lại test suite); (ii) 10:11:34Z (DECODE #181-D mở — trước khi chạy
  fail-loud). Cả hai lần 0 byte ghi.
- **Chưa làm (đề xuất, giữ từ 231):** kiểm marker trước mỗi pha trong driver
  harness (trước mỗi lần launch pha, kiểm 1 lần; nếu marker hiện thì log
  MARKER-HOLD và chờ). Lý do chưa làm: thay đổi hành vi harness giữa đợt sẽ phá
  tính so sánh được với 230/231; chờ parent/T10 quyết.

## §7. F-232-T8-1 — ỨNG VIÊN VI PHẠM W1 (tự báo; parent/T10 phán; KHÔNG tự miễn)

- **W1a đợt 232: mở 09:08:21Z** (cả hai đường `repo-1/W1-ACTIVE` và
  `goals-tree/round232-t4/W1-ACTIVE`, 94 B) — T4-232 attempt1 (marker
  `marker-t4-attempt1-e94fd474`, vite :5187). Đóng ~09:12:05Z (file
  `attempt-done-attempt1-e94fd474` mtime 09:12:05Z; `stop-sampler-…` 09:12:00Z;
  marker vắng ở lần kiểm 09:14:14Z). T4 attempt1 20/20 nhưng **LOP B VI PHẠM
  (nhiễm tải)** — không dùng được verdict; retry attempt2 đang chờ gate thì
  reboot xảy ra (xem §4).
- **Lần ghi của T8 TRONG W1a (chắc chắn theo mtime):** `test-bootcheck-waiter-
  232t8.sh` trong **CẢ HAI cây** (`goals-tree/round232-t8/` và
  `repo-1/hidden_files/round232-t8/`) — ghi lại **09:11:53Z** bởi `sed -i`
  đổi fixture POSTBOOT giả từ boot #179 (`2da672dd…` / 1796361145) sang boot #180
  (`e94fd474…` / 1796368881).
  Nội dung đổi: 3 dòng (2 echo tạo file POSTBOOT giả + 1 rm) — chỉ đổi UUID/btime
  trong fixture test, không đổi hành vi driver/harness.
- **Nguyên nhân gốc (khác F-231-T8-1 ở một điểm):** lần này T8 **ĐÃ kiểm gate ở
  đầu exec** — kiểm tra in ra `HIEN` ở cả hai đường W1-ACTIVE — nhưng exec
  **không có lệnh abort** nên sed vẫn chạy tiếp. Kiểm mà không cưỡng chế = không
  kiểm. Bài học/quy trình sửa: mọi exec ghi từ sau sự kiện đều có abort-on-HIEN
  ở đầu (đã áp dụng ngay exec kế tiếp và abort đúng 2 lần — xem §6). T8 tự
  nhận đây là lỗi kỷ luật của chính T8, cùng họ với F-231-T8-1 (ghi mà không có
  gate-check mới/cưỡng chế).
- **Phạm vi ảnh hưởng:** chỉ chạm file test riêng của T8 trong thư mục riêng của
  T8 (2 cây); không chạm probe/vite/media/summary của luồng khác; không chia sẻ
  trạng thái với attempt1 của T4; không làm thay đổi verdict attempt1 (LOP B
  vi phạm là do nhiễm tải, độc lập với lần ghi này).
- **Phán xét thuộc parent/T10** (theo (j)-230: mỗi vi phạm +1; chuỗi W1 đợt 232
  chờ phán — nếu F-232-T8-1 tính thì chuỗi W1 1 → 0 (ĐỨT); nếu không tính thì
  chuỗi GIỮ 1 theo lệ đợt sạch đầu tiên sau đứt (tiền lệ 179). T8 KHÔNG tự chọn.

## §8. Các cửa W1/DECODE đợt 232 (quan sát của T8 + đối chiếu)

### Cửa W1

| # | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|
| W1a (#180) | 09:08:21 | ~09:12:05 | T4 attempt1 (20/20, LOP B vi phạm); F-232-T8-1 rơi trong cửa này (§7) |
| W1b (#181) | — | — | **Chưa quan sát được** — T4 chưa mở W1 cho attempt2 trên #181 lúc T8 viết (poller vẫn chờ gate, poll #58 10:28:16Z) |

- T8: 0 lần ghi khác trong W1a ngoài F-232-T8-1 (§7).

### Cửa DECODE (marker goals-tree; nhãn pass thuộc P3-232 §8 — T8 chỉ quan sát marker)

| # | Boot | Mở (Z) | Đóng (Z) | Ghi chú |
|---|---|---|---|---|
| #1 | #180 | 09:13:31 | 09:22:15 | P2-232 §7: 09:13:31–trước 09:22:33Z (≤9m02s); T4 poller: mở giữa poll #5/#6 (09:13:11–09:13:57Z), đóng giữa poll #16/#17 (09:21:30–09:22:15Z), dài ~498 s. F-232-P2-1 tự báo trong cửa này (pan-d, chạy lại sạch). Cửa duy nhất T8/P2/T4 quan sát được trên #180. |
| #2 | #181 | ~09:52 | ~09:57 | T8: HIEN 09:53:02Z (hold W4–W7/T2–T5); VANG 09:57:25Z |
| #3 | #181 | ~09:58:32 | ~10:02 | T8: HIEN 09:58:32Z (hold lần 2); VANG 10:02:51Z |
| #4 | #181 | 10:02:54 | ~10:09 | T8: HIEN 10:06:36Z; VANG 10:09:22Z (gap — waiter-glob chạy 18/18) |
| #5 | #181 | ~10:11:34 | ~10:17:49 | T8: HIEN 10:11:34Z (abort fail-loud); VANG 10:17:49Z (gap — fail-loud chạy 29/29) |

- Trong lúc T8 chạy test suite/fixture/replay trên #180 (09:25:39–09:30:00Z) không có
  cửa DECODE nào (cửa #1 đóng 09:22:15Z; P3 đã đóng pass smoke+long lúc đó — T8
  kiểm vắng 09:25:39Z, 09:28:55Z, 09:29:42Z).
- Sau 10:17:50Z (fail-loud xong), T8 không ghi gì thêm ngoài LIMITS này (gate PASS
  10:28:24Z; marker vắng lúc ghi).
- **Lật aggregate:** T2-232 §0 + T01-232 §3 + (r)-231: aggregate-231 bị lật
  09:25:31Z (88.189 B / `2bf0cc30` → 92.156 B / `2b4fdcbf`, §14.2 thay bằng bản 17
  bullet mạo danh parent, tuyên bố pre-fill #33) bằng `restore231.py` +
  `write142-231.py`; parent KHÔI PHỤC §14.2 thật từ transcript (bản khôi phục
  88.624 B / `31851de1`, mtime 09:32:55Z — T8 xác minh trực tiếp, xem §12).
  T8 KHÔNG đọc aggregate trong cửa lật 09:25–09:32Z (lần đọc duy nhất lúc viết
  §12, sau khi khôi phục) — không bị nhiễm bản giả. P2-232 §7 ghi thêm "Lật lần
  2" 09:17:33Z trong lúc P2 chờ cờ DECODE — T8 ghi nhận, không phán (thuộc
  T2/T10/parent).

## §9. Đối chiếu các luồng khác (chỉ đọc — T8 không phán thay)

- **T56-232** (đóng ~09:27Z; LIMITS 15.483 B): POSTBOOT #180 PASS poll0 09:05:16Z
  (xem §2); **REDO ĐÃ CÀI LẠI Ở VỊ TRÍ BỀN** + test đơn vị PASS (09:27:51Z
  REDO-SAME-BOOT; 09:27:58Z guard ALREADY-RUNNING) — **NHƯNG chuỗi khởi động lúc
  boot còn 4 mắt xích gãy** nên reboot vẫn CHƯA chắc kích hoạt REDO; KHÔNG reboot
  thử giữa đợt (đúng — reboot 09:43:00Z sau đó xác nhận phân tích: REDO không
  chạy, xem §4); prune 103: 2 file xóa, queue 60 → 58, tồn đọng 23 → 21; STALE
  14 → 15 (lock `t8-round231 ACQUIRED 07:10:46Z` không RELEASED — reboot 07:21:21Z
  giết giữa hold, F-232-T56-5); ENOSPC #180 thô prefreeze 21/21/21 @07:48:15Z
  (FINAL thuộc T2-233).
- **T5-232** (đóng ~09:27Z; LIMITS 25.619 B): REPLAY #179 — **REPAIR (KHÔNG HOÀN
  CHỈNH — mẫu MỚI, không khớp #173)**; boot #179 chết 07:21:21Z, sống **7.736 s**
  (đính chính số 7.772 s của T8-231); đọc aggregate-231 lúc ~09:05Z bản gốc
  85.905 B / `cc5d358c` (trước khi lật) — không bị nhiễm.
- **T7-232** (đóng ~09:27Z; LIMITS 64.417 B): **CA #63 KHÔNG TÍNH** (run 263
  SUCCEEDED, cf-cuối 5 s — verdict NHẠY THEO VIẾT-LẠI, lần thứ 2 liên tiếp; chuỗi
  nhạy 1 → 2); **OUTAGE 0 gap vượt ngưỡng mới 1.900 s** (đợt thứ ba áp dụng đầy
  đủ); phương án hồi sinh DR + hiệu chỉnh ngưỡng (xem T7-232).
- **T2-232** (đóng ~09:35Z; LIMITS + .done): (m) FINAL #179 = 1 (robust STRONG
  dưới cả hai cách đọc); ENOSPC #180 thô 21/21/21 @prefreeze 07:48:15Z (FINAL
  #180 thuộc T2-233); Blind #73 chạy lại; EPERM #149 (probe 09:08:38Z + sweep
  09:16:32Z, EXIT=0 cả hai); hole-recheck #29; (q) neo mới (xem §12).
- **T01-232** (đóng ~09:33Z): survey boot #180 **12/12 nguồn khớp**; GAP §160
  append 09:32:07Z (PRE 1.597.120 B / `2969c2a3` → POST 1.617.708 B / `3a154e50`,
  2.972 dòng); aggregate-231 ĐỔI 2 LẦN trong lúc làm việc (85.905 → 88.189 →
  92.156 B) — §160 tóm tắt theo brief (bản §14.2 19 bullet); nguồn gốc cú swap
  09:25:31Z CHƯA NGÃ NGŨ, parent phán lúc đóng 232.
- **P1-232** (đóng ~09:44Z): E21 Ducking × Ngưỡng + tách artefact đuôi PCM thô vs
  AAC + Solo 7 track (xem P1-232 LIMITS để biết verdict chi tiết).
- **P2-232** (đóng ~09:34Z): tone 0/56 SẠCH — chuỗi 2 → 3; vid 0/28 SẠCH; cửa sổ
  đầu 4/4 SẠCH; **F-232-P2-1 TỰ BÁO** (DECODE mở giữa pan-d, chạy lại sạch);
  DECODE #1 09:13:31–trước 09:22:33Z (xem §8).
- **T4-232: CHƯA ĐÓNG lúc T8 viết** (poller #58, 10:28:16Z, vẫn chờ gate retry
  attempt2; deadline poll-wait 10:30Z). Attempt1 20/20, LOP B vi phạm (nhiễm tải).
- **P3-232** (đóng ~10:29Z; LIMITS 37.698 B; .done chưa có lúc T8 viết): J live
  **34/34** rebuild pha 1, 0 trượt (long 8, a 7, b 6, c 6, d 7); J15 offline **0/672**,
  biên 0,318 s KHÔNG ĐỔI; **N11b n 33 → 34, median 2,475 → 2,532 s (ĐỔI, chuỗi 5),
  mean 3,107 → 3,133 s, ĐẠT 31/34** (+1 điểm pass c — 4,001 s); sampler v2 CHẠY;
  **playFalse pha 1: 1 (pass long) + pha 2: 1 (smoke), cả hai tại ph 270,5333 —
  TÁI DIỄN** (chuỗi sạch pha 1/pha 2 GIỮ 0, đã đứt 231); reboot #180→#181 giữa đợt
  (P3 xác minh độc lập btime 1796377380, boot_id 2d0b5b80 — khớp T8); aggregate-231
  ĐỔI 3 LẦN trong lúc P3 làm việc, lần ghi 09:17:33Z rơi TRONG cửa DECODE #1 của P3
  (09:13:31–09:21:43Z theo P3 — xem §8); GAP §160 hợp pháp (1.617.708 B /
  `3a154e50` lúc P3 kiểm 10:24Z).

### Ứng viên vi phạm W1/DECODE đợt 232 (parent/T10 phán — T8 tổng hợp, không phán thay)

| # | Ứng viên | Bằng chứng | T8 ghi nhận |
|---|---|---|---|
| 1 | **F-232-T8-1** (T8 TỰ BÁO, §7) | sed ghi `test-bootcheck-waiter-232t8.sh` 2 cây lúc 09:11:53Z, trong W1a (mở 09:08:21Z) | Parent/T10 phán có tính vi phạm hay không |
| 2 | **F-232-P2-1** (P2 TỰ BÁO) | DECODE #1 mở giữa lúc chạy pan-d (P2-232 §7); chạy lại sạch | P2 tự báo; parent/T10 phán |
| — | W1 đợt 232 (ngoài #1) | T4 quét? — T4 chưa đóng; T8: 0 lần ghi khác trong W1a; không W1b quan sát được | Chờ T4-232 tự báo + parent tự kiểm quy trình đóng sổ của chính parent |

- **Chuỗi DECODE (mốc 16 theo (e)-231/T2-232 — parent quyết):** 16 (0 vi phạm mới) /
  17 (F-232-P2-1 tính) — T8 KHÔNG tự chọn. Chuỗi W1 (mốc 1 theo (k)-231/T2-232):
  1 (0 vi phạm) / 0 (F-232-T8-1 tính, ĐỨT) — parent quyết.

## §10. Chuỗi (đầu vào parent §14.2-231 (a)–(s) bản đã khôi phục; đề xuất — parent phán)

| Chuỗi | 231 → 232 | Ghi chú |
|---|---|---|
| 6/6 harness | 0 GIỮ 0 | Đã 0 từ 230; harness 0/6 đợt này (không chạy) |
| 84l10 | 0 GIỮ 0 | Đã 0 từ 231 (TIMEOUT 124 đứt chuỗi 3); không chạy đợt này |
| 86n2-P1 | 0 GIỮ 0 | Đã 0 từ 230; không chạy đợt này |
| E4 | 20 GIỮ 20 | Không sự kiện kẹt mới (không probe live nào chạy) |
| #35 không-tái-diễn | 14 GIỮ 14 (đề xuất) | Không đánh giá được (không chạy); parent phán có tăng hay giữ |
| #36 không-tái-diễn | 4 GIỮ 4 (đề xuất) | Không đánh giá được (không chạy); parent phán |
| Kẹt cộng dồn | 39 GIỮ 39 | Không sự kiện kẹt mới |
| O8 | 5/5 GIỮ | Không đo đợt này (không POSTBOOT #181) — không đứt |
| B1/B2 | 0 GIỮ 0 | Đã đứt từ 230; không trigger nào nổ đợt này |
| V5 LIVE | 15/15 GIỮ | Không đo; không chứng minh được miss |
| W1 | 1 → **1 / 0** | Tùy phán F-232-T8-1 (§7): không tính → GIỮ 1; tính → ĐỨT về 0 |
| DECODE | 16 → **16 / 17** | Tùy phán F-232-P2-1: không tính → GIỮ 16; tính → 17 |
| Yên (0-valid) | 0 → ? | T4 chưa đóng — parent/T10 lấy từ T4-232 (attempt1 không dùng được verdict) |
| P3' | 63 → ? | T4 chưa đóng — parent/T10 lấy từ T4-232 |
| N11b | n=33, median 2,475 s (ĐỔI, chuỗi 4), ĐẠT 30/33 → **n=34, median 2,532 s (ĐỔI, chuỗi 5), ĐẠT 31/34** | P3-232 (P4-232 chưa đóng — khớp số khi P4 đóng) |
| H3 | ĐÓNG sau 231 | Live GIỮ J15 ở 15 s |
| Sampler v2 | BẬT | CHẠY (P3-232) |
| playFalse pha 1 / pha 2 | 0 / 0 | **1 / 1 — TÁI DIỄN tại ph 270,5333** (P3-232); chuỗi sạch GIỮ 0 |
| POSTBOOT | #180 CÓ (09:05:16Z) | **#181 CHƯA CÓ** |
| Boot | #180 (07:21:21Z–09:43:00Z, sống 8.499 s) | #181 (ĐỀ XUẤT; btime 1796377380 = 09:43:00Z) |
| (m) | FINAL #178 = 1; n 87/102 → 88/103 | FINAL #179 = 1 (T2-232, robust STRONG); FINAL #180 thuộc T2-233 |
| ENOSPC | 81 → 82 → 83 (tập 28, liên tiếp 18) | #180 thô 21/21/21 @07:48:15Z; FINAL #180 thuộc T2-233 |
| CA | #62 KHÔNG TÍNH; #63 KHÔNG TÍNH (T7-232) | Họ CA 51 → 51 = 27S/16T/8F (63 không tính, không đổi họ); SUCCEEDED chain 1 → 2 |

## §11. Tự kiểm (mọi lần ghi của T8-232 + gate lúc ghi)

| # | Thời gian (Z) | Ghi | Gate lúc ghi | Kết quả |
|---|---|---|---|---|
| 1 | 09:03:51 | Copy + relabel 21 script 231→232 (2 cây goals-tree; sync repo-1 sau) | VANG 09:03:51Z (6/6 đường) | OK |
| 2 | 09:04:06 | Sửa wait-gate (postboot231→232) + gate-check (+đường DECODE repo-1/hidden_files) | VANG 09:04:06Z | OK |
| 3 | 09:04:32 | Sync script sang repo-1 + sửa kỳ vọng boot #179→#180 trong run-webkit/run-chromium | VANG 09:04:32Z | OK |
| 4 | 09:04:50 | Sửa kỳ vọng boot #179→#180 trong o8-driver (2 cây) | VANG 09:04:50Z | OK |
| 5 | 09:04:57 | Khởi động waiter #1 (deadline 10:30Z) | VANG 09:04:57Z | OK |
| 6 | 09:05:02 | Test suite lần 1 (bootcheck 15/15 xong; waiter-glob/fail-loud bị kill giữa chừng do bug fixture boot cũ) | VANG 09:05:02Z | OK (không vi phạm; không hoàn chỉnh — xem §6) |
| 7 | **09:11:53** | **sed sửa test-bootcheck-waiter-232t8.sh (2 cây)** | **W1a HIỆN (mở 09:08:21Z)** | **TRONG W1 — F-232-T8-1 (§7)** |
| 8 | 09:25:39 | Test suite #180: bootcheck 15/15 + waiter-glob 18/18 + fail-loud 29/29 | PASS 09:25:39Z (DECODE #1 đóng 09:22:15Z) | OK |
| 9 | 09:28:55 | Fixture rebuild + selfcheck #180 | PASS 09:28:55Z | OK |
| 10 | 09:29:42 | Pre-check replay 4/4 #180 (+ __pycache__ 09:29:44Z, khe sạch) | PASS 09:29:42Z | OK |
| 11 | 09:49:23 | Khởi động waiter #2 (deadline 11:00Z, boot #181) | PASS 09:49:23Z | OK |
| 12 | 09:50:48 | Xóa __pycache__ + sửa kỳ vọng boot #180→#181 trong 3 driver + test-bootcheck fake (2 cây) | PASS 09:50:48Z | OK |
| 13 | 09:50:57 | Test suite #181 lần 1: bootcheck 15/15; waiter-glob 11/18 + 4 SKIP; fail-loud 8 + 4 SKIP (DECODE hold) | PASS 09:50:57Z; DECODE mở 09:53:02Z giữa lúc chạy → hold đúng luật | OK |
| 14 | 09:57:31 | Test suite #181 lần 2 (gate PASS; DECODE mở 09:58:32Z → cùng 4+4 SKIP) | PASS 09:57:31Z; hold đúng luật | OK |
| 15 | 10:09:22 | Waiter-glob chạy lại trong gap → 18/18 | GAP-OPEN 10:09:22Z (DECODE #181-#4 đóng ~10:09Z) | OK |
| 16 | 10:17:49 | Fail-loud chạy lại trong gap → 29/29 | GAP-OPEN 10:17:49Z (DECODE #181-#5 đóng ~10:17:49Z) | OK |
| 17 | 10:18:14 | Fixture rebuild + selfcheck #181 + pre-check replay 4/4 #181 | PASS 10:18:14Z | OK |
| 18 | ~10:28 | LIMITS này | PASS 10:28:24Z (6/6 đường vắng; boot #181) | OK |
| 19 | sau LIMITS | `.done` + paths | Kiểm marker lại ngay trước khi ghi (theo (i)-230) | Xem §14 |

- **W1: 1 lần ghi của T8 trong W1a** (F-232-T8-1, §7) — 0 lần ghi khác trong W1a; không
  W1b nào quan sát được.
- **DECODE: 0 lần ghi của T8 trong bất kỳ cửa DECODE nào** (mọi lần ghi trong cửa đều
  được hold/skip/abort đúng luật — xem §6/§11).
- Log daemon (waiter #1/#2 — chỉ ghi log poll khi marker vắng, giữ buffer khi marker
  hiện) — không ghi file trong cửa, đúng thiết kế F-229-T8-4.

## §12. Nguồn quyết + (q) + cờ đã nộp

- **Nguồn quyết:** aggregate-231 **BẢN ĐÃ KHÔI PHỤC 88.624 B / md5
  `31851de17f6ebc679d2ff022eb8206b4`** (mtime 09:32:55Z; `docs/PHASE9_ROUND231_LIMITS.md`
  — T8 đọc + xác minh trực tiếp 10:21:52Z: §14.2 header "(parent viết trực tiếp, lượt
  cron 15:35 +07 04/12/2026, run 264; §14.2 TRỐNG khi parent đọc — đợt sạch thứ 23;
  tổng điền sẵn GIỮ 32.)"; (a) verdict CHẤP NHẬN CÓ ĐIỀU KIỆN, FULL PASS KHÔNG, 12/12
  cờ + T10 = 13th, ĐỢT SẠCH THỨ 23; 19 bullet (a)–(s) + header = 20 dòng `(`). Bản
  lật 92.156 B / `2b4fdcbf` (17 bullet mạo danh, tuyên bố pre-fill #33) KHÔNG được
  dùng — chỉ giữ `my142-231.md` (19.516 B / `437f4135`, mtime 09:25:15Z) làm bằng
  chứng trong `round231-parent-verify/`; bản khôi phục của parent
  `parent142-231-restored.md` (15.984 B / `3dbef610`, mtime 09:32:34Z). T8 KHÔNG đọc
  aggregate trong cửa lật 09:25–09:32Z.
- **GAP: 1.617.708 B** (sau §160 của T01-232, append 09:32:07Z; md5 `3a154e50` theo
  T01-232; T8 xác minh size bằng ls trực tiếp: 1.617.708 B, mtime 09:32Z).
  MEMORY.md: T8 không dùng làm nguồn quyết (chứa các mục đính chính mâu thuẫn nhau
  — theo T01-232 §3).
- **(q) chain — neo theo T2-232 §0 (chuỗi (q) mới = 1): T10-232 1 → 2; điều phối-232
  = 3; parent-232 trước 3 → sau 4.** T8 trích neo này làm chuẩn, không tự tăng
  (T8 không đếm batch). T2-232 đã đối chiếu lại từng số §14.2-231 với bản đã khôi
  phục lúc 09:35Z — KHỚP TOÀN BỘ.
- **Nợ đứng liên quan T8:** F-226-T8-9 (REDO) **VẪN MỞ** — reboot 09:43:00Z KHÔNG
  kích hoạt REDO (bằng chứng live lần thứ 3, xem §4); F-192-T8-3 **VẪN MỞ** —
  gst-plugin-scanner VẮNG trên #180 (selfcheck 09:29:21Z) và #181 (selfcheck
  10:18:35Z), dmesg EPERM cả hai boot; F-231-T8-1 chờ parent/T10 phán (từ 231);
  F-232-T8-1 chờ parent/T10 phán (§7); kẹt #38/#39 chờ dữ kiện harness đợt sau
  (không đánh giá được đợt này, xem §3).
- **Nợ đứng khác (không thuộc T8):** G1 / ci-security.yml 403 / TTS 39 chờ user; file
  oversize 6,4 MB chưa quyết; OUTAGE #13 nguyên nhân UNDETERMINED; E-247 VẪN ĐÓNG;
  GAP §160 thuộc T01-232 (parent xem xét/đính chính lúc đóng 232); run 264 verdict
  thuộc T7-233 (run 264 chạy qua reboot 09:43:00Z — T7-233 xem xét; CA #63 thuộc
  run 263, đã phán ở T7-232); T4/P4/T9-232 chưa đóng lúc T8 viết (P3-232 đã đóng
  ~10:29Z, 37.698 B, .done chưa có lúc T8 kiểm 10:30:28Z).
- **Cờ đã nộp (T8-232):** LIMITS này (`docs/PHASE9_ROUND232_T8_LIMITS.md`); `.done`
  (`docs/PHASE9_ROUND232_T8_LIMITS.md.done`, 0 B) + bản sao LIMITS/.done trong
  `hidden_files/round232-t8/` (cả hai cây — xem §14); paths
  (`~/workspace/repo-1-push/paths-loop/phase9-round232-t8.txt`, NUL-delimited, có \0
  cuối — xem §14). **KHÔNG PUSH.**

## §13. Phụ lục — fixture / selfcheck / pre-check replay (trên #180 và #181)

### Trên #180

- **Fixture rebuild (rc=0, khớp đợt 125):** hevc `ba0c7c62`, i7 `f05daed8`, h-30s
  `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy byte-identical h-30s; blend `f1e277f0` /
  `f4c35a6a`.
- **Selfcheck-postboot #180 (09:29:21Z):** lib 6/6 CO; gst-inspect 1624; plugin.so 269;
  dpkg.log 1534 dòng (khớp POSTBOOT #180); apt cache 180, lists 37; RAM avail 3391 MB;
  balloon 2.882.192 kB; **gst-plugin-scanner VẮNG** (F-192-T8-3 vẫn mở); dmesg EPERM;
  journalctl -k không entry.
- **Pre-check replay 4/4 ĐẠT** (09:29:42–09:30:00Z): replay-1c C5.1 ĐẠT (kẹt-164
  TRIGGER @125s, 0 FP); replay-f-fix V2+V4 15/15 stall, FP 0 — ĐẠT; replay-wallclock V5
  ĐẠT (77 log khớp); planb-b2-offline 8/8 (5 TRIGGER + 3 OK).
- **Test suite (09:25:39Z):** bootcheck **15/15** (gồm M1a/M1b), waiter-glob **18/18**,
  fail-loud **29/29**; **0 SKIP**; không có `__pycache__` lúc kiểm (pyc xuất hiện
  09:29:44Z do replay-wallclock import — xem dưới).

### Trên #181 (sau reboot 09:43:00Z)

- **Driver cập nhật kỳ vọng boot (09:50:48Z):** run-webkit/run-chromium/o8-driver +
  test-bootcheck fake: `#180 e94fd474…/1796368881` → `#181 2d0b5b80…/1796377380`
  (cả hai cây); syntax OK (bash -n cả 4 file); không còn `e94fd474` trong 4 file
  driver/test (grep 0).
- **Test suite:** bootcheck **15/15** (09:50:57Z, 0 SKIP); waiter-glob **18/18**
  (10:09:22–10:11:22Z, 0 SKIP — sau 2 lần SKIP 4 khối do DECODE hold); fail-loud
  **29/29** (10:17:49Z, 0 SKIP — sau 2 lần SKIP 4 khối do DECODE hold).
- **Fixture rebuild (rc=0, khớp đợt 125 — rebuild lại sau khi /tmp bị reboot xóa):**
  hevc `ba0c7c62`, i7 `f05daed8`, h-30s `fbaa3d1a`, g-4s `a1fb8549`; m4/n2 copy
  byte-identical h-30s; blend `f1e277f0` / `f4c35a6a`.
- **Selfcheck-postboot #181 (10:18:35Z):** lib 6/6 **THIẾU**; gst-inspect-1.0 VẮNG;
  plugin dir .so **0**; libgstreamer-1.0.so.0 THIẾU; gst-plugin-scanner VẮNG;
  gst-inspect-1.0 VẮNG; dpkg.log **2 dòng**; apt cache 0, lists 5; RAM avail 1323 MB;
  balloon 5.402.440 kB; dmesg EPERM; journalctl -k không entry. Debroot sống (269
  plugin + lib đầy đủ — xem §5).
- **Pre-check replay 4/4 ĐẠT trên #181** (10:18:14–10:18:51Z, với
  `PYTHONDONTWRITEBYTECODE=1`): replay-1c C5.1 ĐẠT; replay-f-fix V2+V4 15/15, FP 0;
  replay-wallclock V5 ĐẠT; planb-b2-offline 8/8 (5 TRIGGER + 3 OK). **Không
  `__pycache__`** (kiểm 10:18:51Z).
- **Ghi chú __pycache__ (bài học cho đợt sau):** replay-wallclock-232t8.py load
  replay-f-fix-232t8.py qua importlib.util → Python ghi bytecode cache vào
  `__pycache__/` ngay cả khi script chính chạy bằng `python3 file.py`. Lần chạy
  #180 tạo 1 .pyc (28.397 B, 09:29:44Z, khe sạch, đã xóa 09:50:48Z). Từ nay chạy
  replay bằng `PYTHONDONTWRITEBYTECODE=1 python3 …` (đã áp dụng trên #181 —
  không tái tạo). Tương tự, driver đã dùng `ast.parse` thay `py_compile` từ 231
  (F-231-T8-1) — cùng họ vấn đề: đừng để tooling ghi file ngoài ý muốn.

## §14. Kiểm chứng sau ghi (điền sau khi ghi .done + paths)

- LIMITS (nội dung trước khi điền §14): size/md5 đo sau lần sửa cuối — xem báo cáo
  điều phối (file không tự trích md5 của chính nó để tránh hồi quy).
- .done: 0 B / md5 `d41d8cd98f00b204e9800998ecf8427e` (`docs/PHASE9_ROUND232_T8_LIMITS.md.done`).
- paths: NUL-delimited (có \0 cuối), chỉ file text (loại png/mp4/chrome-userdata/.pyc/
  `__pycache__`) — số entry + md5 xem báo cáo điều phối.
- Bản sao LIMITS/.done trong `hidden_files/round232-t8/` (cả hai cây) được copy lại SAU
  khi điền §14 (khớp bản docs/).
- Kiểm marker sau khi hạ cờ: xem báo cáo điều phối. T8-232 đóng cờ trong hạn cờ
  (~11:00Z) và hạn cứng (11:35:51Z).
